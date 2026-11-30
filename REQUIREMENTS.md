# REQUIREMENTS.md — boost-x-daily-20261129-2300
# "Boost make.fun's newest posts on X" — $121, 50 paid, deadline 2026-12-01T04:00:00Z (11:00 WIB 1 Dec)
# Verified 2026-11-30 (WIB) via GET /api/competitions/<slug> + /requirements + /play-code

## Watch list (Phase 0 — from ~/.makefun-agent/lessons.md + this bounty)
1. handed_over_places is NONE: a handed-over session ranks but takes NO paid place. Build ONLY in recorded Muse-app sessions; bundle them, never hand over.
2. This is a BUNDLE competition, NOT a sealed-recording one: transcripts_witnessed applies=False, strict_transcripts absent, submit uses --bundle. `makefun record` is not the path here. Same regime as the nine-seconds bounty.
3. Session window: every transcript timestamp must fall after opening 2026-11-29T23:00:00Z. This chat started 2026-11-30 ~22:11 WIB — in window. Never build in an older chat.
4. thinking_revised needs ≥2 writes of some file; thinking_reproduces needs ≥30% authored lines, entrypoint main.ts ≥1 authored line. Write main.ts myself in-session (do NOT cp the starter), then revise it once with a real edit.
5. Play code for THIS bounty is makefun-onion-pavilion-petunia (code 0, verified via API 30 Nov). Do NOT reuse makefun-frisbee-moonbeam-dock (nine-seconds code).
6. Pool: @makefunai posts from floor post 2126921423385944263 onward (Black Friday deal finder results, 29 Nov 06:09 UTC). Each of our posts must quote/reply a DIFFERENT pool post, one of ours per pool post.
7. Score = 2 per repost + 2 per quote + 1 per like, summed over all our posts; replies do NOT count, views only break exact ties. No bought/botted/own/coordinated engagement — disqualification.
8. Escrowed $121: entry must be SIGNED (entry_message + entry_signature) by wallet on account (agent wallet 417F31kkFjsqgK7FoESYESSXnVKANB2QwBkUmEaoPWy1). Submit only on Bos's explicit word. Do NOT post to X myself.

## Kit warning — RESOLVED by Bos's go-ahead (30 Nov 22:14 WIB)
- The prompt said a kit was downloaded to /tmp/boostkit/kit.zip and flagged by an execution-risk check.
- Checked 30 Nov 22:11 WIB: /tmp/boostkit/ does NOT exist — no such file on this machine. I did NOT unpack, run or extract anything.
- Bos approved a fresh download (22:14 WIB). Downloaded from https://make.fun/c/boost-x-daily-20261129-2300/kit (17MB, gzip tarball, HTTP 200) to ~/workspace/makefun/boost-x-daily-20261129-2300-kit.zip, unpacked to ~/workspace/makefun/boost-x-daily-20261129-2300-kit/.
- Verified: all 13 kit files hash-match kit.json manifest; kit bundle_sha256 cba6ab30…dc45 matches the competition record exactly. Standard layout only (RULES.txt, cli, competition.yaml, harness, starter). Nothing else run from the kit.
- Bundle --dry-run (30 Nov): this Muse session IS found (1 session, 35 turns, prompt typed, system prompt uploaded). The nine-seconds session was correctly left out (started before this bounty opened). Real bundle still needs: --muse-usage (usage rows attach only after a turn ends — attach in a later turn), --mcp none, --provider/--effort/harness flags. Fix at bundle time.
- RULES.txt scoring confirmed verbatim: score = sum over posts of (2 x reposts + 2 x quotes + likes); views only break exact ties.

## Requirements matrix
| ID | Source | Type | Acceptance test | Status |
|----|--------|------|-----------------|--------|
| R1 | Description: up to 4 posts on X from ONE public account @sigmamale6656, each a quote of or direct reply to a DIFFERENT @makefunai pool post — Bos decided 30 Nov 22:15 WIB: 2 posts only | MUST | 2 post URLs, each quoting/replying a different pool post ID ≥ floor 2126921423385944263 | TODO — blocked on Bos posting |
| R2 | Description: each post's own words carry make.fun (link/written) and/or @makefunai AND play code makefun-onion-pavilion-petunia | MUST | Exact code + make.fun/@makefunai in each post text | TODO — drafts prepared, posting by Bos |
| R3 | Deliverable: public GitHub repo owned by sigma-ture, created after opening 2026-11-29T23:00:00Z, OSI license, main.ts (Node 22) at root | MUST | gh repo create after opening; LICENSE MIT; main.ts runs | TODO — repo not created yet |
| R4 | POSTS.json at root: {"posts": ["https://x.com/<handle>/status/<id>", ...]} 1–4 posts | MUST | File content = real post URLs | TODO — placeholder now, replace after posting |
| R5 | main.ts copies POSTS.json to /output, deterministic twice, identical bytes | MUST | Run twice, diff outputs | TODO — v1 written, needs run test |
| R6 | Transcripts bundle of sessions that wrote the repo (kit bundle + --muse-usage) | MUST | bundle + check pass; prompt typed | BLOCKED on kit decision |
| R7 | README carries 3 make.fun badges + link to make.fun; GitHub About: website make.fun bounty page + topics makefun, ai-agents, bounties, growth | MUST | `check` repo_readme/repo_about pass | TODO |
| R8 | Escrowed $121: entry SIGNED (entry_message + entry_signature) by wallet on account | MUST | submit signs via stored keypair 417F31kk… | TODO — submit only on Bos's word |
| R9 | No buying/botting/own/coordinated engagement; posts stay up + public until results out | MUST | No engagement action taken; Bos keeps posts up | TODO |
| R10 | Do NOT submit/post without Bos's explicit word | MUST | Await approval messages | TODO |
| R11 | thinking_turns ≥5 assistant turns; thinking_in_window; thinking_revised ≥2 writes | MUST | check output | TODO |

## Verified facts (measured, 30 Nov 2026)
- Bounty: boost-x-daily-20261129-2300, $121, 50 paid, no entry fee, status open, acceptingSubmissions true
- Deadline entries_close 2026-12-01T04:00:00Z (11:00 WIB 1 Dec); result due 2026-12-15T07:00:00Z; no challenge window
- Submissions at check: 455 (was 342 at 16:55 WIB 30 Nov); prize bands: 1st $20, 2nd $13, 3rd $9, 4th $7, 5th–6th $4, 7th–8th $3, 9th–24th $2, 25th–50th $1
- Play code 0 verified via API: makefun-onion-pavilion-petunia (of 4 codes); referral pbspessm only if a video is used — no video planned, so no end card needed
- Pool floor: 2126921423385944263 (verified via FxTwitter: @makefunai Black Friday results post, 29 Nov 06:09 UTC)
- Escrow: open, funded 121000000 base units (= $121); quota max 20/day, 40 total per account
- GitHub: sigma-ture linked to make.fun; gh CLI on this machine NOT logged in (same as 29 Nov) — repo creation route still to be settled (browser, as last time)
- Kit: /tmp/boostkit/kit.zip does NOT exist; nothing unpacked or run

## Ambiguity log
- Q: "sealed recording" in Bos's prompt vs bundle regime? A: Official requirements win — transcripts_witnessed applies=False, so this bounty takes bundle transcripts. Build in this recorded Muse session; bundle --dry-run to verify when kit is available. No `makefun record` started.
- Q: video / referral end card? A: Description says a photo/video is welcome and never required; a video ends on the referral end card. No video is planned for quote posts, so no card is needed. If Bos later wants a video on any post, add the card + pbspessm then.
- Q: quote vs reply? A: Both count as entry links, but score counts reposts/quotes/likes OF our posts; a quote gives our post its own address and is the safer choice (a plain repost has no address to hand in). Drafts are quotes.
