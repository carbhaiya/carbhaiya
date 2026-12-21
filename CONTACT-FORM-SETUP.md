# Contact form setup (one-time)

How it works: the form on /contact/ posts to the Pages Function
`functions/api/contact.js`, which stores each message in a private
Cloudflare KV namespace. Kendall reads messages at /admin/messages/
(linked from the admin panel) using the same GitHub token as the admin
login; the server verifies the token belongs to the `carbhaiya` GitHub
account before showing anything. No email address is used or published,
and messages are never committed to this public repo.

Pending one-time step in the Cloudflare dashboard (account owner):
1. Workers & Pages -> KV -> Create namespace, name it `carbhaiya-messages`.
2. Workers & Pages -> `carbhaiya` (Pages) -> Settings -> Bindings ->
   Add -> KV namespace: variable name `CONTACT_MESSAGES`,
   namespace `carbhaiya-messages`, Production environment.
3. Redeploy the latest deployment (or push any commit).

Until then the form shows visitors an honest "being set up" error and
stores nothing. After binding, send a test message on /contact/ and
check it appears in /admin/messages/.
