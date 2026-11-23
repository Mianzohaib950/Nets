# Client Feedback Changes: Service Pages

**Date:** November 23, 2026
**Website:** Nets Unlimited (netsunlimited.com)

This report lists every change made from the client's feedback, with the old and new wording.

---

## 1. General rule: comma before "and" / "or" (serial comma)

The client asked that any list of three or more items has a comma before the final "and" or "or". The only exception is when the last two words form one thing (for example, "peanut butter and jelly").

This was applied to every list on the four service pages, their FAQs, and their search descriptions.

| Before | After |
|---|---|
| Rope, netting and stainless steel mesh | Rope, netting, and stainless steel mesh |
| play structures, bridges, handrails and theming | play structures, bridges, handrails, and theming |
| Rope, Cable and Rigging Components | Rope, Cable, and Rigging Components |
| zoos, waterparks and commercial buildings | zoos, waterparks, and commercial buildings |
| knots, terminations, fittings and anchor points | knots, terminations, fittings, and anchor points |
| loads, access and existing structures | loads, access, and existing structures |

*(These are examples. The same fix was made in every list on these pages.)*

---

## 2. Custom Net & Rope Fabrication

**Page:** `/services/custom-net-fabrication/`

| Change | Before | After |
|---|---|---|
| Header sentence | Fabrication is at the heart of what we do. | Fabrication is **the heart (and art)** of what we do. |
| First sentence: last "and" changed to "to" | …from simple rope lanyards to handrail nets **and** full-scale animal exhibits. | …from simple rope lanyards to handrail nets **to** full-scale animal exhibits. |
| Second paragraph replaced | Whether you need a net made from twine, rope or stainless steel cable, we build it to the size, mesh and strength your design calls for. | Whether you need a net made from twine, rope, or stainless steel cable, we custom build it to your specifications, whether you intend to install it yourselves or have our professional team install it for you. |

> **Note:** The client's text said "we custom **built** it". We used "we custom **build** it" because the sentence is in the present tense.

---

## 3. Professional Netting Installation

**Page:** `/services/netting-installation/`

| Change | Before | After |
|---|---|---|
| Commas after "bonded" and "netting" | Licensed, bonded and insured crews, installing rope, netting and cable systems the right way. | Licensed, bonded**,** and insured crews, installing rope, netting**,** and cable systems the right way. |
| "a full" changed to "full", and "exhibit" made plural | …from a single handrail to **a full animal exhibit**. | …from a single handrail to **full animal exhibits**. |

---

## 4. Net Inspection, Repair, & Maintenance

**Page:** `/services/net-inspection-maintenance/`

| Change | Before | After |
|---|---|---|
| Comma added to title | Net Inspection, Repair & Maintenance | Net Inspection, Repair**,** & Maintenance |
| Comma after "compliant"; report wording changed | Keep your nets safe, compliant and looking good, with a written report **you can send to your insurer**. | Keep your nets safe, compliant**,** and looking good, with a written report **you can keep for your records**. |
| "and sound judgment" changed | …knowledge of the materials and methods, **and** sound judgment. | …knowledge of the materials and methods, **as well as** sound judgment. |
| "brings" changed to "has"; ending replaced | Our team **brings** over 75 years of combined experience **to every inspection**. | Our team **has** over 75 years of combined experience **with which to review each unique situation**. |

### Extra changes to match the client's request

The client does not want the report to sound "official". The same insurance wording appeared in other places, so it was changed there too:

| Location | Before | After |
|---|---|---|
| Report section heading | A Written Report for Your Insurer | A Written Report for Your Records |
| Report section text | …and it can be submitted to your insurance company. | …and it is yours to keep for your records. |
| FAQ (Inspection page) | **Q:** Will I get a report for my insurance company? **A:** …a written report that you can submit to your insurer. | **Q:** Will I get a written report? **A:** …a written report you can keep for your records. |
| Services page, Inspections section | …provide a written report to be submitted to your insurance company. | …provide a written report you can keep for your records. |
| Google search description | Onsite net inspections with a written report for your insurer… | Onsite net inspections with a written report for your records… |

---

## 5. Netting Design & Consultation

**Page:** `/services/netting-design-consultation/`

| Change | Before | After |
|---|---|---|
| Header sentence | Get expert input while your project is still on paper, when changes cost the least. | Get expert input while your project is still on paper and changes are done with an eraser and not a change order. |
| Comma after "planners", period after "sketch", new sentence | Nets Unlimited works with architects, designers, zoo planners and facility owners from the first sketch, so the netting, rope and cable parts of your project fit the space, the budget and the people or animals using it. | Nets Unlimited works with architects, designers, zoo planners**,** and facility owners from the first sketch**.** Our early involvement protects your budget, streamlines the work, and creates the best overall finished product. |
| Added "and don't know where to start"; removed "design" | …or want to bring an old exhibit back to life, our **design** team can help at any stage of the project. | …or want to bring an old exhibit back to life **and don't know where to start**, our team can help at any stage of the project. |

---

## 6. AI profile (new)

Nets Unlimited will also use this content as context for AI assistants. Two files were updated for that:

| File | What it does |
|---|---|
| `public/nets-unlimited.md` (new) | A full plain-language profile of the company, using the approved wording above: services, applications, industries, FAQs, and contact details. It is available at `netsunlimited.com/nets-unlimited.md`. |
| `public/llms.txt` (updated) | The short index that AI tools read first. It now links to the profile above and uses serial commas. |

---

## Files changed

- `src/pages/services/CustomNetFabrication.tsx`
- `src/pages/services/NettingInstallation.tsx`
- `src/pages/services/NetInspectionMaintenance.tsx`
- `src/pages/services/NettingDesignConsultation.tsx`
- `src/data/serviceFaqs.ts`
- `src/components/shared/SEO.tsx`
- `src/pages/Services.tsx`
- `public/llms.txt`
- `public/nets-unlimited.md` (new)

## Still to do

- The serial comma rule has only been applied to the four service pages so far. Other pages still need the same fix: Home, About, Services hub, Footer, Applications pages, and Blog posts.
- The four service detail pages are still unlisted, which means they are not in the site menu or sitemap. They can only be opened by typing the URL directly.
