// Vercel serverless function.
// Keeps your CricAPI key private on the server — it never reaches the browser.
// Deploy this project to Vercel and set an environment variable named CRICAPI_KEY
// (Vercel dashboard -> Project -> Settings -> Environment Variables). Do not put
// the key directly in this file if your repo is public.

export default async function handler(req, res) {
  const apiKey = process.env.CRICAPI_KEY;

  if (!apiKey) {
    res.status(500).json({ error: 'Server is missing CRICAPI_KEY. Set it in your hosting environment variables.' });
    return;
  }

  const matchId = req.query.matchId;

  try {
    if (!matchId) {
      // No match chosen yet: return the list of current matches so the
      // frontend can show a picker.
      const listRes = await fetch(`https://api.cricapi.com/v1/currentMatches?apikey=${apiKey}&offset=0`);
      const listData = await listRes.json();

      if (listData.status !== 'success') {
        res.status(502).json({ error: 'CricAPI did not return match data.', detail: listData });
        return;
      }

      const matches = (listData.data || []).map((m) => ({
        id: m.id,
        name: m.name,
        status: m.status,
        matchType: m.matchType,
        teams: m.teams
      }));

      res.status(200).json({ mode: 'list', matches });
      return;
    }

    // A specific match was chosen: return its live score detail.
    const scoreRes = await fetch(`https://api.cricapi.com/v1/match_scorecard?apikey=${apiKey}&id=${matchId}`);
    const scoreData = await scoreRes.json();

    if (scoreData.status !== 'success') {
      res.status(502).json({ error: 'CricAPI did not return scorecard data.', detail: scoreData });
      return;
    }

    res.status(200).json({ mode: 'match', match: scoreData.data });
  } catch (err) {
    res.status(500).json({ error: 'Could not reach CricAPI.', detail: String(err) });
  }
}
