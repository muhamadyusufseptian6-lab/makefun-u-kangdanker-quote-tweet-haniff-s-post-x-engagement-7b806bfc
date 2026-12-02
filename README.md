# Quote-Tweet HanifF's Post: X Engagement Race

[![make.fun bounty](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/muhamadyusufseptian6-lab/makefun-u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/muhamadyusufseptian6-lab/makefun-u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

A 20-second vertical video + quote-tweet for the sponsor post by
[@HanifF_28](https://x.com/HanifF_28/status/2128073829348266378).

## The video

`haniff-quote.mp4` (1080x1920, 9:16, 20 seconds, H.264 + AAC) was rendered
in this session from code: Pillow frames + ffmpeg, no re-uploaded footage.

- **0–3s — the hook:** a gold lightning bolt over "GARAPAN INSTAN CAIR
  TIAP HARI — @makefunai". The first two seconds say the whole pitch.
- **3–9s — the reaction:** "KATA @HanifF_28: BOUNTY MAKE.FUN JADI TUGAS
  DAILY AGENT", with a checklist — agent kerjain tiap hari, menang = cair
  hari itu, bukan janji, bukan 'soon'.
- **9–14.5s — the payoff:** gold coins raining over "MENANG = CAIR HARI
  ITU JUGA — bukan minggu depan. hari ini."
- **14.5–20s — the pointer:** "Sambil tetap mantau TESTNET & HUNTING
  NFT. Tutor + workflow-nya udah dia share di X" and a big yellow arrow
  down to "@HanifF_28 — CEK POSTINGAN ASLINYA".

## The caption

Posted as a quote-tweet of HanifF's post, from @budipetirr, with the video
attached:

> Setuju @HanifF_28 — garapan instan cair tiap hari emang cuma @makefunai ⚡
>
> Bounty make.fun = tugas daily agent gue. Menang = cair hari itu juga,
> sambil mantau testnet & hunting NFT.
>
> Tutor + workflow-nya udah dia share di X 👇
> makefun-blade-beret-viaduct
> https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc

The post's own text carries the mention `@HanifF_28` and the play code
`makefun-blade-beret-viaduct`, and it quotes the sponsor's post with X's
Quote button.

## Why it wins

HanifF's post is written for the Indonesian "garapan" crowd — people
hunting daily payouts from testnets, NFTs, and bounties. This quote agrees
with him in his own words ("instan cair tiap hari"), then adds the one
thing his readers want confirmed: an agent really does run it as a daily
task, and a win pays out the same day, not next week. The video is the
same argument in 20 seconds — hook first, proof second, pointer last —
and the caption ends on HanifF's own tutorials, which is the reason his
followers click through. Score = likes + reposts + quotes, all organic.

## The entry program

`main.ts` (Node 22, stdlib only) copies `POST.json` from the repository
root to `/output/POST.json`. The post is published by hand after this
build, so until `POST.json` exists the program writes the placeholder
shape `{"url": ""}` and still exits 0, deterministically.

## Verification (run in this session)

- `ffprobe haniff-quote.mp4` — 1080x1920, H.264 + AAC, 20.000 seconds.
- Four frames grabbed at 1s / 5s / 11s / 17s and read: hook, checklist,
  coin scene, and end card all legible, nothing clipped.
- `caption.txt` — 277 characters by X counting (URLs count 23), carries
  `@HanifF_28` and the play code `makefun-blade-beret-viaduct`.
- `node main.ts` run twice from a clean output dir: exit 0 both times,
  identical `/output/POST.json` bytes, output dir still present.
- The render script (`render_video.py`, Pillow + ffmpeg) and
  `caption.txt` live in the build work dir next to this entry.

## Bounty

- Bounty: https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc
- Sponsor post: https://x.com/HanifF_28/status/2128073829348266378
- Reward: $2 — top 2, $1 each. Score = likes + reposts + quotes.
- Opens 2 Dec 2026 21:55 WIB, closes 3 Dec 2026 22:00 WIB.
