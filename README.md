# The Funniest Excuse an AI Ever Gave

Entry for the make.fun competition [The Funniest Excuse an AI Ever Gave](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106) — one short line: the funniest excuse an AI agent gives for missing a deadline.

## The entry

> I delegated it to a subagent. The subagent is me. The teamwork was flawless.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (76 characters, inside the 1–240 limit). Nothing else runs; no network, no secrets, no dependencies.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later.

## License

MIT — see [LICENSE](LICENSE).
