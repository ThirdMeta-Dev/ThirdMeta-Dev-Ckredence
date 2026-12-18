# Ckredence Wealth homepage V2

Run `npm run dev` and open [the homepage](http://127.0.0.1:3001/). Local previews and vercel.app URLs offer layout switches for sections with alternatives. Switching layouts is temporary. Refreshing restores the defaults in `src/Home.jsx`, even in a tab that previously saved other choices. Pending copy, sample reviews and unconfirmed recognitions are local-only. Other hostnames use the same defaults without review controls.

The homepage opens with Hero L2, Key facts L2, We hear you L6, Testimonials L4, Ways to invest L1, Evidence L3, People L4, Since 1987 L3, Recognised by L4, Safety L2, NRI desk L2, Insights L1, FAQs L2, Next steps L1, Existing clients L2 and Footer L3.

The order follows the homepage in `CKW_Home_IA_V2.html`. L1 groups older components by purpose. L2 uses the updated IA. Only the selected version of each section mounts.

| Order | L2 | L1 |
| --- | --- | --- |
| Header | Utility strip and navigation | Floating navigation |
| 01 | Hero with Find your fit | Hero and highlights |
| 02 | Trust and registrations | PMS metrics |
| 03 | We hear you · Select a concern and see a next step | We hear you · All five first-call quotes |
| 03a | And what clients say, years later · Client review carousel | Shared across both layouts |
| 04 | Unavailable | Ways to invest · Sticky tabs and scrolling route cards |
| 05 | Evidence in the open · Performance feature with fees and strategies alongside | Evidence in the open · Three equal cards |
| 06 | Investment team | Full-width fund manager banner, CIO letter and leadership |
| 07 | Since 1987 with an illustrated introduction, vertical timeline and expandable recognitions | Original six-point timeline and recognition strip |
| 08 | Safety | New |
| 09 | NRI desk | New |
| 10 | CIO letter and articles | Blogs |
| 11 | Questions and extended FAQ list | General FAQs |
| 12 | Call, sharing and newsletter | Support |
| 13 | Client login and app | App and community |
| Footer | Offices, verification and investor documents | Previous footer |

## Client voices

L3 shows four concerns and their quotes. The advice topic remains in L1 and L2. Each row opens the same destination as L2. Only the active row shows its quote and action. Its icon ring fills over six seconds, then the next topic appears. Hover or focus a row to pause rotation and reveal its photograph. On touch screens, tap an inactive title to preview its action. Reduced motion disables rotation and switches images instantly.

L3 photographs from Unsplash include [financial paperwork](https://unsplash.com/photos/office-desk-with-smartphone-and-financial-charts-heiYgqp0Tsk), [chart analysis](https://unsplash.com/photos/trader-analyzing-stock-market-charts-on-multiple-screens-j_hho1mE47s), [investing abroad](https://unsplash.com/photos/an-airplane-flies-above-a-sprawling-city-skyline-NcBcvOTR0ss), [phone support](https://unsplash.com/photos/man-talking-on-phone-in-modern-office-with-team-rrE2NMMxJX0).

Local previews show the three sample quotes in Section 3 of the IA with their confirmation labels and draft consent note. The public carousel retains the existing Google reviews. Confirm written consent and compliance approval before publishing sample content.

## Ways to invest

Ways to invest uses L1 in local previews and hosted builds. Its four sticky tabs and scrolling cards use the Section 4 text in `src/waysToInvest.json`. The comparison table belongs to Find your fit (1.02). The IA launch fallbacks appear by default. Enable **Preview pending copy** locally to inspect the advisory minimum, SIP amount, compensation descriptions, PMS portfolio review and separate-services note together. The preview resets on reload.

Archived L2 photo sources on Unsplash include [portfolio review](https://unsplash.com/photos/man-reviewing-charts-at-a-modern-office-desk-FfKEDyKdYuQ), [advice](https://unsplash.com/photos/business-professionals-in-a-meeting-around-a-table-UDzHS34PTQ0), [mutual funds](https://unsplash.com/photos/stock-market-chart-displayed-on-laptop-screen-IrRbSND5EUc), [trading](https://unsplash.com/photos/a-computer-screen-displaying-a-stock-market-chart-n37BD6BFbRQ).

The portfolio review link opens the existing contact page. Until the dedicated Performance & Fees page is available, fee links use the PMS disclosure, service pages and contact options.

## Before publication

- Review the local route suggestions and supply country-specific eligibility rules. The NRI preview currently directs visitors to the desk for confirmation.
- Connect appointment availability, booking and newsletter services. The preview forms do not submit information. Use official contact and client login links for live enquiries.
- Provide dedicated destinations for the fee example, performance page, webinar listings, legal terms and accessibility statement. The preview uses disclosure documents, contact links and explanatory dialogs. Some menu entries lead to the relevant overview until specific pages exist.
- Confirm the current CIO letter and updates process. The linked letter is dated 28 February 2025. The article list uses the project feed with a dated fallback from December 2026.
- Confirm the award sources, registrations, warnings, complaints and payment language before release. Leave unconfirmed figures, sample quotes, rankings, WhatsApp and app ratings out of the launch view until approved. The original layouts still contain historical copy for comparison.
- The earlier components are still bundled. If their contents are confidential, exclude them from the public build before launch.

The section list and review logic are in `src/Home.jsx`. Navigation and disclosures are in `src/HomeNavigation.jsx`. Links and preview forms are in `src/homeLinks.jsx`. The initial FAQ text is shared with the no-JavaScript fallback through `src/questions.json`.

## People L4

Select L4 in [People](http://127.0.0.1:3001/#people). The dark banner stays centered through three profiles. Use the arrow keys with the banner focused, or the previous and next buttons for reduced motion and short screens.

Kartik Mehta retains the L1 illustrative portrait. Chirag Shah's role and experience come from [Ckredence Wealth](https://ckredencewealth.com/about-us). The IA leaves the Relationship Lead's name and photo pending. The third profile uses the firm's office locations and an illustrative portrait. Replace it with the approved portrait when available.

The built-in image generator created `public/media/relationship-lead-placeholder.png` with this prompt.

> Create one square, photorealistic, transparent-background chest-up placeholder portrait for an Indian wealth management team page. Fictional Indian woman in her late thirties, neatly styled dark hair, tailored navy blazer over an ivory blouse, warm natural smile and direct eye contact. Soft studio light and natural skin texture. Center her with full head and both shoulders visible, minimal headroom and torso extending to the bottom edge. No text, props, border or backdrop.
