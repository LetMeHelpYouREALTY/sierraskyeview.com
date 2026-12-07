# Vercel Bot Management — sierraskyeview.com

Current observed state (2026-12-07):

- Total bot traffic ~96.9%
- Bot Protection: Off
- AI Bots: Allow (keep — required for AEO / GPTBot / meta-externalagent)
- BotID: not set up
- Custom bot rules: none

## Recommended settings (do in dashboard or CLI)

Keep AI crawlers allowed. Challenge unknown/non-browser bots only.

```bash
# After `vercel link` to sierraskyeview.com and team janet-duffys-projects:

vercel firewall managed-rulesets update bot-protection --action challenge --yes
# Leave AI Bots on Allow (do NOT deny ai-crawlers)
vercel firewall publish --confirm-name sierraskyeview.com
```

Dashboard:

1. [Bot Protection](https://vercel.com/janet-duffys-projects/sierraskyeview.com/firewall/configure/bot-management?section=bot-protection) → Challenge
2. [AI Bots](https://vercel.com/janet-duffys-projects/sierraskyeview.com/firewall/configure/bot-management?section=ai-bots) → Leave Allow
3. Optional later: BotID Basic on `/api/contact` only

## Why not Deny AI Bots

Verified sources already include gptbot, meta-externalagent, bingbot. Blocking them hurts answer-engine citation and search coverage for this AEO site.
