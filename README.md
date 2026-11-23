# Hair & Beauty Creative Hub

A place to work, learn and grow your beauty business. The site is operated by Ngebe Holdings (Pty) Ltd and serves customers, independent hair and beauty practitioners, and potential partners in Belgravia, East London.

## Development

This project uses TanStack Start, React, TypeScript, Tailwind CSS and Bun.

\`\`\`sh
bun install
bun run dev
bun run lint
bun run test
bun run build
\`\`\`

## Enquiries and administration

The public enquiry forms and protected \`/admin\` dashboard use Supabase Auth/PostgreSQL and server-side TanStack functions. Apply the migration and configure server environment variables before enabling live enquiry collection.

See [docs/enquiry-admin-setup.md](docs/enquiry-admin-setup.md) for the database migration, required secrets, first-admin provisioning, email notifications and security model. An environment template is available in [.env.example](.env.example).
