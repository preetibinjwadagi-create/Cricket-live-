# Live cricket scoreboard (auto-updating, free)

This is a small website: a scoreboard page (`index.html`) plus a tiny backend
(`api/score.js`) that calls CricAPI on your behalf. The backend keeps your API
key private — it never appears in the page your viewers see.

## 1. Get a free CricAPI key
1. Go to https://www.cricapi.com/ and create a free account.
2. Copy your API key from your dashboard. (If you already pasted a key into a
   chat at any point, generate a fresh one there before going live with this,
   just to be safe.)

## 2. Deploy for free on Vercel
1. Go to https://vercel.com and sign up (free tier is enough for this).
2. Create a new project and upload this whole `cricket-site` folder
   (or push it to a GitHub repo first, then import that repo into Vercel —
   either way works).
3. Before your first deploy (or right after), go to:
   Project → Settings → Environment Variables
   and add:
   - Name: `CRICAPI_KEY`
   - Value: (paste your CricAPI key here)
4. Deploy. Vercel will give you a live URL like `your-project.vercel.app`.

## 3. Use it
- Open your deployed URL.
- Pick the match from the dropdown at the top (it lists CricAPI's current
  live matches).
- The scoreboard updates itself automatically every 15 seconds — no manual
  typing needed for the score itself.
- Your choice of match is remembered in the browser, so if you refresh the
  page during your stream it stays on the same match.

## Notes and limits
- CricAPI's free tier has a daily request limit. Polling every 15 seconds
  will use up requests fairly quickly across a long stream — if you hit the
  limit, either raise the `POLL_MS` value near the top of the `<script>` in
  `index.html` (e.g. to 30000 for 30 seconds), or check CricAPI's dashboard
  for your current plan's limits.
- CricAPI's response format can shift over time or vary slightly by match
  type. If a field comes back empty or looks off for a particular match,
  open your browser's developer console on the page to see the raw response
  from `/api/score?matchId=...` and we can adjust the field names in
  `index.html` accordingly.
- Never commit your real API key into a public GitHub repo. Keep it only in
  Vercel's environment variable settings.
