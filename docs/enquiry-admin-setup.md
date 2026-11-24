# Enquiry storage and Hub administration

## Architecture

The public website submits enquiries through TanStack Start server functions. The server validates the payload, applies a honeypot and minimum-completion-time check, HMAC-hashes the request IP, and calls the database's idempotent submission function. The database is authoritative: an enquiry is committed before the server attempts an email notification.

Supabase provides PostgreSQL storage and administrator authentication. The browser never receives the Supabase service-role key. Public database roles have no table privileges or RLS policies for enquiries, administrator memberships or private settings. Server functions use the service-role key only after validating input; every administrative read or write also verifies the Supabase Auth user and an explicit \`hub_admin_users.role = 'admin'\` membership.

The public website reads only the public contact, workstation and FAQ settings object. If Supabase is not configured or the settings row cannot be read, the site uses the reviewed defaults in \`src/lib/hub-settings.ts\`.

## Required environment

Set these in the deployment environment (Development, Preview and Production as appropriate). Do not prefix server secrets with \`VITE_\`.

| Variable | Purpose |
| --- | --- |
| \`SUPABASE_URL\` | Supabase project URL |
| \`SUPABASE_ANON_KEY\` | Supabase Auth public API key used by server-side Auth requests |
| \`SUPABASE_SERVICE_ROLE_KEY\` | Server-only database access and admin membership lookup |
| \`ENQUIRY_IP_HASH_SECRET\` | Random secret of at least 32 characters for one-way IP HMAC hashing |
| \`RESEND_API_KEY\` | Resend API key for email notifications |
| \`ENQUIRY_FROM_EMAIL\` | Sender identity verified by Resend |
| \`ENQUIRY_TO_EMAIL\` | Comma-separated notification recipients; defaults to \`info@cseh.co.za\` |

Generate an IP hash secret with \`openssl rand -hex 32\`. Store the result in Vercel or the hosting provider's encrypted environment settings, not in this repository. Enquiries continue to persist if the Resend variables are absent or email delivery fails; the admin inbox shows the notification state.

## Database setup

1. Create or select the Supabase project.
2. Apply \`supabase/migrations/202611230001_hub_enquiries_admin.sql\` using the Supabase CLI or SQL Editor.
3. Confirm the migration creates \`enquiries\`, \`hub_admin_users\` and \`hub_settings\`, and that the settings row is present.
4. Create the first administrator in Supabase Authentication. Disable public sign-up if it is not required for another application feature.
5. Grant the administrator role explicitly. Replace the email with the exact administrator account created in step 4:

   \`\`\`sql
   insert into public.hub_admin_users (user_id, role)
   select id, 'admin'
   from auth.users
   where lower(email) = lower('ADMIN_EMAIL_HERE')
   on conflict (user_id) do update set role = excluded.role;
   \`\`\`

6. Set the environment variables above and deploy the application.

There is no public registration flow and no default administrator account. An authenticated Supabase user without a row in \`hub_admin_users\` cannot access the dashboard or any administrative server function.

## Email delivery

Verify the sender domain/address in Resend before setting \`ENQUIRY_FROM_EMAIL\`. Notifications are sent to the comma-separated addresses in \`ENQUIRY_TO_EMAIL\`; if it is omitted, they go to \`info@cseh.co.za\`. A successful database write is returned to the visitor even if Resend is unavailable or \`RESEND_API_KEY\` has not yet been configured; the notification state is recorded as \`failed\` for administrator follow-up.

## Security and operations

- The admin session is stored in an HttpOnly, SameSite=Strict cookie; production uses a Secure \`__Host-\` cookie.
- TanStack Start's CSRF middleware protects server functions. Administrative functions independently enforce authentication and role membership; hiding the admin page is not the security boundary.
- RLS is enabled and forced on all three tables. No anonymous or authenticated client policies are created. Public roles have no table privileges.
- The submission RPC is executable only by \`service_role\`. It applies an atomic limit of five submissions per HMAC-hashed IP per hour and enforces idempotency.
- The raw IP address is not stored. The HMAC secret must remain stable to keep rate limiting consistent.
- Keep Supabase backups enabled, monitor failed email notifications, and define a retention/deletion policy before collecting live personal information.
- The acknowledgement text on the form is implementation copy, not legal advice. Ngebe Holdings should approve the final privacy wording and publish an appropriate privacy notice before collecting live enquiries.

## Admin interface

Open \`/admin\`. Sign in using the administrator account provisioned above. Administrators can search and filter the latest 100 matching enquiries, review contact and message details, update status, add internal notes, and edit the public contact details, opening hours, workstation capacity/prices and six FAQs.

Changes to public settings are read by the root loader on subsequent page requests. Enquiry records and internal notes are never returned by the public settings function.
