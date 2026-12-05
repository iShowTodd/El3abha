# El3abha

Find a sports venue, book a slot, and pay the deposit with InstaPay.

| Folder      | What it is                                                     |
| ----------- | -------------------------------------------------------------- |
| `Backend/`  | Express 5 + Prisma API, mounted at `/api/v1`                   |
| `Frontend/` | React 19 + Vite app for players, owners and admins             |

API docs (Swagger) run with the backend: <http://localhost:5000/api-docs>

## Run it locally

You need Node 20+ and PostgreSQL 15+.

1. Copy `Backend/.env.example` to `Backend/.env` and fill it in. You need the database, JWT secrets, Cloudinary and Resend values.
2. Install everything and create the tables:

   ```bash
   npm install          # installs the root, Backend and Frontend packages
   npm run migrate
   ```

3. Start both apps:

   ```bash
   npm run dev
   ```

   - App: <http://localhost:5173>. Vite forwards `/api` to the backend.
   - API: <http://localhost:5000>

### Make an admin

Sign up creates only player and owner accounts. To make an admin, sign up normally, then promote that account:

```bash
npm run make-admin -- you@example.com
```

### Seed data

Development role-check users are created with:

```bash
docker compose exec backend npm run seed
```

| Role   | Email                 | Dev password |
| ------ | --------------------- | ------------ |
| ADMIN  | `admin@el3abha.test`  | `Test@12345` |
| OWNER  | `owner@el3abha.test`  | `Test@12345` |
| PLAYER | `player@el3abha.test` | `Test@12345` |

These accounts are **dev-only**; the seed script refuses to run when `NODE_ENV=production`.

## Image uploads (Cloudinary)

The backend uses the standard `cloudinary` SDK configured via `CLOUDINARY_URL`.

| Endpoint                             | Field(s)             | Allowed types     | Max size |
| ------------------------------------ | -------------------- | ----------------- | -------- |
| `POST /api/v1/users/profile/picture` | `profilePicture`     | JPG, JPEG, PNG, WebP | 5 MB  |
| `POST /api/v1/venues`                | `images` / `image`   | JPG, JPEG, PNG, WebP | 5 MB  |
| `POST /api/v1/owners/venues`         | `images` / `image`   | JPG, JPEG, PNG, WebP | 5 MB  |
| `POST /api/v1/owners/venues/:id/photos` | `images`          | JPG, JPEG, PNG, WebP | 5 MB  |
| `POST /api/v1/bookings`              | `receipt`            | JPG, PNG, PDF     | 10 MB    |

For local development without a Cloudinary account, start the fake Cloudinary container:

```bash
docker compose up -d --build cloudinary-mock
```

Set `CLOUDINARY_URL` to:

- Backend running on your machine:
  `cloudinary://mock_key:mock_secret@mock-cloud?upload_prefix=http://localhost:4000`
- Backend running inside Docker Compose (already set in `docker-compose.yml`):
  `cloudinary://mock_key:mock_secret@mock-cloud?upload_prefix=http://cloudinary-mock:4000`

Uploaded file URLs returned by the mock look like `http://localhost:4000/files/<folder>/<file>.<ext>`.

To switch to real Cloudinary later, replace `CLOUDINARY_URL` in `.env` (and remove the override in `docker-compose.yml`) with the `CLOUDINARY_URL` from your Cloudinary dashboard — no code changes are needed.

**Limits of the fake:** dev-only, no CDN, and no URL-based image transformations.

## How payments work

Players pay a 20% deposit to the stadium's InstaPay address and upload the receipt when they book. The owner checks the receipt in **Bookings**, then accepts or rejects the booking. The rest is paid in cash at the venue. **Earnings** lists every InstaPay receipt. There are no card payments or payouts.

## Deploy (one server)

In production the backend also serves the built frontend, so both run on the same domain. There is no CORS to configure, and the login cookie just works.

| Setting       | Value                              |
| ------------- | ---------------------------------- |
| Build command | `npm install && npm run build`     |
| Start command | `npm run prod`                     |
| Env vars      | Everything from `Backend/.env.example`, with `NODE_ENV=production` |

Run `npm run migrate` once against the production database.

If the frontend is hosted somewhere else, set these:
- `VITE_API_URL=https://your-api.example.com` when building the frontend.
- `CLIENT_URL=https://your-frontend.example.com` on the backend.

## Scripts (from the root folder)

| Script               | Does                                        |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | API + web app together                      |
| `npm run build`      | Builds the frontend into `Frontend/dist`    |
| `npm start`          | Same as `npm run dev`: API + web app        |
| `npm run prod`       | Production: API that also serves `Frontend/dist` |
| `npm run lint`       | Lints the frontend                          |
| `npm run migrate`    | Applies database changes                    |
| `npm run make-admin` | Promotes an account to admin                |
