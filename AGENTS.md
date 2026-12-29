<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

On a fresh checkout, run `npx next typegen` before `npx tsc --noEmit`. This generates `next-env.d.ts`, including the declarations for imported images.

## Class bookings

The homepage and Classes both use `/api/sessions`. Set `CALCOM_API_KEY` on the server to test live dates. The API includes sold-out slots, so use `nextAvailable` for the homepage.

Cal.com delegates clicks to the document. Its loader runs before the modal is ready. When changing reservation links, verify both a single modal on the selected date and a direct link with the embed blocked.
