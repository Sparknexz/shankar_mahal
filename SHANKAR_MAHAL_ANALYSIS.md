# Shankar Mahal — Website Audit & Premium Redesign Strategy

**Prepared by:** Sparknexz ([sparknexz.in](https://www.sparknexz.in/))  
**Prepared for:** Internal Strategy & Client Pitch Preparation (Shankar Mahal, Erode)  
**Target Website:** [shankarmahal.com](https://www.shankarmahal.com/)  
**Date:** December 10, 2026  
**Phase:** Analysis & Planning Only *(No code written, no dependencies installed, no existing site modified)*

---

## 1. Executive Summary

Shankar Mahal (`#101, Sangu Nagar Corner, Perundurai Road, Erode 638 009`) is an established marriage hall and event complex built in **1990** by **S. Periasamy**, offering an 850-seat Main Marriage Hall, a 200-seat Small A/C Hall, **Shankar Bhavan** (150-capacity function & daily afternoon catering space), guest rooms, a 200-member dormitory, and an on-premise Vinayagar temple.

Despite its strong physical infrastructure and 35+ year local reputation in Erode, its digital presence at [shankarmahal.com](https://www.shankarmahal.com/) is built on an **unmodified 2015-era Bootstrap 3 "Freelancer" portfolio template** (`Copyright © Shankar Mahal 2015`). It uses a generic developer-portfolio teal/navy palette (`#18bc9c` / `#2c3e50`), has **zero `<h1>` tags**, **no `robots.txt` or `sitemap.xml`** (both HTTP 404), **4 broken gallery modal images** (HTTP 404/403), **5 dead `#` social links**, mixed-content script errors, and a dual-form setup that submits to legacy PHP scripts with no availability visibility, no WhatsApp integration, and no venue-by-venue storytelling.

**The Opportunity for Sparknexz:**  
As an Erode-based digital technology studio, Sparknexz can present a **custom, multi-page, hospitality-grade interactive demo** (built in 4–6 hours for P0 sales demo scope) that transforms Shankar Mahal from a dated single-page template into a **high-trust wedding & event flagship** — complete with venue-specific pages, an interactive simulated availability calendar, direct WhatsApp enquiry routing, and a simulated Venue Management Admin Dashboard.

---

## 2. Existing Website Deep Audit

### 2.1 Inspection Scope & Evidence
- **Inspected URL:** `https://www.shankarmahal.com/` (HTTP 200)
- **Viewports Tested:** Desktop (`1440×900`) and Mobile (`390×844`)
- **Screenshots Captured:** Organized in [`analysis/screenshots/`](file:///f:/shankar_mahal/analysis/screenshots/):
  - Desktop: [desktop-full-page.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-full-page.png), [desktop-about.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-about.png), [desktop-availability.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-availability.png), [desktop-facilities-top.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-facilities-top.png), [desktop-facilities-bottom.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-facilities-bottom.png), [desktop-gallery.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-gallery.png), [desktop-gallery-modal-1.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-gallery-modal-1.png), [desktop-location.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-location.png), [desktop-contact.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-contact.png), [desktop-footer.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-footer.png)
  - Mobile (`390×844`): [mobile-hero.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-hero.png), [mobile-about.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-about.png), [mobile-availability.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-availability.png), [mobile-facilities.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-facilities.png), [mobile-gallery.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-gallery.png), [mobile-location.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-location.png), [mobile-contact.png](file:///f:/shankar_mahal/analysis/screenshots/mobile-contact.png)

### 2.2 Architecture, Navigation & Pages
- **Single-page architecture only:** No dedicated subpages exist for individual halls, facilities, or booking. All navigation links are hash anchors on `/`:
  - `Shankar Mahal` → `#page-top`
  - `About Us` → `#about`
  - `Availability` → `#availability`
  - `Facilities` → `#facilities`
  - `Gallery` → `#gallery`
  - `Location` → `#location`
  - `Contact Us` → `#contact`
- **No breadcrumb, no venue-comparison flow, and no dedicated CTA in the header/hero.**

### 2.3 Existing Tech Stack (HTML, CSS & JavaScript)
- **Framework:** Start Bootstrap — *Freelancer Bootstrap Theme* (`Bootstrap v3.3.4`, Bootswatch Flatly base)
- **Icons:** `Font Awesome 4.2.0` (`fontawesome-webfont.woff?v=4.2.0`)
- **JavaScript Libraries:**
  - `jQuery 1.11.3` (Google CDN)
  - `jQuery UI 1.12.1` (for `#datepicker1`, `#datepicker2`)
  - `jQuery Timepicker 1.3.5` (for `#timepicker1`, `#timepicker2`)
  - `BxSlider v4.1.2` (`jquery.bxslider.min.js`, `jquery.bxslider.css`)
  - `classie.js` & `cbpAnimatedHeader.js` (navbar shrink on scroll)
  - `jqBootstrapValidation v1.3.6` (`jqBootstrapValidation.js` & duplicated `jqBootstrapValidation1.js`)
  - `mahal_contact_me.js` & `mahal_contact_me1.js` (AJAX POST to `././mail/mahal_contact_me.php` and `././mail/mahal_contact_me1.php`)
  - `freelancer.js` (scrollspy, smooth scroll with `'easeInOutExpo'`)

### 2.4 Typography & Colour Palette
- **Colours (from `css/freelancer.css` & `css/bootstrap.min.css`):**
  - Primary Accent / Header Background: `#18bc9c` (bright flat teal/turquoise — standard Freelancer theme default)
  - Dark Navy (Navbar, Buttons, Headings): `#2c3e50`
  - Footer Bottom Bar: `#233140`
  - Button Hover: `#1a242f`
  - White / Light Gray Borders: `#ffffff`, `#eeeeee`
- **Typography:**
  - Body: `Lato, "Helvetica Neue", Helvetica, Arial, sans-serif` (`p` set to `20px`)
  - Headings: `Montserrat, "Helvetica Neue", Helvetica, Arial, sans-serif` (`font-weight: 700`, `text-transform: uppercase`)
- **Assessment:** The flat `#18bc9c` turquoise and `#2c3e50` navy palette looks like a 2015 tech/freelancer portfolio rather than a South Indian wedding & heritage mandapam.

### 2.5 Hero Section & Visual Hierarchy
- The hero (`<header>`) displays a small `320×359` image (`img/profile2.jpg`) and a single word `Welcome` on a solid `#18bc9c` background.
- There is **no value proposition**, **no hall capacity summary**, **no primary CTA button** ("Check Availability" or "Schedule a Visit"), and **no showcase of the main wedding stage or exterior**.

### 2.6 Responsiveness (Desktop `1440×900` vs Mobile `390×844`)
- **Measured at `390×844`:** `body` width is `375.2px` (no horizontal overflow), `.navbar-toggle` button is present (`43.6×33.6px`), and the mobile nav expands cleanly with 6 links (`41px` height each).
- **Mobile Pain Points:**
  - Total mobile page height is **9,134.8px** (`#gallery` alone is `3,366.6px` tall, stacking 14 thumbnails vertically without filtering or carousel pagination).
  - Form inputs (`#booking_per_name`, `#booking_phone`, etc.) are full-width (`345.2px`), but labels contain raw `&nbsp;` spacing hacks (`Booking Person Name / பெயர் : &nbsp;&nbsp;&nbsp;...`) which create awkward wrapping on narrow screens.

### 2.7 Forms & Booking Experience
- **Marriage Booking Form (`#contactForm1`):**
  - Fields: `booking_per_name` (Name / பெயர்), `booking_phone` (Phone / தொலைபேசி), `from_date` (`#datepicker1`), `from_time` (`#timepicker1`), `to_date` (`#datepicker2`), `to_time` (`#timepicker2`), `booking_email`, `booking_message`.
  - **Missing critical fields:** No venue selector (Main Hall vs Small A/C Hall vs Shankar Bhavan), no event type selector, no guest count, and **no actual availability calendar** (despite the section being titled **"Availability"**).
- **Contact Us Enquiry Form (`#contactForm`):**
  - Fields: `name`, `email`, `phone`, `message`.
- **Technical Bug in Both Forms (`mahal_contact_me.js` & `mahal_contact_me1.js`):**
  - Both scripts bind `$("input,textarea").jqBootstrapValidation(...)` **globally** without scoping to `#contactForm` or `#contactForm1`.
  - Both scripts try to disable `$("#btnSubmit")`, an ID that does not exist on the submit buttons.

### 2.8 Gallery Functionality
- Displays 14 visible thumbnails linking to `#galleryModal1` through `#galleryModal14` (note `#galleryModal9` appears before `#galleryModal8` in DOM order).
- Clicking opens a Bootstrap modal (`#galleryModal1` verified visible in [desktop-gallery-modal-1.png](file:///f:/shankar_mahal/analysis/screenshots/desktop-gallery-modal-1.png)).
- **Broken/Missing Modal Images:** Network inspection shows 4 additional modal image requests (`15e.jpg`, `16f.jpg`, `17f.jpg`, `18f.jpg`) returning **HTTP 404** (and **HTTP 403 Forbidden** when accessed directly).

### 2.9 Broken Links, Console Errors & Network Failures (Verified)
1. **Mixed-Content Block:** `http://cdnjs.cloudflare.com/ajax/libs/jquery-easing/1.3/jquery.easing.min.js` → `net::ERR_FAILED (mixed-content)`. Because `freelancer.js` calls `'easeInOutExpo'`, smooth scrolling throws/degrades.
2. **Google Maps JS Errors:** Console logs `Uncaught ReferenceError: google is not defined` and `InvalidValueError: initMap is not defined` (caused by a legacy `<script src="https://maps.googleapis.com/maps/api/js?key=...&callback=initMap">` tag alongside a separate working Google Maps `<iframe>` embed).
3. **4 Broken Image Requests (HTTP 404):** `img/portfolio/15e.jpg`, `16f.jpg`, `17f.jpg`, `18f.jpg`.
4. **5 Dead Social Links:** All 5 links under Footer `"Follow us"` point to `https://www.shankarmahal.com/#`.
5. **Outdated Copyright & Typos:** Footer states `Copyright © Shankar Mahal 2015`; Facilities text contains typos (`"Attached batch room and heater"`, `"Accomodate"`, `"maintainaining"`).

### 2.10 SEO, Headings & Local SEO Audit
- **Title Tag:** `.: Shankar Mahal :.` — completely unoptimized for search intent (missing `"Marriage Hall"`, `"Kalyana Mandapam"`, `"Erode"`).
- **Meta Description:** Present, but uses generic template copy without capacity numbers, hall names, or landmark keywords (`Perundurai Road`).
- **Heading Hierarchy:** **Zero `<h1>` elements (`h1Count: 0`)**. All major sections use `<h2>` (`About Us`, `Availability`, `Facilities`, `Gallery`, `Location`, `Contact Us`).
- **Crawlability Files:** `https://www.shankarmahal.com/robots.txt` → **HTTP 404**; `https://www.shankarmahal.com/sitemap.xml` → **HTTP 404**.
- **Open Graph / Schema:** **No `og:*` tags, no `twitter:*` tags, no `canonical` link, and no `EventVenue` / `LocalBusiness` JSON-LD schema.**
- **Local SEO Opportunity:** High-intent local queries like *"Kalyana Mandapam in Erode"*, *"AC marriage hall Perundurai Road Erode"*, *"850 seat wedding hall Erode"*, and *"mini hall in Erode for engagement"* are completely untapped.

---

## 3. Verified Business Information

All facts below are extracted verbatim from [shankarmahal.com](https://www.shankarmahal.com/). Unconfirmed items are separated explicitly.

### 3.1 Verified Information Table

| Category | Verified Details from `shankarmahal.com` |
|---|---|
| **Business Name** | Shankar Mahal |
| **Establishment Year** | 1990 |
| **Founder & Leadership** | Built by **S. Periasamy** during 1990; maintained/supported since beginning by **Shankar** (Son of Periasamy.S) |
| **Venue Types** | 1. Main Marriage Hall<br>2. Small A/C Hall<br>3. Shankar Bhavan<br>4. Dormitory Hall |
| **Main Marriage Hall Capacity** | **850 chairs**; Bride/Groom room (A/C) |
| **Main Dining Hall Capacity** | **300 seating capacity**; cooking facilities for **2,000 no.s** |
| **Small A/C Hall** | **200 seats**; **2 separate A/C rooms**; dedicated dining hall capacity of **120 people** at one time |
| **Shankar Bhavan** | Daily afternoon food available and orders taken for marriages; small functions with **150 people capacity** |
| **Guest Rooms & Accommodation** | **3 A/C rooms** (attached bathroom and heater); **4 Ordinary rooms** (common bathroom/toilet); **Dormitory Hall** (accommodates **200 members**) |
| **Peak Crowd Capacity** | Can accommodate **2,000 people during peak hour** |
| **Parking & Power** | **Car Parking inside premises**; **Generator available** |
| **Religious / Cultural Amenity** | **Vinayagar temple** on premises |
| **Supported Event Types** | Marriage, Reception, Betrothal, Puberty function, Meetings, and small functions |
| **Address** | `#101, Sangu Nagar Corner, Perundurai Road, Erode 638 009, Tamil Nadu (INDIA).` |
| **Contact Numbers** | Office: `+91 424 2273279` \| Mobile: `+91 98431 98889` |
| **Email Address** | `MahalShankar@gmail.com` |
| **Google Maps Location** | Embedded Google Map (`Shankar Mahal`, `11.3308196, 77.6823268`); short link `goo.gl/maps/8PEZrcz7S6L2`; downloadable QR code (`img/shankarmahal_map_qr.jpg`) |
| **Nearby Transportation** | • **Bus Stop:** Palayapalayam bus stop (5 mins walk, 100 m; Bus No. 9, 12, 12A, 12B, 31)<br>• **Railway:** Erode City Junction — **4.1 km**<br>• **Bus Stand:** Erode Bus Stand — **3.0 km**<br>• **Airports:** Salem Airport — **71 km**; Coimbatore Intl. Airport — **89 km** |
| **Official Social Media** | **None verified** (all 5 footer social links point to `#`) |

### 3.2 Missing / Unconfirmed Information (Do Not Fabricate)
- **Pricing / Tariff:** Day/session/half-day rates, A/C vs non-A/C charges, electricity/cleaning fees, and advance deposit percentages.
- **Exact Hall Dimensions:** Square footage of Main Hall, Dining Hall, Small A/C Hall, Stage dimensions, and exact car/two-wheeler parking slot counts.
- **Catering & Decor Policies:** Whether external caterers/decorators are mandatory or restricted, and Shankar Bhavan's exact menu/packages.
- **Air Conditioning Status of Main Hall:** Main hall lists `"Bride/Groom room (A/C)"` while Small Hall explicitly says `"Small A/C Hall"` — Main Hall A/C status must be confirmed with the owner.
- **Official WhatsApp Number, Instagram, Facebook, YouTube handles, GST/Registration details, and authentic customer testimonials.**

---

## 4. Existing Asset Inventory

All 16 accessible assets + 4 broken asset references were inspected on `shankarmahal.com`.

| Asset Name | Original URL | Format | Resolution | Visual Quality | Recommended Usage | Replace? | Permission Status |
|---|---|---|---|---|---|---|---|
| `profile2.jpg` (Hero/Brand) | `.../img/profile2.jpg` | JPG | `320×359` | Low-res, dated cutout/portrait | Do not use in hero; reference only | **Yes** | Publicly viewable; requires owner approval for reuse |
| `1a.jpg` (Exterior Banner) | `.../img/portfolio/1a.jpg` | JPG | `700×465` | Moderate; clear Tamil/English facade | Temporary reference only; too small for full-bleed hero | **Yes** (shoot HD) | Owner permission required |
| `2a.jpg` | `.../img/portfolio/2a.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only (if approved) | **Yes** | Owner permission required |
| `3a.jpg` | `.../img/portfolio/3a.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `4b.jpg` | `.../img/portfolio/4b.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `5b.jpg` | `.../img/portfolio/5b.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `6b.jpg` | `.../img/portfolio/6b.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `7c.jpg` | `.../img/portfolio/7c.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `9c.jpg` | `.../img/portfolio/9c.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `7c_1.jpg` | `.../img/portfolio/7c_1.jpg` | JPG | `700×465` | Low-to-moderate web res | Gallery thumbnail only | **Yes** | Owner permission required |
| `bike.jpg` (Parking) | `.../img/portfolio/bike.jpg` | JPG | `1152×576` | Acceptable 2:1 aspect | Facilities / Parking section (pending permission) | Recommended | Owner permission required |
| `stage1.jpg` (Wedding Stage) | `.../img/portfolio/stage1.jpg` | JPG | `1152×576` | Acceptable 2:1 aspect | Main Hall / Stage showcase (demo reference) | Recommended | Owner permission required |
| `car1.jpg` (Car Parking) | `.../img/portfolio/car1.jpg` | JPG | `1152×576` | Acceptable 2:1 aspect | Parking & arrival showcase | Recommended | Owner permission required |
| `stage2.jpg` (Stage Alt) | `.../img/portfolio/stage2.jpg` | JPG | `1152×576` | Acceptable 2:1 aspect | Venue gallery / Stage showcase | Recommended | Owner permission required |
| `car2.jpg` (Premises) | `.../img/portfolio/car2.jpg` | JPG | `1152×576` | Acceptable 2:1 aspect | Parking & exterior showcase | Recommended | Owner permission required |
| `shankarmahal_map_qr.jpg` | `.../img/shankarmahal_map_qr.jpg` | JPG | `1280×1280` | Crisp high-res QR code | Location / Print-ready invitation card download | Optional (can regenerate SVG) | Owner permission required |
| `15e.jpg`, `16f.jpg`, `17f.jpg`, `18f.jpg` | `.../img/portfolio/15e.jpg`..`18f.jpg` | JPG | N/A | **Broken (404 / 403)** | Remove dead references | **Yes** | Unavailable |
| Logo / Videos / Custom Icons | None found on site | — | — | Missing | Create bespoke wordmark/crest & shoot 4K venue reel | **New creation** | N/A |

> **Demo Asset Rule:** For the Sparknexz sales demo, **never** pass off unrelated stock wedding venues as Shankar Mahal. Use clearly labelled conceptual placeholders (e.g., *"Conceptual Venue Visual — Replace with Shankar Mahal Official Shoot"*) alongside or instead of any unapproved assets.

---

## 5. Competitor & Design Research

Five reference websites were researched across the three requested categories:

| # | Venue & Category | Reference URL | Key Design & UX Observations | Suitable Ideas for Shankar Mahal |
|---|---|---|---|---|
| 1 | **Rambagh Palace, Jaipur** *(Premium Indian Wedding Venue)* | [tajhotels.com](https://www.tajhotels.com/) | Warm ivory/stone surfaces, refined serif display typography paired with clean sans-serif body, full-bleed heritage photography, structured "Timeless Weddings" storytelling, and dedicated event proposal triggers. | Heritage storytelling ("Since 1990"), warm celebratory neutrals, structured ceremony-by-ceremony space breakdown. |
| 2 | **The Oberoi Udaivilas** *(Premium Indian Wedding Venue)* | [oberoihotels.com](https://www.oberoihotels.com/) | Editorial whitespace, restrained gold/warm-taupe accents, slow cinematic transitions, clear room/courtyard capacity specs, and high-trust hospitality tone. | Restraint and clarity: letting venue photography breathe without cluttered Bootstrap boxes or loud colors. |
| 3 | **Chennai Convention Centre (CCC)** *(South Indian Convention Centre)* | [chennaiconventioncentre.com](https://www.chennaiconventioncentre.com/) | Clear separation of spaces (Madras Hall 500 seats vs 7,000 sq ft Lawn vs smaller function areas), combined floating capacity clarity (1,000+), and direct phone/enquiry coordination. | Explicit separation of **Main Hall (850)**, **Small A/C Hall (200)**, **Shankar Bhavan (150)**, and **Peak Capacity (2,000)** with clear use cases. |
| 4 | **MLR Convention Centre, Bengaluru** *(South Indian Convention Centre)* | [mlr.in](https://mlr.in/) | Structured space-by-space specification cards (seating, dining/banquet, green rooms, AV/power backup, guest suites) tailored for both weddings and corporate/cultural events. | Dedicated **Venue Detail Pages** with capacity matrix, room counts, dining capacity, and corporate/cultural positioning alongside weddings. |
| 5 | **Villa d'Este, Lake Como** *(International Luxury Estate)* | [villadeste.com](https://www.villadeste.com/) | Minimalist editorial grid, serif + sans pairing, full-screen video/photo hero, sliding inquiry drawers ("Plan an Event") instead of clunky inline forms, and strong trust/authenticity cues. | Slide-over/guided **"Check Availability & Plan Event"** drawer, cinematic hero pacing, and verified-channel trust badges. |

---

## 6. Three Visual Design Concepts

### Concept A — Royal Traditional Luxury *(Recommended)*
- **Aesthetic:** Warm Ivory & Antique Gold with Deep Maroon/Kumkum accents, subtle South Indian temple-arch/kolam hairline motifs, and classical serif headings.
- **Colour Palette:**
  - Primary Canvas: `#FAF6F0` (Warm Ivory)
  - Secondary Surface: `#F2EAE0` (Sandstone Cream)
  - Primary Brand Accent: `#6B1D2F` (Deep Royal Maroon)
  - Secondary Heritage Accent: `#B8862D` (Antique Temple Gold)
  - Primary Ink: `#1E1A18` (Warm Charcoal) | Muted Ink: `#5C534E`
- **Typography:** Display: `Cormorant Garamond` or `Playfair Display` | Body/UI: `Plus Jakarta Sans` or `DM Sans`
- **Hero Composition:** Full-bleed warm-graded venue/stage visual with subtle dark-maroon gradient scrim, centered or editorial left-aligned `<h1>` (*"Celebrating Sacred Beginnings in the Heart of Erode Since 1990"*), capacity strip (`850 Main Hall • 200 Mini A/C Hall • 300 Dining • Since 1990`), and dual CTAs (`Check Availability` + `Explore Venues`).
- **Navigation:** Sticky translucent ivory bar (`backdrop-blur`), centered or left wordmark + subtle gold crest, 6 clean links + primary Maroon pill CTA (`Book / Enquire`).
- **Backgrounds & Buttons:** Subtle woven-silk/paper grain on ivory; primary solid `#6B1D2F` with `#FAF6F0` text and gold-border hover; secondary outline `#B8862D`.
- **Cards & Images:** Crisp `2px`–`8px` radius, thin `#B8862D/25` hairline borders, slow `1.04x` image scale on hover.
- **Animation & Mobile:** Graceful fade-up text reveals, sticky venue storytelling, bottom sticky mobile bar (`Call` | `WhatsApp` | `Check Dates`).
- **Pros:** Resonates deeply with Erode families booking traditional Tamil weddings while feeling unmistakably premium. **Cons:** Must be kept clean and airy so it never feels heavy or dated.

### Concept B — Modern Luxury Editorial
- **Colour Palette:** `#FBFBFB` (Alabaster), `#EFECE6` (Warm Linen), `#1C2526` (Deep Slate), `#C59B5F` (Champagne Gold), `#2B2B2B` (Ink).
- **Typography:** `Fraunces` or `Instrument Serif` + `Inter`.
- **Hero & Layout:** Asymmetric 60/40 editorial split with oversized typography and minimal floating caption.
- **Navigation & Buttons:** Minimal single-row nav with sharp `0px–2px` rectangular buttons.
- **Pros:** Ultra-modern, appeals strongly to urban couples and corporate events. **Cons:** May feel slightly cold or "magazine-like" to traditional elders who make key mandapam booking decisions in Erode.

### Concept C — Cinematic Heritage
- **Colour Palette:** `#1B1412` (Espresso Heritage) for hero/story bands alternating with `#F7F1E8` (Parchment), `#9E2A2B` (Sindoor Red), `#D4AF37` (Burnished Gold).
- **Typography:** `Cinzel` / `Bodoni Moda` + `Manrope`.
- **Hero & Layout:** Full-viewport looping 4K video reel with chaptered scroll transitions and parallax image masks.
- **Pros:** High emotional impact and wow-factor in a live boardroom pitch. **Cons:** Heavy reliance on 4K video assets (which Shankar Mahal currently lacks) and higher mobile bandwidth/battery cost.

### Strongest Recommendation: **Concept A — Royal Traditional Luxury** *(with Concept B's clean editorial whitespace)*
In Erode, wedding hall decisions are made jointly by parents/elders (who value tradition, auspicious warmth, Vinayagar temple presence, and trust since 1990) and younger couples (who expect modern mobile UX, clear photos, and instant WhatsApp/calendar clarity). **Concept A** bridges both audiences authentically without dark-mode clichés or fake video dependencies.

---

## 7. Recommended Design System (Concept A)

| Token | Value | Usage |
|---|---|---|
| `--bg-canvas` | `#FAF6F0` | Page background |
| `--bg-surface` | `#F2EAE0` | Alternating sections, cards |
| `--bg-elevated` | `#FFFFFF` | Modals, booking card, admin panels |
| `--brand-primary` | `#6B1D2F` | Primary CTAs, active states, accents (WCAG AAA on `#FAF6F0`) |
| `--brand-gold` | `#B8862D` | Dividers, badges, subtle borders, icon accents |
| `--text-primary` | `#1E1A18` | Headings & primary body |
| `--text-secondary` | `#5C534E` | Captions, metadata, helper text |
| `--status-available` | `#1F6E43` | Available date/slot indicator |
| `--status-booked` | `#A63A3A` | Booked / blocked date indicator |
| **Display Font** | `Cormorant Garamond` (600, 700) | `h1` (`clamp(2.5rem, 5vw, 4.25rem)`), `h2` (`clamp(1.85rem, 3.2vw, 2.75rem)`) |
| **Body / UI Font** | `Plus Jakarta Sans` (400, 500, 600) | Body `16px–18px`, buttons, forms, admin tables |
| **Border Radius** | `4px` (buttons), `8px` (cards), `12px` (modals) | Consistent architectural geometry |

---

## 8. Complete Website Sitemap & Demo Prioritization

| Route | Page | Priority | Phase |
|---|---|---|---|
| `/` | **Home** | **P0** | Initial Sales Demo (4–6 hrs) |
| `/venues` | **Our Venues** (Comparison & Overview) | **P0** | Initial Sales Demo (4–6 hrs) |
| `/venues/main-marriage-hall` | **Main Marriage Hall** (850 seats) | **P0** | Initial Sales Demo (4–6 hrs) |
| `/venues/small-ac-hall` | **Small A/C Hall** (200 seats) | **P1** | Sales Demo if time permits / Phase 2 |
| `/venues/shankar-bhavan` | **Shankar Bhavan** (150 seats + dining) | **P1** | Sales Demo if time permits / Phase 2 |
| `/facilities` | **Facilities** (Rooms, Dining, Parking, Temple, Transport) | **P0** | Initial Sales Demo (4–6 hrs) |
| `/gallery` | **Gallery** (Filterable Lightbox) | **P0** | Initial Sales Demo (4–6 hrs) |
| `/booking` | **Availability & Booking Enquiry** | **P0** | Initial Sales Demo (4–6 hrs) |
| `/about` | **About Us** (1990 Legacy & Leadership) | **P1** | Post-Approval / Phase 2 |
| `/contact` | **Contact Us** (Map, QR, Direct Call/WhatsApp) | **P1** | Post-Approval / Phase 2 (basic contact in footer for P0) |
| `/admin-demo` | **Admin Dashboard Demo** (Simulated) | **P0** | Initial Sales Demo (high-value Sparknexz differentiator) |

---

## 9. Page-by-Page Section Planning

1. **Home (`/`):**
   - *Purpose:* First-impression luxury positioning, quick venue discovery, immediate booking/WhatsApp funnel.
   - *Sections:* Hero (Legacy + Capacity Strip + Dual CTA) → Trust Metrics Bar (Since 1990, 850 Main Hall, 2,000 Peak, 300 Dining) → Featured Venues Split (Main Hall, Small A/C Hall, Shankar Bhavan) → Key Facilities & On-Premise Temple Highlight → Curated Gallery Strip → Availability Teaser & WhatsApp CTA → Location & Footer.
   - *Primary CTA:* `Check Availability` → `/booking`. *Mobile:* Sticky bottom bar (`Call` / `WhatsApp` / `Check Dates`).
2. **About Us (`/about`):**
   - *Sections:* 1990 Founding Story (S. Periasamy) → Leadership & Upkeep (Shankar S.) → Milestones & Community Trust → CTA to Book a Venue Tour.
3. **Our Venues (`/venues`):**
   - *Sections:* Interactive Venue Comparison Matrix (Seating, Dining, Rooms, Best For) → 3 Rich Venue Cards linking to individual pages → Peak Hour & Combined Campus Capacity Note.
4. **Main Marriage Hall (`/venues/main-marriage-hall`):**
   - *Sections:* Hero → Specs Grid (`850` chairs, `300` dining, `2,000` cooking, A/C Bride/Groom room) → Supported Events (Marriage, Reception, Betrothal, Puberty Function) → Stage & Dining Visuals → Direct `Enquire for Main Hall` CTA.
5. **Small A/C Hall (`/venues/small-ac-hall`):**
   - *Sections:* Hero → Specs (`200` seats, `2` separate A/C rooms, `120` dining capacity) → Ideal Events (Betrothal, Puberty Function, Meetings) → CTA.
6. **Shankar Bhavan (`/venues/shankar-bhavan`):**
   - *Sections:* Hero → Specs (`150` capacity, daily afternoon food, marriage food orders) → Catering & Small Function Enquiry CTA.
7. **Facilities (`/facilities`):**
   - *Sections:* Accommodation (`3` A/C rooms with attached bath & heater, `4` ordinary rooms, `200`-member Dormitory) → Dining & Kitchen → Amenities (Generator, Vinayagar Temple, Inside Car Parking) → Connectivity & Distances (Bus stop 100m, Bus Stand 3.0 km, Railway 4.1 km, Salem 71 km, Coimbatore 89 km).
8. **Gallery (`/gallery`):**
   - *Sections:* Category Filter Pills (`All`, `Marriage Hall`, `Stage`, `Small A/C Hall`, `Dining`, `Parking & Exterior`) → Responsive Masonry/Grid → Smooth Lightbox Modal with keyboard & swipe support. *(Uses clearly labelled conceptual placeholders where authentic HD photos are pending.)*
9. **Availability & Booking Enquiry (`/booking`):**
   - *Sections:* Simulated Interactive Availability Calendar (clearly badged **"Simulated Demo Calendar — Sample Data Only"**) → Multi-step Smart Enquiry Form → Instant WhatsApp Pre-filled Summary + Venue Visit Scheduler.
10. **Contact Us (`/contact`):**
    - *Sections:* Direct Phone/Mobile/Email Cards → Interactive Google Map + Downloadable QR Code → Erode Landmark Directions → Quick Enquiry Form.
11. **Admin Dashboard Demo (`/admin-demo`):**
    - *Sections:* Simulated Banner → KPI Cards → Monthly Booking Calendar → Upcoming Events → Enquiries Queue → Payment/Balance Ledger → Analytics & Settings (Section 12).

---

## 10. Advanced Animation Strategy

### 10.1 Library Evaluation
- **Framer Motion (`motion/react`) + Lenis (Desktop only):** **Recommended Core.** Framer Motion handles component mount/unmount, page/tab transitions, modal/lightbox physics, and `whileInView` reveals cleanly in Next.js App Router with built-in `useReducedMotion()`.
- **GSAP + ScrollTrigger:** Use **only** if a complex pinned horizontal venue showcase is needed on desktop; otherwise avoid bundling both GSAP and Framer Motion for basic reveals to prevent duplicate runtime weight.
- **Lenis:** Smooth wheel scrolling on desktop (`pointer: fine`); **disabled on touch/mobile** to preserve native OS momentum scrolling and avoid scroll hijacking.

### 10.2 Planned Motion Catalogue

| Effect | Location | Purpose | Implementation | Mobile Fallback |
|---|---|---|---|---|
| **Hero Editorial Reveal** | `/` Hero | Premium first impression | Framer Motion staggered `opacity` + `y: 16 -> 0` (0.6s) | Instant/fast 0.25s fade |
| **Scroll Image Reveal** | Venue & About photos | Tactile editorial pacing | `clip-path` inset / subtle scale `1.04 -> 1` on `whileInView` | Simple opacity fade |
| **Animated Counters** | Trust Metrics Bar | Highlight `1990`, `850`, `2,000` | Lightweight IntersectionObserver count-up | Static final numbers if reduced-motion |
| **Subtle Kolam / Arch Line** | Section dividers | Cultural authenticity | SVG `pathLength` draw-in on scroll | Static SVG hairline |
| **Gallery Lightbox** | `/gallery` | Smooth photo inspection | Framer Motion `AnimatePresence` + `layoutId` | Full-screen swipe modal |
| **Micro-interactions** | Buttons & Venue Cards | Perceived responsiveness | CSS `transform`/`border-color` transitions (200ms) | Active tap state |

- **Accessibility:** Global `@media (prefers-reduced-motion: reduce)` + Framer Motion `<MotionConfig reducedMotion="user">` disables parallax, counters, and slide distances.

---

## 11. Smart Booking & Enquiry Experience

### 11.1 Customer Journey Improvements
Replacing the current unguided `#contactForm1` with a **guided 3-step enquiry flow**:
1. **Select Venue & Event:** Choose `Main Marriage Hall (850)`, `Small A/C Hall (200)`, `Shankar Bhavan (150)`, or `Full Campus`; select Event Type (`Marriage`, `Reception`, `Betrothal`, `Puberty Function`, `Corporate/Meeting`).
2. **Check Simulated Dates & Guest Count:** Visual monthly calendar showing **Sample Simulated Status** (`Available`, `Morning Booked`, `Full Day Booked`) + Start/End Date & Session (`Muhurtham Morning`, `Evening Reception`, `Full Day`) + Estimated Guest Count slider/input.
3. **Contact & Action Choice:** Name (English/Tamil friendly), Mobile/WhatsApp number, Email (optional), Special Requirements (rooms, dormitory, Shankar Bhavan catering), plus **two instant options**:
   - **Submit Enquiry / Request Venue Visit** (shows instant confirmation summary — simulated in demo).
   - **Send Directly on WhatsApp** (generates pre-formatted WhatsApp message with selected venue, dates, and guest count).

> **Demo Disclaimer:** The sales demo will display a prominent badge: *"Simulated Availability — Sample data for demonstration only. Final date confirmation is handled by Shankar Mahal management."*

---

## 12. Admin Dashboard Concept (`/admin-demo`)

A high-impact, read/interactive-state **Client-Side Demo** (using mock JSON + React state, zero backend/auth/database in this phase) showing the owner how Sparknexz can eliminate register books and WhatsApp chaos:

- **Demo Modules:**
  1. **Overview:** Monthly enquiries, confirmed events, hall utilization %, pending balance summary *(clearly marked Sample Data)*.
  2. **Booking Calendar:** Color-coded month view across Main Hall, Small A/C Hall, and Shankar Bhavan.
  3. **Upcoming Events & Booking Management:** Filterable table with status pills (`Enquiry`, `Visit Scheduled`, `Advance Paid`, `Confirmed`).
  4. **Customer Enquiries:** Lead inbox with 1-click "Call" / "WhatsApp Follow-up" / "Convert to Booking".
  5. **Venue Management:** Editable capacity/room/amenity cards (simulated local state).
  6. **Advance Payment & Pending Balances:** Ledger tracking Total Agreed, Advance Received, Balance Due, and Due Date.
  7. **Reports & Settings:** Seasonal peak-month chart + notification preferences (simulated).
- **Demo vs Production:** In production (Phase 2/3), Sparknexz would wire this UI to PostgreSQL/Supabase + role-based auth + automated WhatsApp Cloud API reminders.

---

## 13. Technical Architecture

### 13.1 Recommended Stack
- **Next.js (App Router) + TypeScript + Tailwind CSS** — fast, SEO-ready, clean multi-page routing.
- **Framer Motion** (+ optional **Lenis** on desktop) — single unified motion layer (skipping GSAP unless a specific pinned scroll narrative is added later).
- **Lucide React** — crisp, consistent iconography.
- **Next.js `<Image>`** — automatic WebP/AVIF, responsive sizing, CLS prevention.
- **Mock JSON (`src/data/*.json`)** — clean separation of venue specs, gallery items, and simulated calendar/admin records so the entire codebase is **reusable as a white-label template** for Sparknexz's future wedding-venue clients.
- **Private Demo Deployment:** Password-protected or unlisted **Vercel Preview URL** (`noindex, nofollow` robots header during sales pitch).

### 13.2 Suggested Folder Structure
```text
src/
├── app/
│   ├── layout.tsx              # Fonts, MotionConfig, Navbar, Footer, Mobile Sticky Bar
│   ├── page.tsx                # Home (/)
│   ├── venues/
│   │   ├── page.tsx            # Venue comparison (/venues)
│   │   └── [slug]/page.tsx     # main-marriage-hall, small-ac-hall, shankar-bhavan
│   ├── facilities/page.tsx
│   ├── gallery/page.tsx
│   ├── booking/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   └── admin-demo/page.tsx     # Simulated Venue Management Dashboard
├── components/
│   ├── layout/                 # Navbar, Footer, MobileActionBar
│   ├── sections/               # Hero, TrustBar, VenueShowcase, FacilitiesGrid
│   ├── booking/                # AvailabilityCalendar, SmartBookingForm
│   ├── admin/                  # KpiCards, LedgerTable, CalendarBoard
│   └── ui/                     # Button, Badge, LightboxModal, SectionHeading
├── data/
│   ├── venue-config.json       # Brand, contact, SEO, distances (white-label ready)
│   ├── venues.json             # Main Hall, Small A/C Hall, Shankar Bhavan specs
│   └── demo-bookings.json      # Simulated calendar & admin dashboard sample data
└── lib/
    └── whatsapp.ts             # Pre-filled WhatsApp enquiry URL builder
```

---

## 14. Demo Development Roadmap (4–6 Hour Sales Demo)

| Priority | Scope | Est. Time | Status in Initial Demo |
|---|---|---|---|
| **P0** | Design system tokens, Layout, Sticky Nav, Footer, Mobile Sticky CTA | 1.0 hr | **Included** |
| **P0** | Home Page (`/`) with Hero, Trust Bar, Venue Preview, Facilities & Location | 1.5 hrs | **Included** |
| **P0** | Venues Overview (`/venues`) + Main Marriage Hall (`/venues/main-marriage-hall`) + Facilities (`/facilities`) | 1.0 hr | **Included** |
| **P0** | Gallery (`/gallery`) with Category Filters & Lightbox (labelled placeholders) | 0.5 hr | **Included** |
| **P0** | Smart Booking & Simulated Availability (`/booking`) with WhatsApp handoff | 1.0 hr | **Included** |
| **P0** | Simulated Admin Dashboard (`/admin-demo`) — Overview, Calendar, Enquiries, Payment Ledger | 1.0 hr | **Included** |
| **P1** | Dedicated `/venues/small-ac-hall`, `/venues/shankar-bhavan`, `/about`, `/contact` pages | — | **Phase 2** (post-approval, or if demo runs ahead of schedule) |
| **P2** | Real backend DB, Auth, WhatsApp Cloud API, Payment Gateway, Tamil/English toggle | — | **Phase 3** (Production Build) |

---

## 15. Business Conversion Strategy

### 15.1 Verified Impact vs Assumptions
- **Realistic, Direct Improvements:** Faster mobile navigation, clear hall-by-hall capacity discovery (`850` vs `200` vs `150`), elimination of broken images/404s, proper `<h1>` + LocalBusiness schema for Erode searches, and structured WhatsApp enquiry messages that include dates & hall name upfront.
- **Assumptions Requiring Client Data:** Exact % increase in monthly bookings, conversion rate lift, and hours saved per week depend on Shankar Mahal's current monthly enquiry volume and offline register workflow.

### 15.2 Top 5 Selling Points for the Owner Pitch
1. **Stop Losing Mobile Families:** Overhaul the 2015 template into a luxury, mobile-first experience with 1-tap Call, Google Maps, and WhatsApp enquiry.
2. **Sell All Three Spaces Clearly:** Instead of burying the `200`-seat Small A/C Hall and `150`-seat Shankar Bhavan in text, showcase each venue for weddings, betrothals, puberty functions, and meetings.
3. **Cut Repetitive Phone Calls with Structured Enquiries:** Customers pick their hall, dates, and guest count before messaging on WhatsApp — saving staff time on basic qualification.
4. **Own Erode's Google Search Results:** Fix the missing `<h1>`, `sitemap.xml`, `robots.txt`, and local SEO keywords (*"Kalyana Mandapam in Erode"*, *"Perundurai Road Marriage Hall"*).
5. **Run the Mandapam Without Paper Registers (Admin Demo):** Show the owner a live preview of how Sparknexz can centralize bookings, advance payments, and pending balances in one dashboard.

---

## 16. Missing Information & Risks

1. **Photography Gap (High Risk):** Existing site images are `700×465` or `1152×576` and 4 images are broken (`404/403`). A professional photo/video shoot of the Main Hall, stage, dining hall, rooms, and Vinayagar temple is strongly recommended for production.
2. **Main Hall A/C Clarification:** Website does not explicitly state whether the 850-seat Main Hall is A/C or non-A/C. Must be verified before publishing final copy.
3. **Pricing & Policy Transparency:** No tariff or catering policy is listed; needed if the owner wants package tiers on the live site.
4. **Asset Permission:** Existing photos from `shankarmahal.com` require explicit owner consent before being used in any public-facing or client-shared material.

---

## 17. Final Recommendations

1. **Approve Concept A (Royal Traditional Luxury)** as the visual direction for the sales demo.
2. **Approve the 4–6 Hour P0 Demo Scope** (`/`, `/venues`, `/venues/main-marriage-hall`, `/facilities`, `/gallery`, `/booking`, `/admin-demo`) using clearly labelled conceptual placeholders and simulated availability data.
3. **Next Step:** Once you approve this analysis, Sparknexz will scaffold the Next.js + TypeScript + Tailwind + Framer Motion demo project in `f:\shankar_mahal` and prepare the private preview for the Shankar Mahal pitch.
