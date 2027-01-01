# Environments

Three environments, each with its own data. Nothing flows from production
into the others.

```mermaid
flowchart LR
  subgraph Local[Local · your machine]
    VD[npm run dev<br/>:5173]
    SL[(supabase start<br/>Docker: Postgres, Auth,<br/>Studio, Inbucket mail)]
    VD --> SL
  end
  subgraph Preview[Preview · every PR]
    VP[Vercel preview deployment]
    SP[(Isolated Supabase<br/>staging project<br/>synthetic users only)]
    VP --> SP
  end
  subgraph Production[Production · main]
    VM[thd-room-finder.vercel.app]
    SM[(Supabase production)]
    VM --> SM
  end
  Local -->|PR| Preview -->|merge| Production
```

| | Local | Preview | Production |
|---|---|---|---|
| Web app | `npm run dev` | Vercel deployment per PR (includes all stack ancestors) | Vercel, from `main` |
| THabella | Dev middleware proxy | `api/` proxy | `api/` proxy |
| Supabase | `npx supabase start` (Docker) | `thd-room-finder-staging` (Frankfurt, free plan) | Production project (planned, gated) |
| Users | Seeded synthetic users | Seeded synthetic users | Real students |
| Credentials | Local defaults printed by the CLI | Preview-scoped env vars in Vercel | Production env vars in Vercel |
| Migrations | `supabase db reset` freely | Applied by the maintainer | Applied by the maintainer after review |

**Status today:** the local stack runs the focus service: schema, functions,
seed and contract tests ([#17](https://github.com/arudaev/THD-Room-Finder/issues/17),
[contract](../architecture/focus-service.md)). A hosted staging project backs
Vercel previews and, for now, the live app; a separate production project
follows the [pilot checklist](../architecture/pilot-verification.md).

## Staging (previews)

`thd-room-finder-staging` runs in Frankfurt on the free plan. The maintainer
keeps its project ref outside the repo.

- **Schema:** the same migrations as local, applied with
  `npx supabase link --project-ref <ref>` and `npx supabase db push`. The CLI
  uses a temporary login role, so no database password is needed.
- **Data:** `supabase/seed.sql` (synthetic people and sample rooms) via
  `npx supabase db push --include-seed`. Never real students.
- **Vercel:** `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are set
  for **Preview and Production**. Since 15 October 2026 the live app uses this
  project too, so previews and production share data until a production
  project is split off. Set values with `printf '%s' … | vercel env add`, never
  a Windows PowerShell pipe: it adds a byte-order mark, and every request then
  fails in the browser ("You're offline").
- **Auth:** site URL is `https://thd-room-finder.vercel.app`; redirects allow
  that URL, `https://thd-room-finder-*-arudaev-projects.vercel.app/**` and
  `http://localhost:5173/**`. Codes expire after 10 minutes.
- **Email:** custom SMTP through Brevo (`smtp-relay.brevo.com:587`, the Brevo
  SMTP login and an SMTP key). Brevo's *Authorized IPs* blocking is off for
  SMTP keys, because Supabase sends from changing addresses (`525 5.7.1
  Unauthorized IP address` otherwise). Email rate limit: 30 an hour.
- **Sender:** `THD Room Finder <codes@pripev.com>`, an address on a domain
  that is authenticated in Brevo (SPF and DKIM). Never a webmail address such
  as `@outlook.com`: Brevo can't sign for it, the DMARC check fails and THD's
  mail server rejects the code as spam (`554 5.7.0 Reject … spam`, seen
  25 Oct 2026). Brevo's transactional log shows whether a code was delivered.
- **Email templates:** the app asks for a code, so both templates that can
  answer a sign-in must show `{{ .Token }}`, not only a link. Paste them in
  Authentication → Emails → Templates:

  | Template | When Supabase sends it | Source |
  |---|---|---|
  | Confirm signup | The first sign-in of an address (Confirm email is on) | `supabase/templates/sign_in_code.html` |
  | Magic Link | Every later sign-in | the same file |

  Subject for both: `{{ .Token }} · Your THD Room Finder code · Dein Code`,
  so two emails can be told apart and the code shows in the notification.
  The email carries no link and no image: mail filters look at both. Locally,
  `supabase/config.toml` wires the same file, so Inbucket shows what
  students get.

## Run Supabase locally

Needs Docker Desktop running.

```bash
npx supabase start      # first run downloads the images (a few minutes)
npx supabase status     # URLs and local keys
```

| Service | URL |
|---|---|
| API (REST, Auth, RPC) | <http://127.0.0.1:54321> |
| Studio (database UI) | <http://127.0.0.1:54323> |
| Inbucket (catches sign-in emails) | <http://127.0.0.1:54324> |
| Postgres | `postgresql://postgres:postgres@127.0.0.1:54322/postgres` |

Copy `.env.example` to `.env.local` and fill in the URL and the **publishable
(anon)** key from `supabase status`. `.env.local` is gitignored.

```bash
npx supabase db reset   # re-create the database from migrations and seeds
npx supabase stop       # stop the containers (data persists)
```

Sign-in emails never leave your machine locally: open Inbucket to read the
6-digit code (valid for 10 minutes).

### Seeded people

`supabase/seed.sql` creates synthetic people (on the real programme list
from the catalogue migration), a few sample rooms and two live sessions
(Max, Public with his name in A008; Mia, Private in ITC 2: sem(1)). Sign in as any of them with the code from
Inbucket.

| Person | Email | Study profile | Sees a Public session of Lena's as |
|---|---|---|---|
| Lena | `lena@example.test` | AIN, winter 2023 | (her own) |
| Max | `max@example.test` | AIN, winter 2023 | Same batch: "AIN 7 · studying" |
| Jonas | `jonas@example.test` | AIN, winter 2024 | Anonymous claim |
| Mia | `mia@example.test` | KI, winter 2023 | Anonymous claim |
| Sam | `sam@example.test` | none (Private only) | Anonymous claim |
| signed out | (publishable key) | none | Anonymous claim |

### Contract tests

```bash
npx supabase test db    # pgTAP: access, audience, lease and lifecycle rules
```

After changing a migration, regenerate the app's types and commit them with
the migration (the Database workflow checks this):

```bash
npx supabase gen types typescript --local --schema public
```

The output goes into `src/data/supabase.types.ts` below its two header lines.

## Rules

- **Only publishable keys in the browser.** A service-role key never goes into
  `VITE_*` variables, code, screenshots, logs or issues.
- **Synthetic data only** outside production: owner, same batch, same
  programme with another intake, other programme, signed out. No real names
  or emails.
- **Preview ≠ isolation.** A Vercel preview is only isolated if its env vars
  point at the staging project. Production keys are scoped to the Production
  environment in Vercel.
- **Migrations are reviewed code.** They land in a PR, run locally and in
  staging first, and the maintainer applies them to production.
- **Costs are bounded before going live.** See the
  [pilot verification](../architecture/pilot-verification.md) checklist.
