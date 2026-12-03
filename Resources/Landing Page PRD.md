# Balaji Family Dhaba – Landing Page PRD

*Source: uploaded PRD.docx brief. Every requirement in the brief is carried below; items not stated in the brief are labelled "Proposed" or listed under Open Questions.*

## 1. Executive Summary

- We're building a **single-page, scroll-down landing website** for **Balaji Family Dhaba**, an Indian restaurant, for multi-generational families, groups and value-seeking locals, so they can discover the brand, find a branch, browse the menu and order online.
- The page matches the brand identity exactly (fonts, colour palette, design language) and is image-heavy.
- Nothing links to another page within the site; there is only 1 page in total.
- Any missing image shows a **black background within the frame** as a placeholder.

## 2. Problem Statement

- **Who:** Prospective and returning diners of Balaji Family Dhaba (families, groups, local value-seekers).
- **What:** The restaurant needs a single online destination that conveys its brand, shows its 3 branches, its interiors and its full menu, and routes people to Swiggy/Zomato to order.
- **Brand tension (from the brand extraction):** the heritage-temple look does not say Indo-Chinese; the menu, signage and packaging must carry that cue, so the website's menu and dish imagery should do the same.
- **Evidence:** None provided in the brief (no analytics, interviews or quotes).

## 3. Target Users & Personas

- **Primary:** Multi-generational families and groups seeking a festive sit-down meal.
- **Secondary:** Value-seeking locals who want familiar Indo-Chinese comfort food.
- *Note: audience is inferred in the brand extraction (confidence 0.55), not researched.*

## 4. Strategic Context

- **Industry:** Indo-Chinese restaurant / family dining.
- **Competitors (inferred):** Local dhabas, family-restaurant chains, Indo-Chinese chains (e.g. Chinese Wok-style QSRs).
- **Positioning:** Wins by giving Indo-Chinese food the dignity and warmth of a family feast. Where chains and street stalls feel transactional, the brand frames eating out as a shared, almost sacred occasion. The "Family" in the name is the promise.
- **Values:** Feeding as a blessing; family-table belonging; rooted pan-Indian pride; generous portions, generous welcome.
- **Tone:** Reverent warmth, heritage-proud, hearty hospitality, ceremonial but approachable, quietly festive.
- **Personality:** A temple-blessed family elder who runs a dhaba: devout, generous, proud of tradition, but happy to serve everyone.

## 5. Brand Identity (to be matched exactly)

**Brand extraction – confidence 0.55 (tier 2).** Visual fields are solid; audience, values and positioning are inferred.

### 5.1 What the logo shows

- **Temple gopuram:** tiered South Indian temple tower; "Balaji" points to Tirupati heritage.
- **Scalloped arch:** Mughal/Rajasthani-style frame around the temple, blending North and South Indian cues.
- **Twin elephants:** mirrored, with a fork and a spoon in their trunks, turning auspicious symbolism into a dining cue.
- **Wordmark:** Devanagari-inspired Latin display face with sharp horizontal headstrokes; "DHABA" in widely spaced geometric caps.
- **Execution:** monoline single-colour art on warm cream, symmetrical and centred.
- **Gap:** nothing in the logo signals Chinese or Indo-Chinese cuisine.

### 5.2 Visual style

South Indian temple-architecture line art meets Rajasthani haveli arches, in a single-colour monoline print style like a block-printed invitation card. Symmetric, ornamental, on warm paper-cream.

### 5.3 Colour palette (estimated by eye)

- **Deep maroon #8B1A1A:** primary, for all artwork and type.
- **Warm cream #EBE4D9:** background.
- **Dark oxblood #6E1212:** depth shade, for hover states and print overlays.
- **Antique gold #B8860B:** suggested accent, not in the logo; matches the temple theme.
- **Rule:** limit the palette to maroon on cream, or cream on maroon.

### 5.4 Typography (source: logo only; custom lettering, no exact typeface can be named)

**Primary wordmark "Balaji Family"**

- Display face, Devanagari-inspired Latin ("faux-Devanagari").
- Continuous horizontal top bar (like the shirorekha) joins strokes across letters.
- Monoline, medium-heavy, near-uniform thickness, no contrast.
- Sharp, angular, squared-off terminals.
- Boxy, geometric bowls (B, a, d); right-angled joins instead of curves.
- Long descender on "y" hooks back to the left like a calligraphic flourish.
- Dots over "j" and "i" are stylised diamond-style marks.
- Title case ("Balaji", "Family") with oversized capitals B and F.
- Tight letter-spacing, letters nearly touching.
- Feel: hand-carved, traditional, bold, rooted in Indian script culture.

**Descriptor "DHABA"**

- Geometric sans-serif, all caps, medium weight, uniform stroke, clean cuts.
- Very wide tracking (roughly +300 to +400).
- Centred under the wordmark, tucked into the "y" descender curve.
- Feel: calm and structured, a quiet counterweight to the ornate primary mark.

**Shared properties**

- Both in deep maroon #8B1A1A (estimated) on cream #EBE4D9.
- Hierarchy: the name dominates; the descriptor is about 1/5 of the name's height.
- Lettering line weight matches the monoline weight of the temple and elephant illustration.

**Suggested usable fonts (recommendations, not extracted)**

| Role | Font | Why |
| --- | --- | --- |
| Display / headings | Yatra One or Rozha One | Closest to the Devanagari-inspired feel |
| Descriptor / labels | Montserrat Medium, tracked +300 | Matches the wide geometric caps |
| Body text | Poppins Regular or Mukta | Readable, with a warm geometric shape |
| Menu accents | Kalam | Handwritten warmth, used sparingly |

**Usage rules (suggested)**

- Never set body copy in the display face.
- Keep headings to 1–2 lines, in title case.
- Always track descriptors and small caps wide.
- Limit the palette to maroon on cream, or cream on maroon.

### 5.5 Flags for review (from the brand extraction)

- Hex values were sampled by eye; verify against the source file.
- Gold accent is a suggestion, not extracted.
- Audience, values and competitors are inferred.
- Brand tension: the heritage-temple look doesn't say Indo-Chinese; menu, signage and packaging need to carry that cue.

## 6. Solution Overview

- A single landing page that mostly scrolls downward; **no link leads to another page**.
- Image-heavy; a missing image shows a **black background within the frame**.
- Section order: Top ribbon → Home/Opening Area → Our Locations → The Interiors → Menu (Star Dishes, Complete Menu) → Order Here → Reviews.
- **Global instructions:** use dummy data in the menu for now (complete menu to be provided later); all animations must be exactly as specified; follow the colour palette and brand guidelines/identity exactly.

## 7. Functional Requirements by Section

### 7.1 Top Ribbon

- Displayed only on Home; it scrolls away when the user scrolls down from the opening area.
- **Left:** brand logo.
- **Right-aligned options:** Home, Locations, Menu, Order Now, Reviews.
- The ribbon **reappears upon scrolling up a bit**; the user must not have to scroll all the way up to access it.

### 7.2 Home / Opening Area

- **Highlight video:** 40 seconds, plays in a loop, **pauses when the user scrolls away** (video provided as an attachment).
- **Brand tagline:** layered over the video in a medium-sized stylish font.
- **Instagram section** showcasing the restaurant's Instagram ID.
- Include the text: **"Wanna have a better look? Follow our Instagram page"**.
- The brand's Instagram page link will be provided.

### 7.3 Our Locations

- The restaurant has 3 branches: **(a) Nacharam, (b) Habsiguda, (c) Value Zone, Nacharam**.
- Show **3 red circular restaurant logos side by side**, each with the branch name below it.
- The logo **and** its text carry an embedded **Google Maps link** for that branch.

#### The Interiors

- Display a series of **6 images** showing the aesthetics and interior view of the restaurant.
- A **ribbon running across the screen with 3 images** on it; no image is aligned straight at 90 degrees, each is **slightly tilted in different directions**.
- Images use **varying aspect ratios and sizes**, randomised.
- A rough visual representation of this design will be provided.

### 7.4 Menu

#### Star Dishes & Must Try

- 3 dishes: **Paneer Tadka, Veg Manchuria, Veg Biryani**; images provided for all 3.
- The dish **name is displayed on hovering** over its image.
- **Clicking a dish redirects to the Order Here section** of the same page.

#### Complete Menu

**Content and layout**

- Columns: **Item, Price**.
- Price is further divided into **Half, Full** only when the items in that particular list have both half and full portions.
- Dummy data for now; the complete menu will be provided later.
- A new menu section starts on a different page.

**Booklet behaviour**

- Shown as a **booklet**; the user flips pages on scroll instead of scrolling a list. Scrolling down goes forward 1 page; scrolling up goes back 1 page.
- **Widescreen:** 2 pages side by side. **Portrait:** 1 page filling the whole screen.
- The user keeps scrolling and sees a **closed book with the heading "Menu"**; once the user has scrolled to the bottom of the book, **the menu flips open**.
- Once open, a **top ribbon appears containing the headings of all menu sections**; clicking a heading redirects to that section.
- Upon reaching the bottom of the first page, further scrolling flips **1 page per scroll**.

**Animations**

- Page flip towards the **left** and towards the **right**.
- Flipping **multiple pages at once**, used when the user clicks a heading on the top ribbon to reach a section quickly.

**Controls**

- **"Close menu" button** at the bottom centre of the menu, **big**. Clicking it flips the menu all the way to the end; further scrolling lets the user scroll below the menu.
- **Functional search bar** at the **top right corner** of the menu booklet.

### 7.5 Order Here

- Logos of **Swiggy** and **Zomato** in circular frames (similar to the branch logos), side by side.
- The restaurant's Swiggy and Zomato page links are **embedded in the logos**.

### 7.6 Reviews

- Display **10 reviews** in a row with an **infinite horizontal scroll (marquee) animation**.
- Motion must be smooth and seamless; the sequence repeats **without visible jumps or pauses**.
- Reviews will be provided later.

## 8. User Stories & Acceptance Criteria

*Proposed; derived directly from the requirements above.*

**Story 1: Navigate quickly** As a visitor, I want a ribbon that reappears when I scroll up slightly, so I can jump to any section without returning to the top.

- [ ] Ribbon shows logo (left) and Home, Locations, Menu, Order Now, Reviews (right)
- [ ] Ribbon scrolls away when scrolling down from the opening area
- [ ] Ribbon reappears after a small upward scroll

**Story 2: Feel the brand on arrival** As a visitor, I want a looping highlight video with the tagline and an Instagram prompt, so I get the brand's mood immediately.

- [ ] 40-second video loops and pauses when scrolled away
- [ ] Tagline overlays the video
- [ ] Instagram ID, the text "Wanna have a better look? Follow our Instagram page" and the page link are shown

**Story 3: Find a branch** As a diner, I want to open a branch on Google Maps, so I can reach it.

- [ ] 3 red circular logos side by side, labelled Nacharam, Habsiguda, Value Zone, Nacharam
- [ ] Logo and text both link to that branch's Google Maps page

**Story 4: See the interiors** As a diner, I want to see the restaurant's interiors, so I know the ambience.

- [ ] 6 images shown on a screen-wide ribbon with 3 images, each tilted, with varying sizes and aspect ratios

**Story 5: Spot star dishes** As a diner, I want to see and select star dishes.

- [ ] Paneer Tadka, Veg Manchuria, Veg Biryani images shown; name appears on hover
- [ ] Click scrolls to Order Here

**Story 6: Browse the menu as a booklet** As a diner, I want to flip through the menu like a book.

- [ ] Closed book titled "Menu" opens after scrolling to its bottom
- [ ] 2 pages side by side on widescreen; 1 page on portrait
- [ ] Each scroll flips 1 page (down = forward, up = back) with left/right flip animations
- [ ] Each section starts on a new page
- [ ] Item/Price columns; Half/Full split only for lists with both sizes

**Story 7: Jump to a section and search** As a diner, I want to jump to a section or search the menu.

- [ ] After opening, the top ribbon lists all section headings; clicking flips multiple pages with animation
- [ ] Functional search bar at the top right of the booklet

**Story 8: Leave the menu** As a diner, I want to close the menu and continue down the page.

- [ ] Large "Close menu" button at bottom centre
- [ ] Click flips to the end; further scrolling moves below the menu

**Story 9: Order** As a diner, I want to order via my preferred platform.

- [ ] Circular Swiggy and Zomato logos side by side with embedded page links

**Story 10: Social proof** As a visitor, I want to see reviews.

- [ ] 10 reviews in a seamless infinite marquee with no jumps or pauses

**Edge cases and constraints**

- Any missing image shows a black frame placeholder.
- Single page only; no navigation to other pages.
- Menu booklet must adapt between widescreen (2 pages) and portrait (1 page).

## 9. Success Metrics

*Not specified in the brief. Proposed for confirmation:*

- **Primary:** clicks on Order Here (Swiggy/Zomato) per visit.
- **Secondary:** Google Maps clicks per branch; menu opened rate; Instagram follow-link clicks.
- **Guardrail:** page load and scroll smoothness with image- and video-heavy content.

## 10. Out of Scope

- Any additional pages or page-to-page navigation (single page only).
- Final menu data, reviews and media (to be supplied later; dummy/placeholder content until then).

## 11. Dependencies & Risks

**Assets to be provided**

- 40-second highlight video; brand tagline
- Instagram page link and ID
- Google Maps links for 3 branches; Swiggy and Zomato page links
- Images for interiors (6), star dishes (3); rough visual for interiors layout
- 10 reviews; complete menu
- Source logo file to verify hex values

**Risks**

- Hex values and gold accent are unverified; confirm against the source file.
- Brand/cuisine mismatch (temple look vs Indo-Chinese); menu and dish imagery must carry the cue.
- Scroll-driven booklet, video pause and marquee are performance- and interaction-sensitive.

## 12. Open Questions

- What is the brand tagline?
- The interiors section says 6 images but 3 on the ribbon; are the other 3 on a second ribbon or revealed on scroll?
- Does the top ribbon's "Order Now" and the dish click both go to the Order Here section?
- Does the in-menu section ribbon replace the main top ribbon while the booklet is open?
- Which 4 font options are final, or should a typography.md / full brand-docs package be produced (offered in the brief)?
