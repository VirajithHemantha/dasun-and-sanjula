# Dasun & Sanjula wedding invitation

- `npm install`, then `npm run dev` to run locally, `npm run build` to build.
- Names, date, venue and phone number: `src/invitation.ts`
- Guest link generator: `/admin`
- RSVP and wishes: paste `google-apps-script/Code.gs` into the spreadsheet's Apps Script, deploy it as a web app, and put the `/exec` URL in `GOOGLE_SCRIPT_URL` in `src/invitation.ts`.
