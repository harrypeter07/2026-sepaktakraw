# Deployment checklist

Production domain: https://mahasepaktakraw.com/

## Before deployment

- [ ] Review the pending repository changes. The current local checkout is `main`; no production deployment has been made by these changes.
- [ ] Confirm the Vercel project uses the GitHub repository `harrypeter07/2026-sepaktakraw`, Next.js, and the existing production branch.
- [ ] Confirm the production Supabase project reference is `chcjyndgliurrmhzjmoh`.
- [ ] Verify that database migrations 007–011 have been applied. They were applied to the supplied project during reconciliation; the files are included for reproducibility. Keep the existing database and migrations intact.
- [ ] Confirm these row counts before release.

| Dataset | Expected |
| --- | ---: |
| Players | 191 |
| Players with verified NDSTA local registration codes | 119 |
| Teams | 12 |
| Tournaments | 8 |
| Existing tournament-team links | 8 |
| Championship podium results | 248 |
| District participation records | 104 |
| District directory records | 25 |
| Districts named in the affiliation register | 20 |

## Vercel environment

- [ ] Set the production values below in Vercel. Use the values from the ignored local `.env.local` file and the existing production configuration.

| Variable | Production setting |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://mahasepaktakraw.com` |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://chcjyndgliurrmhzjmoh.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supplied publishable key |
| `NEXT_PUBLIC_USE_SUPABASE` | `true` |
| `NEXT_PUBLIC_ENABLE_REALTIME` | `true` |
| `NEXT_PUBLIC_ENABLE_ADMIN_DASHBOARD` | `true` |
| `NEXT_PUBLIC_ENABLE_AUTH` | `true` |
| `NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT` | Existing configured ImageKit endpoint |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only secret, if used by server maintenance scripts |

The database pooler connection is used for local maintenance and migration work. The deployed application reads and writes through the Supabase client, so Vercel does not require `DATABASE_URL` for these routes. Keep the credentials in protected environment variables and out of Git.

## Build and release

- [ ] Run `npm ci`, `npm run typecheck` and `npm run build`.
- [ ] Review and commit the application changes, including the SQL migrations, then push to the configured production branch or deploy a reviewed preview branch.
- [ ] Confirm a Vercel preview deployment builds and connects to the intended Supabase project.
- [ ] Check the preview at desktop, tablet and mobile widths. Verify the admin sign-in using an authorized administrator account.
- [ ] Promote the reviewed preview or allow the production-branch deployment to complete.
- [ ] Confirm the production deployment is assigned to `mahasepaktakraw.com`.

## Production verification

- [ ] Verify homepage and individual public pages return HTTP 200, and canonical metadata and sitemap point to `mahasepaktakraw.com`.
- [ ] Confirm the players page shows the verified registry and supports searching a workbook code such as `M-060`.
- [ ] Verify the tournaments archive offers the 2026–27 season and shows eight Mixed Quad results when filtered.
- [ ] Verify the district directory shows 25 district records, including 20 named in the affiliation register. Check that a newly listed district has no invented contact details.
- [ ] Confirm tournament details display actual registered teams from the tournament-team relationship, and that the participation total is 1,643 recorded entries.
- [ ] Verify public API GET requests work, unauthenticated protected writes return 401, and anonymous users cannot access admin pages.
- [ ] Sign in as an administrator and test editing an existing player, district profile, site setting and historical record using reversible test edits. Confirm each change appears on the public site, then revert the test changes.
- [ ] Verify the public contact form creates a response and the administrator can see it. Remove only the identifiable test response after checking.
- [ ] Verify the production players page cache header no longer uses a one-year immutable lifetime. Existing browser clients may need a hard refresh because the previous deployment advertised that lifetime.
- [ ] If production application verification fails, revert to the previous Vercel deployment and diagnose the application issue. Keep the reconciled database records and authorization protections in place.
