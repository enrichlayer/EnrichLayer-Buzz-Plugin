<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/enrich-layer-plus-buzz-white.svg">
  <img src="assets/enrich-layer-plus-buzz.svg" alt="Enrich Layer + Buzz" height="48">
</picture>

# Enrich Layer for Buzz

Enrich Layer for Buzz adds contact enrichment and company enrichment to [Buzz](https://github.com/block/buzz-app), Block's chat app. Do a person lookup by work email or profile URL, or a company lookup by website or name, and read the result in a panel without leaving the conversation.

## Features

- Person lookup by work email or profile URL: role, company, career history, education, skills and contact details.
- Company lookup by website or name, with full company profiles: about, details, headcount and growth, offices, funding, acquisitions, similar companies and recent posts. A website is looked up as its root domain, so `https://www.acme.com/pricing` finds the company behind `acme.com`.
- An Enrich Layer button under messages that mention a work email, a profile URL or a company website.
- Ask your Buzz agent to enrich a person or a company.
- A personal history of your lookups. Opening a saved profile again costs nothing.
- Sharing of person and company lookups with your Buzz community, on by default.

## How to use it

- Look someone up from the Enrich Layer page in the sidebar. Paste a work email or a profile URL and press Look up. The profile opens in a panel: role, company, career history, education, skills, contact details and recent posts.
- Look up a company by name or website (for example `Acme` or `acme.com`). A name lists the matching companies with their logo, website, industry, size and location, and one opens in a panel with the company's full profile. A website opens the one company it belongs to.
- Look up people mentioned in a conversation. A message that contains a work email, a profile URL or a link to a company website gets a small Enrich Layer button under it. Nothing is looked up until you click it.
- Ask your Buzz agent, for example "enrich jane@acme.com" or "look up the company acme.com". By default Buzz asks you to confirm before the agent spends credits on a person; company lookups need no confirmation.
- Keep a personal history of your lookups, people and companies. Opening someone you already looked up costs nothing.
- Share person and company lookups with your Buzz community (on by default; you can turn it off in Settings). Teammates then reuse each other's lookups instead of paying for them again.

## Install

Once Enrich Layer is listed in Buzz's plugin directory, add it from there.

Until then, add it from GitHub. In Buzz, go to Settings, then Plugins, then Add. Choose a Git repository and enter:

```
https://github.com/enrichlayer/EnrichLayer-Buzz-Plugin
```

with the branch `main`. Buzz shows what the plugin asks for before it installs. The only access it asks for is network requests to `https://api.enrichlayer.com` and `https://enrichlayer.com`.

## Add your API key

1. Sign up at [enrichlayer.com](https://enrichlayer.com) and copy your API key from the dashboard.
2. In Buzz, open Enrich Layer in the sidebar and paste the key into the card at the top of the page.

To change or remove the key later, use Settings on the Enrich Layer page.

## 300 free credits for new accounts

Just signed up? Email charlesc at enrichlayer dot com from your new account and we'll add 300 free credits. This applies to new accounts only.

## Credits

Each new person lookup uses Enrich Layer credits from your account. A company search by name uses none; looking up a company by its website uses 2, and its full profile 1. The plugin shows what a lookup cost next to it, for example "Used 1 credit". Opening a profile from your history, or one your community shared, makes no request and uses no credits. Refresh asks Enrich Layer for fresh data and uses credits again.

## Settings

Open Settings on the Enrich Layer page.

- **Enrich Layer API key.** Replace or remove your key.
- **Ask before my agent looks someone up.** On by default. When your agent wants to look up someone new, Buzz shows a notice and the lookup runs only if you choose Look up. People already in your history are answered without asking.
- **Share lookups with my community.** On by default. See below.
- **History.** Clear your history on this computer.

Your organization can choose the starting values of Ask before my agent looks someone up and Share lookups with my community. Until you change one of them yourself, it follows your organization's choice and shows "Set by your organization".

## What is sent where

- Lookups go to `https://api.enrichlayer.com` and `https://enrichlayer.com` (a website's company) and nowhere else, through Buzz. The request carries your API key and the email, profile URL or company you looked up.
- Your API key, your settings and your history stay in Buzz's local storage on this computer. They are not synced.
- Sharing is on by default: each lookup is published to your Buzz community through its relay: the email or profile URL you looked up, who looked it up and when, and the profile without its email addresses, phone numbers and posts. Those three stay in your own history and are never shared. To keep a single lookup to yourself, press Don't share this lookup (the incognito button next to Look up) before you look it up.
- With sharing turned off in Settings, nothing is published to your Buzz community.

## Terms and privacy

The plugin collects nothing about you. It has no analytics and talks to no server other than Enrich Layer's API.

Each lookup calls the Enrich Layer API, which is covered by the Enrich Layer [Terms of Use](https://enrichlayer.com/terms-of-use) and [Privacy Policy](https://enrichlayer.com/privacy-policy). You are responsible for having a lawful basis for the people you look up. A Data Processing Agreement is available from privacy@enrichlayer.com, and legal questions go to legal@enrichlayer.com.

## Development

The source is TypeScript in `src/`. `npm run build` compiles it into `plugin.js`, the single file Buzz loads; `plugin.js` is committed and must match what `src/` builds to. To build and run the tests (Node 22 or later):

```sh
npm install
npm run build
npm test
```

`npm run typecheck` checks the types under strict settings.

## License

Copyright 2026 Vertical Int, Inc. Licensed under the [PolyForm Internal Use License 1.0.0](LICENSE).

The Work Sans font embedded in `plugin.js` is licensed separately under the SIL Open Font License 1.1 (`fonts/OFL.txt`). The Buzz plugin SDK types in `vendor/` come from Block's [buzz-plugins](https://github.com/block/buzz-plugins) template and are licensed under the Apache License 2.0.

Buzz is a trademark of Block, Inc. Enrich Layer is not affiliated with Block.
