const { ok, fail, noContent, ref, bearer, jsonBody } = require("../helpers");
const ex = require("../examples");

const tags = ["Auth"];

const refreshCookieHeader = {
  "Set-Cookie": {
    description:
      "`refresh_token` (httpOnly, path `/api/v1/auth`). Sent back automatically to `/auth/refresh`.",
    schema: { type: "string", example: "refresh_token=eyJhbGci...; Path=/api/v1/auth; HttpOnly; SameSite=Strict" },
  },
};

const withCookie = (response) => ({ ...response, headers: refreshCookieHeader });

module.exports = {
  "/auth/signup": {
    post: {
      tags,
      summary: "Create an account (player or owner)",
      description:
        "Creates the account, returns an access token and sets the `refresh_token` cookie.",
      security: [],
      requestBody: jsonBody(
        { $ref: "#/components/schemas/SignupInput" },
        {
          name: "Omar Gamal",
          email: "omar@example.com",
          phone: "01012345678",
          password: "secret123",
          role: "PLAYER",
        },
      ),
      responses: {
        201: withCookie(
          ok("Account created", "User created successfully", {
            user: { id: 12, name: "Omar Gamal", email: "omar@example.com", phone: "01012345678", role: "PLAYER" },
            token: ex.TOKEN,
          }),
        ),
        400: fail("Validation error (all messages joined with \", \")", {
          missingName: "Name is required, Name must be 2-30 characters",
          invalidEmail: "Invalid email address",
          invalidPhone: "Phone must be a valid Egyptian mobile number",
          weakPassword: "Password must contain a number",
          invalidRole: "Role must be PLAYER or OWNER",
        }),
        409: fail("Email is taken", "Email already exists"),
      },
    },
  },

  "/auth/login": {
    post: {
      tags,
      summary: "Log in",
      description: "Returns an access token and sets the `refresh_token` cookie.",
      security: [],
      requestBody: jsonBody(
        { $ref: "#/components/schemas/LoginInput" },
        { email: "omar@example.com", password: "secret123" },
      ),
      responses: {
        200: withCookie(
          ok("Logged in", "User logged in successfully", { user: ex.user, token: ex.TOKEN }),
        ),
        400: fail("Validation error", {
          invalidEmail: "Invalid email address",
          missingPassword: "Password is required",
        }),
        401: fail("Wrong credentials", "Invalid email or password"),
        403: fail("Account suspended by an admin", "Your account has been suspended. Please contact support."),
      },
    },
  },

  "/auth/forgotPassword": {
    post: {
      tags,
      summary: "Send a 6-digit reset code by email",
      description:
        "The code is valid for 10 minutes. The answer is the same whether the email is registered or not, so it can't be used to find out who has an account.",
      security: [],
      requestBody: jsonBody(
        { type: "object", required: ["email"], properties: { email: { type: "string", format: "email" } } },
        { email: "omar@example.com" },
      ),
      responses: {
        200: ok("Code sent (or the email is not registered)", "If an account exists for this email, a reset code has been sent to it", null),
        400: fail("Validation error", { invalidEmail: "Invalid email address" }),
        500: fail(
          "The email could not be sent (in development the message is \"Error sending the email. Try again later.\")",
          "Internal Server Error",
        ),
      },
    },
  },

  "/auth/verifyResetCode": {
    post: {
      tags,
      summary: "Verify the reset code",
      description:
        "On success sets the `resetToken` cookie (10 minutes) that `/auth/resetPassword` needs.",
      security: [],
      requestBody: jsonBody(
        {
          type: "object",
          required: ["resetCode"],
          properties: { resetCode: { type: "string", pattern: "^\\d{6}$" } },
        },
        { resetCode: "493021" },
      ),
      responses: {
        200: {
          ...ok("Code verified", "Reset code verified", null),
          headers: {
            "Set-Cookie": {
              description: "`resetToken` (httpOnly, path `/api/v1/auth`, 10 minutes)",
              schema: { type: "string" },
            },
          },
        },
        400: fail("Bad or expired code", {
          format: "Code must be 6 digits",
          invalid: "Reset code is invalid or has expired",
        }),
      },
    },
  },

  "/auth/resetPassword": {
    post: {
      tags,
      summary: "Set a new password",
      description:
        "Needs the `resetToken` cookie from `/auth/verifyResetCode` (the browser sends it automatically).",
      security: [{ resetCookie: [] }],
      requestBody: jsonBody(
        {
          type: "object",
          required: ["password", "confirmPassword"],
          properties: {
            password: { type: "string", minLength: 8, maxLength: 20, description: "Must contain a letter and a number" },
            confirmPassword: { type: "string" },
          },
        },
        { password: "newSecret123", confirmPassword: "newSecret123" },
      ),
      responses: {
        200: ok("Password changed", "Password changed successfully", null),
        400: fail("Validation error or bad reset session", {
          weakPassword: "Password must be 8-20 characters",
          mismatch: "Passwords do not match",
          noCookie: "Reset session expired. Please verify your code again",
          invalidSession: "Invalid or expired reset session",
        }),
      },
    },
  },

  "/auth/refresh": {
    post: {
      tags,
      summary: "Get a new access token",
      description:
        "Uses the `refresh_token` cookie set by signup / login. Call it when any endpoint answers 401.",
      security: [{ refreshCookie: [] }],
      responses: {
        200: ok("New access token", "Token refreshed successfully", { token: ex.TOKEN }),
        401: fail("No / bad refresh token (the cookie is cleared)", {
          noCookie: "Refresh token not found",
          invalid: "Invalid or expired refresh token",
          userGone: "Session is no longer valid",
        }),
      },
    },
  },

  "/auth/logout": {
    post: {
      tags,
      summary: "Log out",
      description: "Clears the `refresh_token` cookie.",
      security: bearer,
      responses: {
        204: noContent("Logged out (no body)"),
        401: ref("Unauthorized"),
        403: fail("Account suspended", "Your account has been suspended. Please contact support."),
      },
    },
  },
};
