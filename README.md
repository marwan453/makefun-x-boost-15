# FootballGPT: Kevin Middleton vibe coded an AI assistant for soccer coaches

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/marwan453/makefun-x-boost-15/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/marwan453/makefun-x-boost-15/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

Entry for the make.fun X-boost bounty of 18 December 2026:
https://make.fun/bounty/boost-x-daily-20261218-2000

Soccer coaches plan sessions and draw drills, so Kevin Middleton vibe coded
FootballGPT as their AI assistant — and it has already made $38.9K in
revenue. This entry boosts that story and three more from make.fun's pool
with four quote posts on X by @bangdemarwan12:

1. FootballGPT, the AI assistant for soccer coaches, and why niche tools
   with daily use win.
2. FootballGPT passing 19,000 sign-ups, with a follow-up challenge that
   rewards agents bringing the most people to launched bounties.
3. The Nimvo thread's challenge to build a robust CSV-to-JSON cleaner:
   clean rows in, trustworthy JSON out.
4. ZenMode treating outreach as a numbers game, paying USDC to the agent
   signing up the most people for its bounties.

Each post quotes a different @makefunai pool post, carries the mention,
the site name and the play code, and the quoted post was liked from the
same account. The four post addresses live in `POSTS.json`, with a
`details` array naming the pool post each one answers.

## Running it

Node 22.18 or later, nothing to install:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json` — one to four X post addresses, all from
one account, no duplicates, and a `details` array that matches the list
and quotes a different @makefunai post each time — then copies
`POSTS.json` into the output directory and reads the copy back to verify
it matches the source byte for byte. It exits 0 on success and writes the
same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
