# Database Migrations Guide

This document provides guidelines for safely managing database migrations in this TanStack Start + Cloudflare D1 project.

## Quick Reference

```bash
# Generate a new migration from schema changes
npx drizzle-kit generate

# Check migration status (no changes = schema in sync)
npx drizzle-kit generate  # Should show "No changes detected"

# Apply migrations locally
npx drizzle-kit migrate

# Apply migrations to production
npx drizzle-kit migrate --config=drizzle.config.ts
# (Ensure CLOUDFLARE_* env vars are set)
```

## Migration Safety Rules

### ✅ Allowed (Additive Changes)
- Adding new tables
- Adding new columns with defaults or nullable
- Adding indexes
- Adding new enum values

### ⚠️ Requires Caution
- Renaming columns (use `ALTER TABLE RENAME COLUMN`)
- Changing column types (may require data migration)
- Adding NOT NULL columns (must provide default)

### ❌ Avoid in Starter Template
- `DROP TABLE` statements
- `DROP COLUMN` statements
- Destructive resets (delete all + recreate)

## Development Workflow

1. **Modify Schema**: Edit `src/db/*.schema.ts` files
2. **Generate Migration**: Run `npx drizzle-kit generate`
3. **Review Migration**: Check the generated `.sql` file in `drizzle/`
4. **Test Locally**: Run `npm run dev` and verify functionality
5. **Commit**: Include both schema and migration files

## Baseline Migration

The project uses a single baseline migration (`0001_baseline.sql`) that creates all initial tables:
- `users` - User accounts with auth metadata
- `sessions` - Session management with geo info
- `accounts` - OAuth provider connections
- `verifications` - Email/password verification tokens
- `user_files` - File upload metadata
- `todos` - Todo items with status, priority, due date

Future migrations should be additive only.

## Troubleshooting

### "No changes detected" when expecting changes
- Verify your schema file is exported from `src/db/schema.ts`
- Run `npx drizzle-kit introspect` to see current DB state

### Migration conflicts
If migration files get out of sync:
1. Backup your database
2. Delete `.wrangler/state/v3/d1` (local only)
3. Re-apply migrations with `npm run dev` (auto-applies on start)

## Production Considerations

For production deployments:
- Always backup before applying migrations
- Test migrations on staging first
- Use Cloudflare's time-travel feature for recovery
- Monitor migration application in Cloudflare dashboard
