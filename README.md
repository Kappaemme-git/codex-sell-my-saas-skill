# Sell My SaaS Codex Skill

Turn a SaaS, app, product, startup, or landing page URL into platform-native sales posts for X/Twitter, LinkedIn, and Reddit.

## Install

```bash
npx codex-sell-my-saas-skill
```

The command installs the `sell-my-saas` skill into:

```text
~/.codex/skills/sell-my-saas
```

## Use

In Codex:

```text
Use sell-my-saas for https://your-saas.com
```

With tone/language constraints:

```text
Use sell-my-saas for https://your-saas.com. Tono diretto e non cringe.
```

Default behavior:

- Reads the product URL.
- Infers product, audience, value proposition, and strongest sales angles.
- Writes one ready-to-post post for X/Twitter, LinkedIn, and Reddit.
- Matches Italian or English based on the user's request.
- Avoids fake proof, hype, and spammy Reddit copy.

## Package Contents

- `sell-my-saas/SKILL.md`
- `sell-my-saas/references/platform-patterns.md`
- `sell-my-saas/agents/openai.yaml`
- `bin/install.js`

## License

MIT
