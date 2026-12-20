# Keeping Lovable and GitHub in sync

Lovable project: https://lovable.dev/projects/6634b09c-fe1f-4d41-9270-1559a47b653e
GitHub repo: https://github.com/kushbajpai/my_portfolio

Lovable and this repo are **two copies** of the same site until you connect them. Two options:

## Option A — Connect GitHub in Lovable (recommended, two-way sync)
1. In Lovable: **Settings → Connectors → GitHub** (or the GitHub icon in the editor) → connect your account.
2. Connect/transfer the project to `kushbajpai/my_portfolio`. Lovable syncs the default branch both ways: edits in Lovable commit to GitHub, and pushes to GitHub appear in Lovable.
3. Because this repo's history differs from Lovable's scaffold, the safest route is to let Lovable create/own the repo, then copy `src/`, `public/`, `index.html`, `docs/` and `README.md` from this folder into it and push.

## Option B — Prompt-based updates
The same change set was sent to Lovable's agent as a prompt (see [CHANGELOG.md](CHANGELOG.md)). Re-send a new prompt in Lovable whenever you change content here, or change content in one place and mirror it.

## Local testing of Lovable changes
```bash
git pull           # after connecting sync
npm install
npm run dev
```

## Notes
- Lovable's original scaffold included Supabase and MCP plumbing that this portfolio does not use; this repo omits it to stay lean.
- Do not commit `.env` files or API keys.
