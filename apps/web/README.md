# SAMRUDDHI web compatibility proof of concept

This is an isolated, non-production vinext/Cloudflare compatibility scaffold.
It is not the production application and contains no authentication, database
connection, secrets, customer/member data, or financial posting logic.

## Requirements

- Node.js 22 or newer
- npm

## Local checks

```bash
npm install
npm run check:compat
npm run build
npm run dev
```

The Cloudflare Workers adapter/configuration must be generated and validated
using the official vinext setup flow after the basic build passes. Do not deploy
this proof of concept or add production credentials.

## Exit criteria

- Clean install and reproducible lockfile
- Compatibility check reviewed
- Production build succeeds
- Cloudflare local preview succeeds
- No privileged credentials in client output
- Automated quality checks pass

A successful local build alone does not close J6 or authorize production use.
