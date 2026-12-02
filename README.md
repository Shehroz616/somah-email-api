# Somah contact email API

This shared API receives enquiries from Somah Group, Funding, FX, and Pay and sends them to one fixed mailbox using SMTP. The older `somah-group-old` app is not connected.

The backend is organized into `src/config`, `src/controllers`, `src/middleware`, and `src/routes`, with `src/app.js` for Express setup and `src/server.js` for startup.

## Run locally

1. Install Node.js 18 or newer.
2. From this directory, run `npm install`.
3. Copy `.env.example` to `.env` and set your SMTP credentials, `SMTP_FROM`, and `CONTACT_TO_EMAIL`.
4. Start the API with `npm run dev`. It listens on port `4000` by default.
5. Set `VITE_CONTACT_API_URL=http://localhost:4000` in each active app's local environment file.

The app's browser origin must be listed in `ALLOWED_ORIGINS`. The example includes common local Vite ports; add or remove origins to match your local setup. For production, set this to the deployed site origins and configure each app's `VITE_CONTACT_API_URL` to the deployed API base URL.

### Vercel

In the email API's Vercel project, add `ALLOWED_ORIGINS` as an environment variable with the exact origins of the deployed frontend sites, comma-separated. For example:

```text
ALLOWED_ORIGINS=https://somah-group.vercel.app,https://somah-funding.vercel.app
```

Use the actual domains shown in the browser address bar, including `https://` and any custom domain, but no paths. After saving the variable, redeploy the API. Preview deployments with different domains must also be explicitly listed if they need to submit forms. The API normalizes trailing slashes in configured values and does not allow unlisted origins.

## SMTP configuration

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` for your mail provider. Use port `465` with `SMTP_SECURE=true` or port `587` with `SMTP_SECURE=false` for STARTTLS. Set `CONTACT_TO_EMAIL` to the mailbox that should receive all submissions.

Never put SMTP credentials in a frontend `.env` file or expose them through `VITE_` variables.

## Endpoint

- `GET /health` returns API health.
- `POST /api/contact` accepts JSON fields `source`, `name`, `company`, `email`, `division`, `message`, and optional `customerType`.

The API validates submissions with Zod, limits request sizes, restricts browser origins, rate-limits requests, and uses the configured recipient rather than an address supplied by the browser.
