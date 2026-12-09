// Prints the body of the "views that need a new source" issue from data/peek/attention.json.
// The stream-check workflow keeps one open issue in sync with it (and closes it when the list
// empties), so a dead stream shows up once, quietly, instead of as a failed run every 6 hours.
import { readFile } from "node:fs/promises";

const { checkedAt, views } = JSON.parse(await readFile(process.argv[2] || "data/peek/attention.json", "utf8"));
const day = (iso) => (iso ? iso.slice(0, 10) : "not in the last 30 days");
console.log([
  `These Peek views have had no working source for 2+ days. Peek already skips them, so visitors don't see anything broken; each just needs a new stream.`,
  "",
  ...views.map((v) => `- **${v.name}** (\`${v.id}\`): last live ${day(v.lastLive)} · ${v.statuses.join(", ")}`),
  "",
  "To fix one: swap its video IDs in the admin Catalog tab (`/peek/admin/`), or give it a new source or a `paused` reason in `public/peek/streams.js`.",
  "",
  `_Kept up to date by the Peek stream check. Last checked ${checkedAt}. Closes itself when the list is empty._`,
].join("\n"));
