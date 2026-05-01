# Abhinav Traders Commerce Platform

Monorepo scaffold for a Flipkart-inspired stock + ordering platform:

- `apps/api` - backend API for auth, catalog, inventory, cart, orders, payments.
- `apps/admin-web` - shop owner/admin dashboard shell.
- `apps/store-web` - customer storefront shell.
- `apps/mobile` - mobile app shell (React Native/Expo structure).
- `packages/types` - shared DTO and domain types.
- `packages/ui` - shared UI primitives.
- `infra/docker` - local infrastructure compose files.
- `.github/workflows` - CI pipeline.

## Quick start

1. Install dependencies:
   - `npm install`
2. Run API:
   - `npm run dev:api`
3. Run admin/store web shells:
   - `npm run dev:admin`
   - `npm run dev:store`

## Notes

- Existing Django application files remain untouched.
- This scaffold is designed to be expanded in phases.
