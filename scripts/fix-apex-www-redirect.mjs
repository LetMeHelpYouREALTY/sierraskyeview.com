#!/usr/bin/env node
/**
 * Sets sierraskyeview.com → www.sierraskyeview.com redirect to HTTP 308 Permanent.
 * Vercel defaults redirectStatusCode=null to 307 Temporary, which weakens SEO signals.
 *
 * Usage:
 *   VERCEL_TOKEN=... node scripts/fix-apex-www-redirect.mjs
 *
 * Dashboard alternative:
 *   Project → Settings → Domains → sierraskyeview.com → Redirect → 308 Permanent
 */

const PROJECT_ID = "prj_nCiuHRTAbkRATqEFxV4jBjleEO2h";
const TEAM_ID = "team_EIbjFXaDDtGMTweb5Hvo3CG3";
const DOMAIN = "sierraskyeview.com";
const REDIRECT_TO = "www.sierraskyeview.com";

async function main() {
  const token = process.env.VERCEL_TOKEN || process.env.VERCEL_ACCESS_TOKEN;
  if (!token) {
    console.error("Missing VERCEL_TOKEN or VERCEL_ACCESS_TOKEN");
    process.exit(1);
  }

  const url = `https://api.vercel.com/v9/projects/${PROJECT_ID}/domains/${DOMAIN}?teamId=${TEAM_ID}`;
  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      redirect: REDIRECT_TO,
      redirectStatusCode: 308,
    }),
  });

  const body = await res.json();
  if (!res.ok) {
    console.error("Failed:", res.status, JSON.stringify(body, null, 2));
    process.exit(1);
  }

  console.log("Updated domain redirect:");
  console.log(`  ${body.name} → ${body.redirect} (${body.redirectStatusCode})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
