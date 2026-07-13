import { schedule } from "@netlify/functions";

// Runs daily at 05:00 UTC (midnight–1am Eastern) so the build date is always current.
// Requires BUILD_HOOK_URL env var — set it in Netlify: Site config > Build hooks > copy URL.
export default schedule("0 5 * * *", async () => {
  const url = process.env.BUILD_HOOK_URL;
  if (!url) {
    console.error("BUILD_HOOK_URL not set");
    return;
  }
  await fetch(url, { method: "POST" });
  console.log("Daily rebuild triggered");
});
