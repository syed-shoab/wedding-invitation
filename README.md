# Faizan & Aqsa’s Nikah invitation

Run `npm install`, then `npm run dev`. Open [the local invitation](http://localhost:3000).

`npm run build` exports the site to `out/` for static hosting.

The wedding schedule is based on the [original invitation](https://aqsamahreen510syed-ui.github.io/AqsaFaizan/?v). Haldi & Manja takes place at Safia Sadan in Nacharam, Secunderabad. The countdown targets the start of the Nikah date in India. Each calendar button opens a prefilled Google Calendar event. Prayer-relative timings appear in the descriptions of all-day reminders. The Walima starts at 9:00 PM IST, with a one-hour editable slot in Google Calendar because the invitation gives only the start time.

## Deploy on GitHub Pages

1. In your repository, open **Settings → Pages** and select **GitHub Actions** as the source. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)
2. Push the project to the repository’s default branch. If you pushed before enabling Pages, run **Build and deploy invitation** from the **Actions** tab.
3. Open the deployment link in the workflow run once the publish job succeeds.

The [workflow](.github/workflows/pages.yml) builds every branch push and pull request. The default branch publishes to Pages, with the base path taken from the repository’s Pages settings.

## Guestbook

The invitation uses the public Formspree submission endpoint configured in [app/wedding.js](app/wedding.js). Sign in to Formspree and open the form’s **Submissions** tab to read wishes from guests. [Formspree setup documentation](https://help.formspree.io/articles/building-your-form/building-an-html-form)

To switch endpoints, set `NEXT_PUBLIC_GUESTBOOK_ENDPOINT` in `.env.local` and rebuild. The endpoint accepts a browser POST with URL-encoded `name` and `message` fields. An empty override enables draft-only mode. Use public submission URLs for client-side configuration.

## Clay artwork

The three original illustrations were created with the built-in ImageGen tool. The characters are imagined clay figures.

- `public/clay-invitation.webp` — “Create a new 3D modeling-clay illustration for the hero of a joyful Indian Muslim nikah web invitation. Real alpha transparent background. Square centered full composition, entire prop edges inside canvas with about 4% padding. Warm handmade textured polymer clay stop-motion miniature style, bright studio lighting, beautiful lovable handmade imperfections. Cute adult Indian bride in modest rose-pink bridal outfit with embroidered dupatta fully covering hair and loose shoulders, adult Indian groom in sage green sherwani and cream embroidered topi, a short dark beard, both smiling facing each other gently. They sit side by side under a cream scalloped Mogul arch with apricot panels, miniature lilac roses, jasmine, draped olive-green foliage, terracotta pots and miniature gold lanterns. Base is a scalloped cream oval plinth. Lavender and warm raspberry decorative details. Rich enough to look like a professionally photographed clay diorama, warm and jubilant with soft tangible texture and dimensional shadows. No lettering, text, typography, hearts allowed only as small modeled props, no watermark, no background beyond isolated diorama, no photographic people.”
- `public/clay-countdown.webp` — “Generate one square, isolated 3D handcrafted polymer clay stop-motion wedding illustration on alpha transparent background. A round rosy raspberry retro alarm clock with curved mauve twin bells and raised cream face, beside a little stack of cream blank calendar reminder cards with three small lavender binder loops and one raised red heart in the middle of the top card. Surround this with two small terracotta pots of jasmine and green leaves, a low vanilla clay pedestal, a few red hearts floating above. Straight on, apparent dimension, handcrafted tactile sculpting with fine soft imperfections, bright warm softbox, slightly whimsical, inviting, cohesive peach, pale lilac, espresso plum, coral raspberry, leafy green, cream. Tight full composition with short transparent clear margins. Absolutely zero written text or numbers on the cards or around the image. No background or large drop shadow.”
- `public/clay-memories.webp` — “Create an original wide 3:2 collection of three instantly recognizable printed POLAROID pictures arranged side by side, fanned slightly, pinned together as one cutout asset on a genuinely transparent background. The middle photo is 14% larger. Inside each photo is a different tactile clay stop-motion scene starring the same fictional adult Indian Muslim newlyweds: bride wearing modest pink/lilac long wedding clothing with hair fully covered in an embroidered wedding hijab, groom wearing sage green sherwani, cream topi, short dark beard. First photo: laughing across a tray of tea in a garden. Center photo: both standing under a jasmine-bedecked cream Mughal arch, posed together smiling. Last photo: groom and bride seated under warm clay lanterns, looking at the viewer. Chunky warm cream Polaroid frames, a discreet small flower cluster with foliage near lower left of group and one or two small raspberry clay hearts clipped on top edges. Bright cheerful hand-sculpted 3D miniature stop-motion, warm peach-lilac palette, visible fine tactile texture on figures. No writing of any kind. Isolated transparent background, just the linked series of photographs, no hands, no shadow plane, include entire outlines, tiny padding.”
