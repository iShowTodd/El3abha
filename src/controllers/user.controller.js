const AppError = require("../utils/apperr");
const { sendSuccess } = require("../utils/apiResponse");
const { PUBLIC_USER_FIELDS, sanitizeUser } = require("../utils/sanitizeUser");
const db = require("../prismaClient");

const {
  uploadToCloudinary,
  deleteFromCloudinary,
  getOptimizedImageUrl,
} = require("../utils/cloudinary");

const User = db.orm.public.User;
const Venue = db.orm.public.Venue;
const Booking = db.orm.public.Booking;

exports.getUserProfile = async (req, res, next) => {
  const user = await User.whereUnique({ id: req.user.id })
    .select(...PUBLIC_USER_FIELDS)
    .first();

  if (!user) {
    return next(new AppError("User not found", 404));
  }

  return sendSuccess(
    res,
    { user: sanitizeUser(user) },
    "User profile retrieved successfully",
    200,
  );
};

exports.updateUserProfile = async (req, res, next) => {
  const { name, email, phone } = req.body;

  const updates = {};
  if (name !== undefined) updates.name = name;
  if (email !== undefined) updates.email = email;
  if (phone !== undefined) updates.phone = phone;

  if (email !== undefined) {
    const existing = await User.select("id")
      .where({ email })
      .where((u) => u.id.neq(req.user.id))
      .first();

    if (existing) {
      return next(new AppError("Email already exists", 409));
    }
  }

  const query = User.whereUnique({ id: req.user.id }).select(
    ...PUBLIC_USER_FIELDS,
  );

  const updatedUser =
    Object.keys(updates).length > 0
      ? await query.update(updates)
      : await query.first();

  if (!updatedUser) {
    return next(new AppError("User not found", 404));
  }

  return sendSuccess(
    res,
    { user: sanitizeUser(updatedUser) },
    "User profile updated successfully",
    200,
  );
};

exports.deleteUserProfile = async (req, res, next) => {
  await User.where({
    id: req.user.id,
  }).delete();
  return sendSuccess(res, null, "User profile deleted successfully", 200);
};

exports.uploadProfilePicture = async (req, res, next) => {
  if (!req.file) {
    return next(new AppError("Profile picture is required", 400));
  }

  const currentUser = await User.whereUnique({ id: req.user.id })
    .select("id", "profilePicture")
    .first();

  if (!currentUser) {
    return next(new AppError("User not found", 404));
  }

  let publicId;

  try {
    const result = await uploadToCloudinary(
      req.file.buffer,
      "profile_pictures",
    );
    publicId = result.public_id;
  } catch {
    return next(new AppError("Failed to upload profile picture", 500));
  }

  let updatedUser;
  try {
    updatedUser = await User.whereUnique({ id: req.user.id })
      .select(...PUBLIC_USER_FIELDS)
      .update({ profilePicture: getOptimizedImageUrl(publicId) });
  } catch (error) {
    await deleteFromCloudinary(publicId);
    throw error;
  }

  if (currentUser.profilePicture && currentUser.profilePicture !== publicId) {
    await deleteFromCloudinary(currentUser.profilePicture);
  }

  return sendSuccess(
    res,
    { user: sanitizeUser(updatedUser) },
    "Profile picture uploaded successfully",
    200,
  );
};

exports.deleteProfilePicture = async (req, res, next) => {
  const user = await User.whereUnique({ id: req.user.id })
    .select("id", "profilePicture")
    .first();

  if (!user.profilePicture) {
    return next(new AppError("No profile picture to delete", 400));
  }

  try {
    await deleteFromCloudinary(user.profilePicture);
  } catch {
    return next(
      new AppError("Failed to delete profile picture from cloud", 500),
    );
  }

  const updatedUser = await User.whereUnique({ id: req.user.id })
    .select(...PUBLIC_USER_FIELDS)
    .update({ profilePicture: null });

  return sendSuccess(
    res,
    { user: sanitizeUser(updatedUser) },
    "Profile picture deleted successfully",
    200,
  );
};
