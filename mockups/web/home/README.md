# Home design · Matchday and the Spaces

Open [the interactive prototype](index.html) or view the [desktop](desktop.png) and [phone](phone.png) captures. This is a sample edition for design review. Fixture times, contests, questions, activities, identities, and standings are illustrative. Picks are local to the open page. The header links to the main local app on port 4173.

## How Home runs at launch

The `GET /public/home` endpoint in the Fans Contest API returns an ordered list of sections. Backend defaults determine the order, content sources and fallbacks. Spotlight leads with an eligible public highlight, then falls back to a public Space, then to the welcome section. Match Centre uses the available fixture edition, results come from published contest outcomes, and community activity uses the public feed. The API omits optional sections with no eligible content.

The web app maps each section type to a branded, responsive component and keeps the header and footer in the page shell. Public contests from every format can appear. Only eligible, open Prediction and Code Swap contests offer web play, and the API enforces eligibility when a fan enters. Web is the first client. Mobile can adopt the same section contract after its release.

The API and web implementation cover a busy matchday, a quiet day led by a Space, and an empty day showing the welcome section and “Inside Fans Contest” panel. Creative spotlight uses public contest covers. Result cards open a published fan result verified against the final scoreboard. The gallery of individual submissions below is a design example.

Home refreshes as its source content changes. Editorial scheduling and publishing of Home features or page editions are outside the web launch scope.

## Home on a quiet day

- **Keep a welcoming lead.** If a public Space leads, show its name, artwork or branded text treatment, and a “Visit Space” action. If there is no eligible contest or Space, use a platform-owned fan photograph in the plum Spotlight with “There’s room for you here.” Give guests the “Join the family” action and members a link to their Spaces.
- **Let real content move up.** On a day without fixtures, a published gallery or result can sit directly below Spotlight. A single result gets one card at a comfortable reading width. Collapse empty rows and their headings so they leave no gaps on desktop or phone.
- **Explain an empty selection in place.** If a fan explicitly selects a date with confirmed zero fixtures, keep the date control and say “No fixtures for this day.” Link to the next available date when known. If the request fails, offer a retry and keep the rest of Home usable.
- **Give a first visitor something to discover even on an empty launch day.** Below the welcome Spotlight, use one compact “Inside Fans Contest” panel explaining Spaces, contests and the ways fans can follow along, then the full brand footer. This evergreen panel uses platform-owned copy and imagery and needs no scheduled content.

## What earns the space

- **A hosted moment leads.** The example is a derby watch party. The fan sees the pairing, the host Space and the invitation to predict together. The photo shows the people around the match. A music release or creative final can take the same lead position when it is the stronger community occasion.
- **The match centre has its own purpose.** Fans can change day and inspect a pairing, competition and kickoff. The demo uses kit-colour markers. The mobile event model also supports team and competition logos when supplied. An event opens its prediction action only when a visible, open hosted contest is known to contain it. The public daily highlights endpoint alone does not establish that relationship. The two-day selector illustrates a date-browsing interaction. Ship dates with available editions or verified fixture data.
- **Give each kind of participation a recognizable shape.** A listening party uses a photograph and opens its Code Swap. A creative Space opens a gallery preview for spectators. The Buddy Board uses friends’ initials and a ticket-shaped panel to lead into standings. Each host link opens the community independently of the contest.
- **Use activity to bring people back into a room.** An update such as a gallery opening has a destination. Use a real activity timestamp when available. Keep the feed below the experiences themselves. On phones, fixtures scroll horizontally, keeping culture and community within reach.

## Full-page demo

The [contest programme](index.html#contests) includes 12 illustrative contests spanning Prediction, Code Swap, Creative, Quiz, Moment, Vote, Word Chain, Word Reveal and Fans Feud. Visitors can filter by status or open a host Space to find its contests. The [published results](index.html#results) link to a final vote count, a quiz podium and a Moment image reveal. The finished Fans Feud contest also opens its published answer board. A supported format can show results after closing. A mobile-participation format can show its public material throughout.

The one-frame shortlist opens three sample photographs in a gallery with previous and next controls. The weekend schedule opens each hosted activity. Try the listening party Code Swap with the partner code shown in the dialog, or open the reward result to see who earned two seats and how the picks were scored. All examples run in the browser.

The full-width plum footer gives fans a place to join, log in, rediscover the gallery, or reach hosting, help and legal pages. App links use the main local preview on port 4173. [Footer on phone](phone-footer.png)

The [gallery artwork](shortlist.jpg) was created with the built-in image generator. Its prompt was:

> Photographic asset for a fan-curated Nigerian one-frame film festival gallery. Generate ONE wide landscape 3:2 canvas divided cleanly into THREE separate equal-width vertical photographs, side by side, edge to edge, no gutters, borders or typography. All three have important subjects vertically centered, usable as independent crops. LEFT panel: wide cinematic street photograph of a bright ochre yellow Lagos danfo minibus after rain, dusk, wet asphalt reflections, passenger leaning at open door. MIDDLE panel: close human portrait of a joyful young Nigerian woman saxophone player under magenta-purple stage lights in a small club, warm amber rim light, saxophone visible at mid-frame. RIGHT panel: two small figures carrying a fishing net on a quiet Lagos beach at sunrise, silhouette, pale peach sky, teal rolling surf, elegant wide negative space. Vary color palette and composition so each piece feels authored separately. Realistic beautiful 35mm film photography, naturally rich cinematic color, print-gallery quality, no readable text, numbers, signs, watermark, web interface or logos.

## Content and state rules

Use the public event edition for discovery and an eligible public contest for a participation action. Format kickoff in the fan’s time zone with an explicit zone label. At closure, use results or the Space as the destination. Keep optional fields conditional. When no football edition is available, let a public Space or another active contest lead. When a host has no artwork, use a branded text composition. Use actual names, counts and standings when available.

## Visual asset

The built-in image generator created [the watch-party photograph](matchday.jpg) with this prompt.

> Generate a single wide landscape photographic asset (3:2) for a premium contemporary football fan community. A candid moment just before kickoff in a buzzing open-air Lagos courtyard watch party at dusk. On the RIGHT half of the frame, close up a young black woman with natural braids wearing a vivid yellow football jersey, and her friend in a deep burgundy jersey slightly behind, leaning forward together, one laughing in anticipation as they watch the match off camera. Warm skin tones, amber rim light and beautiful plum shadows, colourful scarves and a soft out of focus crowd behind. The LEFT third has dark blurred foreground and atmosphere for a text overlay added later. Art-directed, natural 35mm documentary photography, unposed, joyful, specific human expressions, clear faces. Sharp photographic texture, crop safe for panoramic desktop and portrait mobile. No writing, watermarks, sports logos, text, numbers or graphic elements.
