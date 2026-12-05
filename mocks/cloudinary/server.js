// DEV ONLY fake of the Cloudinary upload API, never deploy
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const express = require("express");
const multer = require("multer");

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_DIR = "/data";
const PUBLIC_BASE_URL = (process.env.PUBLIC_BASE_URL || "http://localhost:4000").replace(/\/+$/, "");

fs.mkdirSync(DATA_DIR, { recursive: true });

const MIME_EXT = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "application/pdf": ".pdf",
};

function sanitizeFolder(raw) {
  const cleaned = String(raw || "uploads")
    .replace(/\\/g, "/")
    .split("/")
    .filter((part) => part && part !== "." && part !== "..")
    .join("/")
    .replace(/[^a-zA-Z0-9/_-]/g, "");
  return cleaned || "uploads";
}

function getExt(file) {
  const fromName = path.extname(file.originalname || "").toLowerCase();
  if (fromName && /^\.[a-z0-9]+$/.test(fromName)) return fromName;
  return MIME_EXT[file.mimetype] || ".bin";
}

function detectExtFromMagic(filePath) {
  const fd = fs.openSync(filePath, "r");
  try {
    const header = Buffer.alloc(12);
    const bytesRead = fs.readSync(fd, header, 0, 12, 0);
    if (bytesRead >= 8 && header.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
      return ".png";
    }
    if (bytesRead >= 3 && header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff) {
      return ".jpg";
    }
    if (bytesRead >= 12 && header.subarray(0, 4).toString("ascii") === "RIFF" && header.subarray(8, 12).toString("ascii") === "WEBP") {
      return ".webp";
    }
    if (bytesRead >= 4 && header.subarray(0, 4).toString("ascii") === "GIF8") {
      return ".gif";
    }
    if (bytesRead >= 5 && header.subarray(0, 5).toString("ascii") === "%PDF-") {
      return ".pdf";
    }
    return ".bin";
  } finally {
    fs.closeSync(fd);
  }
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = sanitizeFolder(req.body.folder);
    const dir = path.join(DATA_DIR, folder);
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = getExt(file);
    const requestedId = req.body.public_id
      ? path.basename(String(req.body.public_id)).replace(/[^a-zA-Z0-9_-]/g, "")
      : "";
    const name = requestedId || `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
    cb(null, `${name}${ext}`);
  },
});

const upload = multer({ storage });
const parseMultipartFields = multer().none();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/files", express.static(DATA_DIR));

app.post("/v1_1/:cloud/:resourceType/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      error: {
        message: "A file upload is required; string inputs (data URI or remote URL) are not supported by the fake",
      },
    });
  }

  // If the folder field arrived after the file field, move the file into the target folder
  const desiredFolder = sanitizeFolder(req.body.folder);
  const currentRel = path.relative(DATA_DIR, req.file.path).replace(/\\/g, "/");
  let finalPath = req.file.path;

  if (path.dirname(currentRel) !== desiredFolder) {
    const targetDir = path.join(DATA_DIR, desiredFolder);
    fs.mkdirSync(targetDir, { recursive: true });
    const targetPath = path.join(targetDir, path.basename(req.file.path));
    fs.renameSync(req.file.path, targetPath);
    finalPath = targetPath;
  }

  if (path.extname(finalPath) === ".bin") {
    const detectedExt = detectExtFromMagic(finalPath);
    if (detectedExt !== ".bin") {
      const renamedPath = finalPath.replace(/\.bin$/, detectedExt);
      fs.renameSync(finalPath, renamedPath);
      finalPath = renamedPath;
    }
  }

  const relPath = path.relative(DATA_DIR, finalPath).replace(/\\/g, "/");
  const parsed = path.parse(relPath);
  const publicId = parsed.dir && parsed.dir !== "." ? `${parsed.dir}/${parsed.name}` : parsed.name;
  const format = parsed.ext.replace(/^\./, "");
  const fileUrl = `${PUBLIC_BASE_URL}/files/${relPath}`;

  return res.status(200).json({
    asset_id: crypto.randomBytes(16).toString("hex"),
    public_id: publicId,
    version: Math.floor(Date.now() / 1000),
    signature: "fake_signature",
    width: 0,
    height: 0,
    format,
    resource_type: req.params.resourceType || "image",
    created_at: new Date().toISOString(),
    bytes: req.file.size,
    type: "upload",
    etag: crypto.randomBytes(16).toString("hex"),
    url: fileUrl,
    secure_url: fileUrl,
  });
});

function maybeParseMultipart(req, res, next) {
  if (req.is("multipart/form-data")) {
    return parseMultipartFields(req, res, next);
  }
  return next();
}

app.post("/v1_1/:cloud/:resourceType/destroy", maybeParseMultipart, (req, res) => {
  const rawPublicId = String(req.body.public_id || "").replace(/\\/g, "/").replace(/^\/+/, "");
  if (!rawPublicId) {
    return res.status(400).json({ error: { message: "public_id is required" } });
  }

  const parts = rawPublicId.split("/").filter((p) => p && p !== "." && p !== "..");
  if (parts.length === 0) {
    return res.status(200).json({ result: "not found" });
  }

  const targetDir = path.join(DATA_DIR, ...parts.slice(0, -1));
  const baseName = parts[parts.length - 1];

  if (!targetDir.startsWith(DATA_DIR) || !fs.existsSync(targetDir)) {
    return res.status(200).json({ result: "not found" });
  }

  const entries = fs.readdirSync(targetDir);
  const match = entries.find((entry) => entry === baseName || path.parse(entry).name === baseName);

  if (!match) {
    return res.status(200).json({ result: "not found" });
  }

  fs.unlinkSync(path.join(targetDir, match));
  return res.status(200).json({ result: "ok" });
});

app.listen(PORT, () => {
  console.log(`Cloudinary mock listening on port ${PORT}`);
});
