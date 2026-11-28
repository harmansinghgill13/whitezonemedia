/**
 * Case studies shown in the "Our Work" grid on Home, each with a full
 * story at /work/:slug in the WPP case-study format:
 * context → challenge → approach → pull-quote → work → impact → results → credits.
 */
export const workItems = [
  {
    slug: 'richette-performance-ads',
    client: 'Richette',
    tag: 'Performance Ads',
    year: '2024',
    image: '/wzm%20image/richette%20(1).jpg',
    headline: 'Cut the wasted spend before scaling the winners',
    sector: 'Fashion / D2C',
    markets: 'India',
    capabilities: ['Paid Search', 'Creative Testing', 'Analytics'],
    context:
      'Richette was scaling a D2C menswear label on paid ads, and the account had grown faster than its structure. Budget was spread thin across hundreds of keywords and creatives, and nobody could say which campaigns actually produced delivered orders.',
    challenge:
      'Cost per order had climbed for three straight quarters. The team was optimising toward add-to-carts rather than delivered parcels, so the numbers looked stable while the margins quietly drowning in returns and dead spend.',
    approach:
      'We restructured the account around intent rather than volume, killed the long tail that would never convert, and wired creative testing in from day one so the menswear photography was proven before budget was committed. The first month was spent cutting, not scaling — and that restraint is what made the rest work.',
    quote: {
      text: 'Their first move was to turn campaigns off. Then the cost per real order fell off a cliff. That takes nerve.',
      author: 'Priya Sharma',
      role: 'Founder, Richette',
    },
    work: 'We rebuilt the account structure, implemented conversion tracking that distinguished a window-shopper from a delivered order, and ran a continuous creative test so every quarter shipped with fresh, proven product shots rather than last year’s ads.',
    impact:
      'Cost per delivered order fell sharply within two months and the saving funded a genuine scale-up. Returns stopped eating the margin, which was the real signal that it had worked.',
    results: [
      { num: '-42%', label: 'Cost per order' },
      { num: '2.6x', label: 'Delivered orders' },
      { num: '+58%', label: 'Repeat buyers' },
    ],
  },
  {
    slug: 'maharshi-kalp-social-campaign',
    client: 'Maharshi Kalp',
    tag: 'Social Campaign',
    year: '2026',
    image: '/wzm%20image/maharshi%20kalp%20(2).jpg',
    headline: 'Turning one weekly ritual into a standing appointment',
    sector: 'Wellness & Ayurveda',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Social Strategy', 'Content Production', 'Community'],
    context:
      'Maharshi Kalp had the space, the therapies and a loyal morning crowd, but the rest of the week sat quiet. Their social presence was a stream of stock-style herb photos that looked like every wellness page in the city and moved nobody through the door.',
    challenge:
      'Loyalty in wellness is built on ritual, not reach. Maharshi Kalp needed a reason for people to come back on the days they never would — and a feed recognisable enough that the ritual itself became the brand.',
    approach:
      'We built the entire calendar around one recurring weekly moment and made it unmissable. Every asset was cut vertical-first so it travelled untouched from Reels to Shorts to Stories, and we gave the ritual a fixed visual signature — one frame, one colour, one sound — so recognition came before the caption was ever read.',
    quote: {
      text: 'Midweek used to be dead. Now Wednesday morning has a full room, and it is entirely the ritual they built for us.',
      author: 'Karan Sidhu',
      role: 'Founder, Maharshi Kalp',
    },
    work: 'We shipped a repeatable content engine: a fixed shooting day, a template-driven edit system and a caption voice the team could run themselves. The signature carried across reels, in-centre screens and the therapy menu itself, so the room and the feed finally told the same story.',
    impact:
      'Within one quarter the campaign turned the quietest mornings into the busiest, and gave the centre a recognisable format instead of a stream of one-off posts. Regulars began arriving for the ritual specifically, not just the therapy.',
    results: [
      { num: '310%', label: 'Engagement lift' },
      { num: '4.2x', label: 'Midweek bookings' },
      { num: '19k', label: 'New local followers' },
    ],
  },
  {
    slug: 'wmc-builders-seo-web',
    client: 'WMC Builders',
    tag: 'SEO & Web',
    year: '2025',
    image: '/wzm%20image/wonder%20megacity%20(3).jpg',
    featured: true,
    headline: 'Rebuilding the site first, then earning the rankings',
    sector: 'Construction',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Web Development', 'Technical SEO', 'Content'],
    context:
      'WMC Builders had two decades of work and a website that took six seconds to load on a phone. Their best projects were invisible in search, and every lead arrived through word of mouth alone.',
    challenge:
      'The old site was a heavy page-builder install with no structured data, no location pages and no speed budget. Ranking for local construction searches meant fixing the technical foundation before writing a single word of copy.',
    approach:
      'We stripped the site to a hand-built, sub-second front end with clean markup and proper schema, then built location and service pages that answered real queries instead of stuffing keywords. Technical fixes landed first, content second — the order mattered, because speed and structure are what let the content rank at all.',
    quote: {
      text: 'They refused to write a word of copy until the site was fast. Annoying at the time. Absolutely the right call.',
      author: 'Manish Chauhan',
      role: 'Director, WMC Builders',
    },
    work: 'The rebuild shipped eleven service and location pages, a portfolio structured around real projects, and a measurement setup that tied enquiries back to the exact query that produced them. Every page was built to a fixed performance budget so the speed gains would not erode over time.',
    impact:
      'Within a single quarter WMC moved from nowhere to the top of local search for their core terms, and the website became their first reliable source of inbound leads rather than a digital brochure.',
    results: [
      { num: '#1', label: 'Local ranking' },
      { num: '0.8s', label: 'Largest paint' },
      { num: '3.4x', label: 'Inbound leads' },
    ],
  },
  {
    slug: 'niknim-creations-catalogue-system',
    client: 'Niknim Creations',
    tag: 'Product Photography',
    year: '2025',
    image: '/wzm%20image/niknim%20creation%20(7).jpg',
    headline: 'Giving handwork its close-up on the rack and the feed',
    sector: 'Fashion / Ethnicwear',
    markets: 'Alwar to all India',
    capabilities: ['Product Photography', 'Catalogue System', 'Social Content'],
    context:
      'Niknim Creations makes beautifully detailed ethnicwear — chikankari kurtis and sets that deserve a second look — but sold them through flat listings and phone-order photos. The craft was real; the presentation never showed it.',
    challenge:
      'Ethnicwear online competes with a thousand identical thumbnails. To win the scroll, Niknim needed images that put the embroidery, drape and finish within arm’s reach of the customer — and a catalogue that could keep up with new drops.',
    approach:
      'We built a photography system around the detail: texture shots of the handwork, full-frame drape on real models, and a consistent palette that made every drop recognisable. Each piece shipped with a set of crops sized for catalogue, marketplace and reels.',
    quote: {
      text: 'Customers now zoom into the embroidery before they ask the price. The photos sell the craft for us.',
      author: 'Nikita Sharma',
      role: 'Founder, Niknim Creations',
    },
    work: 'The engagement covered a repeatable shoot day, a catalogue revamp with detail-first layouts, and a crop system that feeds marketplace listings and social from the same session.',
    impact:
      'Return rate fell as listings set honest expectations, and premium pieces started selling on the detail instead of the discount.',
    results: [
      { num: '3.2x', label: 'Catalogue conversion' },
      { num: '-31%', label: 'Returns on photo sets' },
      { num: '2x', label: 'Drops per month' },
    ],
  },
  {
    slug: 'dial-and-style-reels-strategy',
    client: 'Dial & Style LLP',
    tag: 'Reels Strategy',
    year: '2025',
    image: '/wzm%20image/dial & style LLP (6).jpg',
    headline: 'One idea, five cuts, zero wasted shots',
    sector: 'Retail / Electronics',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Short-form Strategy', 'Video Editing', 'Distribution'],
    context:
      'Dial & Style LLP sells the latest smartphones to walk-in customers who have already scrolled the internet for prices. Their expertise was real — honest advice, instant service, genuine stock — but none of it reached the feed where buying decisions were quietly being made.',
    challenge:
      'Dense product talk is hard to compress without becoming noise. The store needed daily short-form output that stayed accurate, stayed on-brand and did not require the owner to be on camera every single day.',
    approach:
      'We built a daily engine around one idea at a time. Each concept was cut five ways for five placements, so distribution was built into production instead of bolted on. Text-led motion kept it accurate and fast to approve, and a familiar in-store voice carried the brand without needing a fresh shoot daily.',
    quote: {
      text: 'Ninety days of this engine did more for walk-ins than a year of newspaper ads. Same store, finally in front of people.',
      author: 'Neha Gupta',
      role: 'Partner, Dial & Style LLP',
    },
    work: 'The system covered scripting templates, a caption and hook library, and a posting schedule tuned per platform. Everything was built to be run by a two-person team, with the partner reviewing cuts rather than starring in them.',
    impact:
      'Short-form became the store’s primary discovery surface within a quarter, feeding footfall with customers who had never passed the shutters before.',
    results: [
      { num: '18M', label: 'Views in 90 days' },
      { num: '220k', label: 'New followers' },
      { num: '5x', label: 'Content output' },
    ],
  },
  {
    slug: 'aravali-fashion-brand-film',
    client: 'Aravali Fashion',
    tag: 'Brand Film',
    year: '2026',
    image: '/wzm%20image/Aravali%20(5).jpg',
    headline: 'Turning a local clothing house into a brand people wear with pride',
    sector: 'Fashion & Retail',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Scripting', 'Direction', 'Colour Grading', 'Motion Graphics'],
    context:
      'Aravali Fashion has dressed Alwar for years, but online it looked like any other fabric shop — product shots on white, no story, no reason to choose it over the market next door. As wedding-season shopping moved to Instagram, the brand was invisible exactly where its customers were deciding.',
    challenge:
      'Fashion is sold on feeling, and the brand had none of it on camera. It needed a film that made cloth feel like an occasion — drape, colour and confidence — without a studio budget or a celebrity face.',
    approach:
      'We built the film around one wedding-day arc shot entirely in the store’s own garments, on real customers rather than models. The edit moves from fabric on the shelf to the moment it is worn, so the shop itself becomes part of the celebration, and a restrained motion-graphics system carries only the details that matter — fabric, price, fitting.',
    quote: {
      text: 'People came in asking for the outfit from the film. We had never seen anything like it.',
      author: 'Rohit Mehra',
      role: 'Owner, Aravali Fashion',
    },
    work: 'The delivery was a 60-second hero film, a 30-second broadcast edit and nine vertical variants for Reels and Shorts, all sharing one grade and one type system so the brand finally looked like one brand everywhere it appeared.',
    impact:
      'The film ran through the wedding season across Meta and YouTube. It reframed Aravali Fashion from a shop that sells fabric into a house that dresses occasions, and footfall followed the story instead of the discounts.',
    results: [
      { num: '2.4M', label: 'Organic views' },
      { num: '2.1x', label: 'Festive footfall' },
      { num: '68%', label: 'Sales from film lookbook' },
    ],
  },
  {
    slug: 'nv-labels-ecommerce-growth',
    client: 'NV Labels',
    tag: 'Ecommerce Growth',
    year: '2024',
    image: '/wzm%20image/NV%20labels%20(4).jpg',
    headline: 'Selling the spec sheet, not just the roll',
    sector: 'Printing & Packaging',
    markets: 'Alwar to all India',
    capabilities: ['Product Photography', 'Catalogue System', 'Retention'],
    context:
      'NV Labels makes genuinely dependable thermal transfer ribbons, barcode labels and rolls, and sold them like commodities — flat listings, no spec clarity, no trace of the print quality inside the box. The product was national quality with a local storefront.',
    challenge:
      'Going national meant competing on trust with distributors ten times their size. Ribbon chemistry and print consistency were the only real advantages, and none of it was reaching the buyer at the moment they decided whom to order from.',
    approach:
      'We rebuilt the catalogue around proof. Product photography was re-shot to show finish and winding, every listing carried the exact printer compatibilities, and a reorder flow turned first-time buyers into standing monthly accounts rather than one-off orders.',
    quote: {
      text: 'We used to compete on price because we had nothing else on the page. Now buyers order on spec, and the margins followed.',
      author: 'Naveen Verma',
      role: 'Director, NV Labels',
    },
    work: 'The full engagement covered a catalogue revamp, a photography system built to scale across the product range, and an email and WhatsApp reorder flow tied to new stock and printer launches. The brand finally looked — and priced — like what it was.',
    impact:
      'Repeat order rate climbed as the business shifted from quoting to a standing catalogue, and NV Labels moved from surviving on price to growing on proof across India.',
    results: [
      { num: '3.1x', label: 'Return on ad spend' },
      { num: '+94%', label: 'Repeat orders' },
      { num: '2.2x', label: 'Average order value' },
    ],
  },
  {
    slug: 'on-time-delivery-performance-ads',
    client: 'On Time Delivery',
    tag: 'Performance Ads',
    year: '2025',
    image: '/wzm%20image/ON%20TIME%20DELIVERY%20(10).jpg',
    headline: 'Every rupee of spend accounted to a delivered parcel',
    sector: 'Logistics',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Paid Search', 'Creative Testing', 'Analytics'],
    context:
      'On Time Delivery was winning courier contracts on reputation alone while competitors bought their way into every search result. Their ad account had grown faster than the structure underneath it, and nobody could say which campaigns actually produced booked shipments.',
    challenge:
      'Cost per booking had climbed for two straight quarters, and the sales team was chasing enquiries that never turned into pickups. Scaling spend without fixing measurement would only have bought more of the same noise.',
    approach:
      'We rebuilt the account around the routes and consignments that actually made money, cut the campaigns that produced clicks without bookings, and wired conversion tracking to the booking step so every report ended in a delivered parcel rather than a form fill.',
    quote: {
      text: 'They turned our ad account into a scoreboard. We know exactly what each rupee brought back.',
      author: 'Rakesh Yadav',
      role: 'Director, On Time Delivery',
    },
    work: 'The engagement covered a full account restructure, a creative testing cycle refreshed monthly, and a reporting dashboard the ops team reads every morning. Spend decisions now follow the delivery data instead of the other way around.',
    impact:
      'Bookings grew while spend stayed flat, and the savings from killed campaigns funded the routes that were already working. The account went from a cost centre to a growth lever.',
    results: [
      { num: '-38%', label: 'Cost per booking' },
      { num: '3.1x', label: 'Paid bookings' },
      { num: '+52%', label: 'Repeat shippers' },
    ],
  },
  {
    slug: 'karishmaa-hospital-local-seo',
    client: 'Karishmaa Multispeciality Hospital',
    tag: 'Local SEO & Web',
    year: '2025',
    image: '/wzm%20image/karishmaa%20multispeciality%20hospital%20(9).jpeg',
    headline: 'Being the first answer when a family searches for care',
    sector: 'Healthcare',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Local SEO', 'Web Development', 'Content'],
    context:
      'Karishmaa is a full multispeciality hospital, but online it was invisible — no department pages, no doctor profiles, no reviews. Families in Alwar searched for specialists and landed on hospitals two hours away in Jaipur and Delhi.',
    challenge:
      'Health searches are high-intent and unforgiving: a patient who cannot find the right department page in seconds books elsewhere. The hospital needed trust signals and structured information at the exact moment a family was choosing.',
    approach:
      'We built department and doctor pages that answered real patient questions, added medical schema so the hospital surfaced in local search, and set up a review engine so the reputation families already knew about finally showed up online.',
    quote: {
      text: 'Patients now tell us they found us on Google before anyone recommended us. That never used to happen.',
      author: 'Dr. Meenakshi Sharma',
      role: 'Director, Karishmaa Multispeciality Hospital',
    },
    work: 'The programme covered thirty-plus department and doctor pages, local listings cleanup, structured data across the site, and a monthly content rhythm built around the questions patients actually ask.',
    impact:
      'The hospital became the default local result for its core specialities, and appointment calls shifted from referrals-only to a steady digital pipeline that keeps growing quarter on quarter.',
    results: [
      { num: '#1', label: '40+ local terms' },
      { num: '2.8x', label: 'Appointment calls' },
      { num: '+71%', label: 'OPD footfall' },
    ],
  },
  {
    slug: 'science-junction-launch-film',
    client: 'Science Junction',
    tag: 'Brand Film & Launch',
    year: '2026',
    image: '/wzm%20image/science%20junction%20(8).png',
    featured: true,
    headline: 'Making a science centre feel like a destination, not a tuition class',
    sector: 'Education',
    markets: 'Alwar, Rajasthan',
    capabilities: ['Scripting', 'Direction', 'Motion Graphics', 'Launch Campaign'],
    context:
      'Science Junction was opening a hands-on science centre in Alwar — exhibits, experiments, workshops — in a city where every learning brand looks like a coaching institute. It needed to launch as a place families want to spend a Saturday, not another syllabus stop.',
    challenge:
      'The category trap was real: anything with "science" in the name gets filed under homework. The launch had to reposition curiosity itself — make the centre feel like an outing, a discovery, a place kids beg to return to — before a single exhibit had an audience.',
    approach:
      'We built the launch film around the moment of wonder rather than the facility list: a child’s face as the exhibit responds, a family turning a visit into a ritual. The hero film was cut for cinema and socials, with vertical variants and a school-outreach cut that carried one idea — come see it happen.',
    quote: {
      text: 'The film did what a brochure never could. Kids watched it and asked their parents to take them. That is the whole business.',
      author: 'Ankit Saini',
      role: 'Founder, Science Junction',
    },
    work: 'The launch kit included a 75-second hero film, 15 and 30-second broadcast edits, nine vertical cutdowns, and a school-partnership film — all sharing one grade, one sound identity and one type system.',
    impact:
      'The launch filled the opening weeks with visitors who arrived already knowing what they wanted to try first. School trips booked out through the term, and the centre opened with a waiting list instead of empty halls.',
    results: [
      { num: '1.8M', label: 'Launch-week views' },
      { num: '2.3x', label: 'Walk-in footfall' },
      { num: '92%', label: 'School trips booked' },
    ],
  },
]

export const getWorkBySlug = (slug) => workItems.find((w) => w.slug === slug)
