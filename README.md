# Ascend landing page

Marketing site for the Ascend calisthenics app. Built with SvelteKit and prerendered to plain
static HTML, so it can be hosted anywhere (Cloudflare Pages, Netlify, Vercel, GitHub Pages).

## Getting started

You need Node.js 22.17 or newer. SvelteKit requires it and `.npmrc` sets `engine-strict`, so
`npm install` fails on older versions.

```sh
npm install
npm run dev      # local dev server
npm run check    # type-check
npm run build    # writes the static site to build/
npm run preview  # serves the production build locally
```

## Tech stack

- [SvelteKit](https://svelte.dev/docs/kit) with Svelte 5 runes and TypeScript
- [`adapter-static`](https://svelte.dev/docs/kit/adapter-static), configured in
  [vite.config.ts](vite.config.ts) (there is no `svelte.config.js`)
- Inter and Outfit variable fonts, self-hosted through Fontsource
- No backend and no tracking scripts: the waitlist form posts straight to your email tool

## Project structure

```text
src/
  app.html              HTML shell
  app.css               Global styles and design tokens
  lib/
    config.ts           Launch settings and ad headlines
    components/         Page sections and shared UI
    tracks.ts           Skill catalog (from the app)
    steps.ts            Progression steps (generated from the app)
    figure.ts           Athlete figure drawing (port from the app)
    moves.ts            Hero and demo animations (port from the app)
    stress.ts           Joint stress rules (port from the app)
  routes/
    +page.svelte        Landing page, including the FAQ and page metadata
    privacy/            Privacy policy
static/                 Icons, share image, robots.txt and app screenshots
```

## Deploying

Run `npm run build` and upload `build/` to any static host. Serve it from the root of a domain:
links such as `/privacy` are absolute, so a subpath like `username.github.io/ascend` won't work
without setting a base path.

## Before you launch

Fill in [src/lib/config.ts](src/lib/config.ts):

| Setting | What it does |
| --- | --- |
| `siteUrl` | Your domain. Turns on the canonical URL and the share image for social and ad previews. |
| `waitlistEndpoint` | Form URL from your email tool. Until it's set, the waitlist shows as opening soon everywhere and nothing is collected. Set it to open the form and bring back every sign-up button. |
| `playStoreUrl`, `appStoreUrl` | Once either is set, store buttons replace the waitlist form everywhere. Android launches first, so set `playStoreUrl` first. |
| `contactEmail` | Shown on the privacy page. |

Then:

1. Read [src/routes/privacy/+page.svelte](src/routes/privacy/+page.svelte) and name your email
   provider. Have someone qualified review it before you collect emails or run ads.
2. Check the FAQ in [src/routes/+page.svelte](src/routes/+page.svelte), especially the platform
   answer, once your launch plans are final.

## Running ads

**Match the headline to the ad.** Add `?skill=` to a link and the hero changes to suit:

| Link | Headline |
| --- | --- |
| `?skill=planche` | Get the planche. Keep your wrists. |
| `?skill=front-lever` | Get the front lever. Keep your shoulders. |
| `?skill=back-lever` | Get the back lever. Keep your shoulders. |
| `?skill=muscle-up` | Get the muscle-up. Keep your elbows. |
| `?skill=handstand` | Get the handstand. Keep your wrists. |
| `?skill=one-arm-pull-up` | Get the one-arm pull-up. Keep your elbows. |
| `?skill=human-flag` | Get the human flag. Keep your shoulders. |

With no `?skill=`, the hero cycles through the planche, front lever, muscle-up and handstand. Links for those four also lock the animation to that skill. Edit the headlines in `src/lib/config.ts` and the animated skills in `heroSkills` in `src/lib/moves.ts`.

**See which ad worked.** `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `skill` from
the link are sent along with each sign-up, plus `platform` (android or ios), which shows you how
much iPhone demand you have.

**Conversion tracking.** No tracking scripts are installed. If you add Meta Pixel or Google tags in
`src/app.html`, the form already fires `Lead` and `generate_lead` on a successful sign-up. Update the
privacy page when you do, and add a consent banner if you're advertising in the EU, UK or other
regions that require one.

**Health ad rules.** Meta and Google restrict health claims. Keep ad copy to what the app does
(warnings, deloads, joint prep) and avoid promising to prevent injury.

## Keeping it in sync with the app

- `src/lib/tracks.ts` is copied from the app's skill catalog.
- `src/lib/steps.ts` is generated from the app's `exercises.dart`: mastery targets, cues, per-step
  joint stress and the joint-prep flag shown in the skill explorer.
- `src/lib/figure.ts` and `src/lib/moves.ts` are ports of `figure.dart` and `move_library.dart`, so
  the hero athlete and demo tiles use the app's own proportions and keyframes.
- `src/lib/stress.ts` is a port of `fatigue_analyzer.dart` and `skill_slot_rules.dart`.
- The counts on the page (25 skills, 133 exercises, 18 programs, 28 achievements) and the rules (6 weeks, 2 hours, 3
  skills, +10%) come from the app's code. Update them if those change.
- `static/screens/` holds real app screenshots taken with sample training data.
  `Phone.svelte` draws its own status bar, so keep them 390 × 844 with no status bar in the image.
