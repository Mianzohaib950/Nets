import type { ReactNode } from "react";
import type { Faq } from "../pages/services/ServiceDetailPage";
import { BlogLink, BlogTable, ExtLink, type SectionCta } from "../pages/blog/BlogParts";
import handrailStainless from "../imports/handrail-hand-woven-stainless-steel.seo.webp";
import golfHero from "../imports/sport-hero-golf-containment-netting.seo.webp";
import fallDebrisNetting from "../imports/protect-fall-debris-netting.webp";
import baseballBarrierNetting from "../imports/sport-baseball-barrier-netting.seo.webp";
import waterparkRopeNetting from "../imports/waterpark-rope-netting.seo.webp";
import tropicalRopeBridge from "../imports/bridge-hero-tropical-rope-bridge.seo.webp";

// Blog posts. Each post supports one money page (linked in its first half) and
// follows the Novatore SEO Playbook post standard: answer-first intro, key
// takeaways, question-led H2s, first-hand material from Nets Unlimited's own
// work, sourced external facts, FAQs, and one closing CTA. Each post also links
// money pages from its paragraphs and carries one mid-article ServiceCta.
//
// Money pages: /services/, /applications/... and /contact/. Do not link the four
// /services/<detail> pages; they are unlisted (see src/data/unlistedPages.json).
//
// Client copy rules (23 Nov 2026): serial comma in every list of three or more,
// and inspection reports are "for your records", never "for your insurer".
//
// Publishing rule (playbook section 3): a named Nets Unlimited expert must
// fact-check and approve each post before it goes live.

export interface BlogSection {
  id: string;
  heading: string;
  body: ReactNode;
  /** Optional call-to-action card shown after the section body. */
  cta?: SectionCta;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  published: string; // ISO date
  updated?: string;
  readMinutes: number;
  /** Either an imported asset or an existing gallery image path. */
  image: { src: string; alt: string; gallery?: boolean; width: number; height: number };
  excerpt: string;
  intro: ReactNode;
  takeaways: string[];
  sections: BlogSection[];
  faqs: Faq[];
  sources: { label: string; url: string }[];
  cta: { heading: string; body: string; label: string; to: string };
}

const p = "mb-5";

const OSHA_1926_502 = "https://www.law.cornell.edu/cfr/text/29/1926.502";
const OSHA_1926_501 = "https://www.law.cornell.edu/cfr/text/29/1926.501";
const OSHA_1926_105 = "https://www.law.cornell.edu/cfr/text/29/1926.105";
const PLAYCORE_INSPECTIONS = "https://www.playcore.com/news/playground-maintenance-the-process-and-when-to-perform-inspections";
const ASSDA_TARONGA = "https://assda.asn.au/blog/249-chimpanzee-sanctuary";

export const blogPosts: BlogPost[] = [
  {
    slug: "how-often-inspect-commercial-play-nets",
    title: "How Often Should Commercial Play Nets Be Inspected?",
    metaTitle: "How Often Should Play Nets Be Inspected? | Nets Unlimited",
    description: "An inspection schedule for climbing nets, rope tunnels, and spiderweb nets: daily or weekly checks plus detailed quarterly or semi-annual inspections.",
    category: "Inspection & Maintenance",
    published: "2026-11-18",
    updated: "2026-11-26",
    readMinutes: 6,
    image: { src: "/images/play-elements/play18.webp", alt: "Children playing on a rope spiderweb net at a commercial play area", gallery: true, width: 1600, height: 1200 },
    excerpt: "Quick visual checks every day or week, plus a detailed inspection every quarter or six months. Here is what to check on rope play nets and when to call a specialist.",
    intro: (
      <>
        Commercial play nets need two kinds of inspection: a quick visual check that staff do daily or weekly, and a
        detailed hands-on inspection that is usually done quarterly or semi-annually. Busy, outdoor, or vandalism-prone
        sites sit at the more frequent end. This guide is for operators of zoos, waterparks, parks, and family fun centers
        with rope climbs, tunnels, and spiderweb nets.
      </>
    ),
    takeaways: [
      "Use a two-tier schedule: high-frequency visual checks (daily or weekly) and low-frequency detailed inspections (quarterly or semi-annually).",
      "Use, age, materials, weather, and vandalism decide where your site sits in that range.",
      "Check the net, the connections and anchors, the tension, and the area around the net, not just the rope.",
      "Write every inspection and repair down. Your records and your next budget both depend on it.",
    ],
    sections: [
      {
        id: "two-tier-schedule",
        heading: "What inspection schedule do play nets need?",
        body: (
          <>
            <p className={p}>
              Playground maker <ExtLink href={PLAYCORE_INSPECTIONS}>PlayCore</ExtLink> splits playground inspections into
              two tiers. High-frequency inspections are "often performed daily or weekly" and look for conditions that
              change with use and weather. Low-frequency inspections are "often performed quarterly or semi-annually" and
              look in depth at wear on the equipment itself. PlayCore adds that the right frequency depends on "equipment
              age, use, and materials."
            </p>
            <p>
              Rope and net elements fit this model well. A quick daily or weekly walk-around catches the obvious problems
              early. A detailed quarterly or semi-annual inspection catches slow wear that a walk-around misses. It is
              the same approach we use for the <BlogLink to="/applications/play/">rope play systems</BlogLink> we build
              and maintain.
            </p>
          </>
        ),
      },
      {
        id: "what-changes-frequency",
        heading: "What makes a site need more frequent checks?",
        body: (
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Heavy use.</strong> A spiderweb net at a busy <BlogLink to="/applications/waterpark/">waterpark</BlogLink> takes far more load in a season than one at a quiet nature center.</li>
            <li><strong>Outdoor exposure.</strong> Sun, heat, and water all age synthetic rope and fittings.</li>
            <li><strong>Vandalism.</strong> Cut strands and loosened hardware need to be caught the same day.</li>
            <li><strong>Age and material.</strong> Older nets and lighter materials need closer watching than new nets and stainless steel.</li>
            <li><strong>The manufacturer's instructions.</strong> Always follow the documentation for your specific equipment, which may set its own intervals.</li>
          </ul>
        ),
      },
      {
        id: "what-to-check",
        heading: "What should a play net inspection cover?",
        body: (
          <>
            <p className={p}>
              When our team inspects a net structure, we work through the same five areas every time. You can use them
              for your own checks too:
            </p>
            <ol className="list-decimal pl-6 space-y-2 mb-5">
              <li><strong>Construction:</strong> was the structure built to industry standards?</li>
              <li><strong>Net condition:</strong> is the net intact, or showing signs of wear, abrasion, or UV damage?</li>
              <li><strong>Connections and anchors:</strong> are knots, terminations, fittings, and anchor points secure?</li>
              <li><strong>Tension:</strong> are tension and sag within safe limits?</li>
              <li><strong>Safety risks:</strong> is there anything that could put people at risk?</li>
            </ol>
            <p>
              Staff doing daily or weekly checks can focus on the obvious items: broken or frayed strands, loose
              hardware, debris, and anything that has changed since yesterday. The detailed inspection is where tension,
              anchors, and slow wear get measured properly.
            </p>
          </>
        ),
        cta: {
          eyebrow: "Inspection, Repair, & Maintenance",
          heading: "Want a specialist to check your play nets?",
          body: "We inspect rope play nets whoever installed them, and you get a written report you can keep for your records.",
          label: "See Our Services",
          to: "/services/",
        },
      },
      {
        id: "keep-records",
        heading: "Why do inspection records matter?",
        body: (
          <p>
            PlayCore says reports detailing inspections, maintenance, and repairs "need to be completed for all types of
            inspections and maintenance," and filed somewhere they can be found. Those records show that the equipment is
            looked after, and they tell you when a net is close to the end of its life so you can budget for it. After
            every onsite inspection, Nets Unlimited provides a written report that records what we checked, what we found,
            and what we recommend, which you can keep for your records.
          </p>
        ),
      },
      {
        id: "when-to-call",
        heading: "When should you call a netting specialist?",
        body: (
          <>
            <p className={p}>
              Call a specialist when a daily check finds damage you cannot judge, when a net has not had a detailed
              inspection in the last six months, or before your busy season starts. PlayCore also recommends an audit by a
              Certified Playground Safety Inspector (CPSI) for new equipment or a new safety program.
            </p>
            <p>
              Our team has over 75 years of combined experience. If a net needs repair, we can often fix it during the
              inspection, or set up a maintenance plan that keeps inspections and repairs on a set schedule. Learn more
              about our <BlogLink to="/services/">inspection and maintenance services</BlogLink>, or{" "}
              <BlogLink to="/contact/">book an inspection</BlogLink>.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      { question: "Is a monthly check enough for a busy play net?", answer: "Usually not on its own. Busy sites should add quick daily or weekly visual checks, with a detailed inspection every quarter or six months." },
      { question: "Can you inspect play nets installed by another company?", answer: "Yes. We inspect existing net structures whoever installed them, and provide a written report after every onsite inspection." },
      { question: "Can damaged netting be repaired during the inspection?", answer: "In many cases, yes. Small repairs can often be done during the inspection; bigger work is scheduled separately or covered by a maintenance plan." },
    ],
    sources: [
      { label: "PlayCore: Playground maintenance, the process and when to perform inspections", url: PLAYCORE_INSPECTIONS },
    ],
    cta: { heading: "Book a play net inspection", body: "Get a clear, written picture of the condition of your nets.", label: "Book an Inspection", to: "/contact/" },
  },
  {
    slug: "rope-netting-vs-stainless-steel-mesh-handrails",
    title: "Rope Netting vs Stainless Steel Mesh for Handrail Infill",
    metaTitle: "Rope Netting vs Stainless Mesh Handrails | Nets Unlimited",
    description: "How hand-woven stainless steel mesh, handwoven rope, and machine-knotted netting compare for handrail infill: lifespan, look, upkeep, and budget.",
    category: "Handrails",
    published: "2026-11-18",
    updated: "2026-11-26",
    readMinutes: 5,
    image: { src: handrailStainless, alt: "Hand-woven stainless steel mesh handrail infill on a walkway", width: 1600, height: 1200 },
    excerpt: "Stainless steel mesh lasts longest and keeps views open. Rope brings warmth and theming. Machine-knotted netting stretches the budget on long runs. Here is how to choose.",
    intro: (
      <>
        Choose hand-woven stainless steel mesh when you need the longest life, low maintenance, and open views. Choose
        handwoven rope when the handrail is a design feature and you want warmth or a theme. Choose machine-knotted netting
        for long runs on a tighter budget. Many projects use more than one. This guide is for designers, facility managers,
        and park operators planning handrails, walkways, or overlooks.
      </>
    ),
    takeaways: [
      "Stainless steel handrail nets often last 15 years or more indoors and out, and resist vandalism and pests.",
      "Handwoven rope is the high-impact design choice for entrances, lobbies, and themed areas.",
      "Machine-knotted netting is more budget-friendly than hand-woven net for long runs.",
      "Near pools, misting systems, or coastal air, ask about grade 316 stainless steel.",
    ],
    sections: [
      {
        id: "stainless",
        heading: "When is stainless steel mesh the right choice?",
        body: (
          <>
            <p className={p}>
              <BlogLink to="/applications/handrail/">Hand-woven stainless steel mesh</BlogLink> is the most durable infill
              we make. In our experience stainless handrail nets often last 15 years or more, both indoors and outdoors,
              and they stand up to vandalism and pests far better than synthetic products. Because the mesh is thin and
              open, it also keeps sightlines clear, which helps a walkway or overlook feel more open.
            </p>
            <p>
              Grade matters near water. For the chimpanzee enclosure at{" "}
              <ExtLink href={ASSDA_TARONGA}>Taronga Zoo</ExtLink>, the project team chose blackened grade 316 stainless
              mesh, and the architect noted that stainless steel "will have a longer life in the aggressive south-facing
              coastal environment." If your handrail is near a pool, misting system, or the coast, ask your supplier about
              grade 316. We use the same mesh for <BlogLink to="/applications/zoo/">zoo exhibits and aviaries</BlogLink>.
            </p>
          </>
        ),
      },
      {
        id: "rope",
        heading: "When does handwoven rope make more sense?",
        body: (
          <p>
            When the handrail is meant to be seen, such as at a gateway, restaurant, lobby, or guest entrance, handwoven rope
            is an excellent choice. Each net is made to order in whatever configuration the space needs, and rope is warm
            to the touch, which suits play areas and <BlogLink to="/applications/bridge/">rope bridges</BlogLink>. We can
            make nets from any rope a project requires, including our own NU-Line rope. Rope handrails are also a big part
            of our <BlogLink to="/applications/decorate/">architectural rope and net decor</BlogLink> work.
          </p>
        ),
      },
      {
        id: "knotted",
        heading: "What about machine-knotted netting?",
        body: (
          <p>
            Machine-knotted netting is the budget-friendly option for long runs of handrail. It is often used to carry a
            jungle, tropical, or nautical theme past the point where hand-woven rope handrails provide the high-impact
            look. A common layout is hand-woven rope at the entrance, then machine-knotted netting along the rest of the
            path. We <BlogLink to="/services/">fabricate and install</BlogLink> both, so the two sections match.
          </p>
        ),
      },
      {
        id: "compare",
        heading: "How do the three options compare?",
        body: (
          <BlogTable
            minWidth={620}
            head={["Infill", "Best for", "Look", "Durability", "Budget"]}
            rows={[
              ["Hand-woven stainless steel", "Overlooks, zoo exhibits, high-traffic paths", "Modern, open views", "Often 15+ years, vandal and pest resistant", "Higher"],
              ["Handwoven rope", "Entrances, lobbies, themed areas, bridges", "Warm, high visual impact", "Depends on rope; NU-Line is built for long service life", "Mid to higher"],
              ["Machine-knotted netting", "Long runs, themed paths", "Jungle, tropical, nautical", "Good with regular inspection", "Lower"],
            ]}
          />
        ),
        cta: {
          eyebrow: "Rope & Cable Handrail Systems",
          heading: "See all three options on real projects",
          body: "Stainless steel, handwoven rope, and machine-knotted handrails, made to order for each space.",
          label: "View Handrail Systems",
          to: "/applications/handrail/",
        },
      },
      {
        id: "code",
        heading: "What should you check before ordering?",
        body: (
          <p>
            Every handrail is a safety feature first. Before ordering, confirm the guard and handrail requirements for your
            site with your local building code and your engineer, including opening sizes and load requirements. Then
            share your drawings, lengths, and post layout with your netting supplier so the infill is made to fit. Our
            team can also <BlogLink to="/services/">review drawings at the design stage</BlogLink>, while changes are
            still easy to make.
          </p>
        ),
      },
    ],
    faqs: [
      { question: "Can you match a new handrail to an existing theme?", answer: "Yes. Rope and machine-knotted netting can carry a jungle, tropical, or nautical theme, and every net is made to order for the space." },
      { question: "Do you install handrails outside Arizona?", answer: "Yes. We are based in Phoenix and fabricate and install handrail systems across the United States." },
      { question: "Is stainless steel mesh more expensive than rope?", answer: "Usually, yes, but it often lasts 15 years or more with little maintenance, so the cost over its life can be lower." },
    ],
    sources: [
      { label: "ASSDA: Taronga Zoo chimpanzee sanctuary stainless steel mesh", url: ASSDA_TARONGA },
    ],
    cta: { heading: "Planning a handrail project?", body: "Send us your drawings or measurements and we will recommend the right infill.", label: "Request a Quote", to: "/contact/" },
  },
  {
    slug: "zoo-aviary-mesh-size-guide",
    title: "How to Choose Mesh Size for a Zoo Aviary or Animal Enclosure",
    metaTitle: "Zoo Aviary & Enclosure Mesh Size Guide | Nets Unlimited",
    description: "How to choose mesh size, material, and finish for zoo aviaries and enclosures: size to the smallest animal, pick the stainless grade, plan for visibility.",
    category: "Zoos & Aviaries",
    published: "2026-11-18",
    updated: "2026-11-26",
    readMinutes: 6,
    image: { src: "/images/zoos/zoo17.webp", alt: "Large walk-through aviary with a stainless steel mesh canopy", gallery: true, width: 1600, height: 1200 },
    excerpt: "Size the mesh to the smallest animal, choose stainless steel for long life, and consider a blackened finish for visibility. A practical guide for zoo planners.",
    intro: (
      <>
        Size the mesh opening to the smallest animal that will live in the enclosure, not the average one. Then choose the
        material and wire size for the strength and lifespan you need, and the finish for how well visitors can see
        through it. This guide is for zoo planners, curators, and architects working on aviaries and mesh enclosures.
      </>
    ),
    takeaways: [
      "The smallest animal sets the mesh opening. Include juveniles and any species that may share the space later.",
      "Stainless steel cable mesh gives a strong, long-lasting barrier with good visibility.",
      "Near pools, misting systems, or the coast, ask about grade 316 stainless steel.",
      "A blackened finish makes mesh harder to see, which improves the visitor view.",
      "Confirm the final spec with your veterinary and animal care team.",
    ],
    sections: [
      {
        id: "smallest-animal",
        heading: "What decides the mesh size?",
        body: (
          <>
            <p className={p}>
              The mesh opening must stop the smallest animal in the enclosure from squeezing through or getting its head
              stuck. For a mixed aviary that means the smallest bird, including chicks. For a primate exhibit it means
              the smallest juvenile, and the reach of hands and feet through the mesh.
            </p>
            <p>
              Mesh sizes quoted online vary a lot from supplier to supplier, so treat any single number with caution. The
              right opening for your species should come from your animal care team and the standards that apply to your
              facility, then be built into the drawings before fabrication starts. That is where our{" "}
              <BlogLink to="/services/">netting design and consultation</BlogLink> helps most.
            </p>
          </>
        ),
      },
      {
        id: "material",
        heading: "Which material should you use?",
        body: (
          <>
            <p className={p}>
              For most aviaries and primate or carnivore exhibits, hand-woven stainless steel cable mesh is the usual
              choice. It is strong, durable, and low-maintenance, and the thin cables keep the enclosure visually
              unobtrusive. We weave our stainless steel netting by hand and make it to order in any custom size, so it can
              follow rockwork, trees, and curved frames.
            </p>
            <p>
              Grade matters in wet or coastal settings. The chimpanzee enclosure at{" "}
              <ExtLink href={ASSDA_TARONGA}>Taronga Zoo</ExtLink> used 770 m² of 3 mm blackened grade 316 stainless steel
              mesh, and the architect said the stainless steel "will have a longer life in the aggressive south-facing
              coastal environment." See our <BlogLink to="/applications/zoo/">zoo and aquarium netting</BlogLink> work for
              examples.
            </p>
          </>
        ),
        cta: {
          eyebrow: "Zoo & Aquarium Netting",
          heading: "Planning a new aviary or exhibit?",
          body: "From new exhibits to refurbishing older ones, we work with zoos from the first sketch through installation.",
          label: "See Zoo Netting",
          to: "/applications/zoo/",
        },
      },
      {
        id: "visibility",
        heading: "How do you keep the view clear for visitors?",
        body: (
          <p>
            Visitors should notice the animals, not the mesh. At Taronga, the stainless steel mesh "was blackened using an
            electrolytic process to increase transparency of the enclosure." A darker finish, a thinner cable where the
            loads allow, and careful placement of frames and attachment points all help the mesh disappear from the
            visitor's view.
          </p>
        ),
      },
      {
        id: "structure",
        heading: "What else needs planning besides the mesh?",
        body: (
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Loads and anchoring:</strong> snow, wind, falling branches, and animals climbing on the mesh all add load.</li>
            <li><strong>Attachment points:</strong> where the mesh meets frames, rockwork, and doors is where gaps and wear start.</li>
            <li><strong>Keeper access:</strong> doors, shift areas, and training windows need to be planned with the mesh, not added later.</li>
            <li><strong>Enrichment:</strong> climbing nets, chutes, and play elements can be built into the same system.</li>
            <li><strong>Inspection:</strong> plan how the mesh will be <BlogLink to="/services/">inspected and repaired</BlogLink> once animals are in.</li>
          </ul>
        ),
      },
      {
        id: "plan-early",
        heading: "When should a netting specialist get involved?",
        body: (
          <p>
            As early as possible. Changing a mesh spec while it is still on paper costs very little; changing it after the
            steel is up can mean delays and change orders. Nets Unlimited works with zoos from the first sketch through
            fabrication and installation, and can also help refurbish an older exhibit when a full new build is not
            realistic. <BlogLink to="/contact/">Talk to our team</BlogLink> about your project.
          </p>
        ),
      },
    ],
    faqs: [
      { question: "Can one mesh size work for every bird in a mixed aviary?", answer: "Only if it is sized for the smallest bird. If species of very different sizes share the space, size the mesh for the smallest one or separate the areas." },
      { question: "Can you replace mesh on an existing exhibit?", answer: "Yes. We can assess what you already have and advise on repair, reuse, or replacement before you commit to a new build." },
      { question: "Do you work with zoos outside Arizona?", answer: "Yes. We are based in Phoenix and work with zoos and aquariums across the United States." },
    ],
    sources: [
      { label: "ASSDA: Taronga Zoo chimpanzee sanctuary stainless steel mesh", url: ASSDA_TARONGA },
    ],
    cta: { heading: "Planning an aviary or enclosure?", body: "Talk to our team while your project is still on paper, when changes cost the least.", label: "Request a Consultation", to: "/contact/" },
  },
  {
    slug: "golf-barrier-netting-planning-guide",
    title: "Planning Golf Barrier Netting: Height, Mesh, and Poles",
    metaTitle: "Golf Barrier Netting Planning Guide | Nets Unlimited",
    description: "How to plan golf course and driving range barrier netting: what sets the height, choosing mesh, pole spacing and soil, and keeping the barrier unobtrusive.",
    category: "Golf & Sport",
    published: "2026-11-18",
    updated: "2026-11-26",
    readMinutes: 5,
    image: { src: golfHero, alt: "Golf containment barrier netting along a course", width: 1600, height: 1200 },
    excerpt: "Height comes from where stray balls land, mesh from the ball size, and poles from the site's soil and wind. A planning guide for courses and driving ranges.",
    intro: (
      <>
        Golf barrier netting is planned in three steps: find where stray balls actually go to set the height and length,
        choose a UV-stabilized mesh small enough to stop a golf ball, then design poles and footings for the site's soil and
        wind. This guide is for golf course managers, driving range owners, and HOAs dealing with balls leaving the course.
      </>
    ),
    takeaways: [
      "Height and length come from where stray balls land, not from a standard number.",
      "Heights vary widely by site; one public bid called for 40 ft along the sides and 60 ft at the front.",
      "Use UV-stabilized mesh sized to stop golf balls, with rope-reinforced borders.",
      "Poles and footings depend on soil and wind, so ask for soil reports early.",
    ],
    sections: [
      {
        id: "height",
        heading: "How tall does golf barrier netting need to be?",
        body: (
          <>
            <p className={p}>
              There is no single right height. It depends on where balls leave the course, how far they are traveling,
              and what is on the other side: homes, a road, or a parking lot. Start by mapping where stray balls actually
              land and how high they are when they cross the boundary.
            </p>
            <p>
              Real projects show how much heights vary. A{" "}
              <ExtLink href="https://www.bidnetdirect.com/texas/solicitations/open-bids/statewide/Barrier-netting-at-Grey-Rock-Golf-course-driving-range/906870854">public bid</ExtLink>{" "}
              for barrier netting at the Grey Rock Golf Course driving range in Texas called for netting 40 feet high along
              two sides and 60 feet high in front of the maintenance area. Your site may need more or less. Our{" "}
              <BlogLink to="/applications/sport/">golf and sports netting</BlogLink> team can help you work out the right
              height for yours.
            </p>
          </>
        ),
      },
      {
        id: "mesh",
        heading: "Which mesh stops a golf ball?",
        body: (
          <p>
            The mesh opening has to be smaller than a golf ball, and the material has to survive years of sun. Sport
            Systems Canada, for example, lists its golf barrier netting as black polyester with a 1.06 inch square mesh and
            2.1 mm twine, UV stabilized, with all four borders sewn with rope. Whatever you choose, ask for UV-stabilized
            twine and reinforced borders, since the edges take the most load. We{" "}
            <BlogLink to="/services/">fabricate barrier netting</BlogLink> to the size each site needs.
          </p>
        ),
        cta: {
          eyebrow: "Golf & Sports Barrier Netting",
          heading: "Stray balls leaving your course or range?",
          body: "We design and install golf barriers that protect golfers, homes, and roads without spoiling the view.",
          label: "See Golf & Sports Netting",
          to: "/applications/sport/",
        },
      },
      {
        id: "poles",
        heading: "How are the poles and footings designed?",
        body: (
          <p>
            A tall net acts like a sail, so wind load drives the pole and footing design. For general outdoor netting,{" "}
            Sport Systems Canada says it uses
            Class A poles between 35 and 45 feet tall, typically spaced 45 to 50 feet on center, and asks whether soil
            reports are available for the area. For a golf barrier, have the pole sizes, spacing, and footings engineered
            for your height, wind, and soil before anything is ordered.
          </p>
        ),
      },
      {
        id: "looks",
        heading: "How do you keep the barrier from spoiling the course?",
        body: (
          <p>
            A good barrier protects golfers, homeowners, roads, and structures without dominating the view. Dark netting,
            well-placed poles, and a barrier that only goes where balls actually leave the course all help it blend in.
            Nets Unlimited designs and installs <BlogLink to="/applications/sport/">golf and sports barrier netting</BlogLink>{" "}
            with the look of the course in mind.
          </p>
        ),
      },
      {
        id: "maintenance",
        heading: "What maintenance does golf netting need?",
        body: (
          <p>
            Check the netting after storms and at least once a year for tears, worn borders, loose attachment points, and
            pole condition. Small tears grow quickly in wind, so fix them early. Our team can{" "}
            <BlogLink to="/services/">inspect and repair existing barriers</BlogLink>, including ones installed by other
            companies.
          </p>
        ),
      },
    ],
    faqs: [
      { question: "Do you install golf netting near homes?", answer: "Yes. We build barriers that protect golfers, nearby homeowners, roads, and other structures while staying as unobtrusive as possible." },
      { question: "Can you replace netting on existing poles?", answer: "Often, yes, if the poles are sound and suit the new netting. We check the poles and attachments before recommending reuse." },
      { question: "Do you build batting cages and court netting too?", answer: "Yes. We also build baseball batting cages, ballpark barrier netting, and sport court containment netting." },
    ],
    sources: [
      { label: "BidNet Direct: Barrier netting at Grey Rock Golf Course driving range (public bid)", url: "https://www.bidnetdirect.com/texas/solicitations/open-bids/statewide/Barrier-netting-at-Grey-Rock-Golf-course-driving-range/906870854" },
      { label: "Sport Systems Canada: The ultimate guide to custom netting barriers", url: "https://www.sportsystemscanada.com/netting-guide/" },
    ],
    cta: { heading: "Stray balls leaving your course?", body: "Tell us about your site and we will plan a barrier that works and blends in.", label: "Request a Quote", to: "/contact/" },
  },

  // ---------------------------------------------------------------------------
  // Round 2 posts (26 November 2026). OSHA figures checked word for word
  // against 29 CFR 1926.501, 1926.502, and 1926.105 on eCFR.
  // ---------------------------------------------------------------------------
  {
    slug: "debris-netting-vs-safety-netting",
    title: "Debris Netting vs Personnel Safety Netting: What's the Difference?",
    metaTitle: "Debris Netting vs Safety Netting | Nets Unlimited",
    description: "Debris netting catches tools and materials; a personnel safety net catches people. What OSHA 1926.502 requires for safety nets, and when one system can do both.",
    category: "Safety Netting",
    published: "2026-11-26",
    readMinutes: 6,
    image: { src: fallDebrisNetting, alt: "Fall and debris netting installed along the open sides of a multi-level stairwell", width: 2360, height: 1306 },
    excerpt: "A personnel safety net is built and tested to catch a falling person. Debris netting is built to catch tools and materials. Here is how they differ and what OSHA requires.",
    intro: (
      <>
        A personnel safety net is a fall protection system: it is built, hung, and drop-tested to catch a falling person.
        Debris netting is built to catch tools, materials, and scrap, and it is not rated to catch people. The two can work
        together, but one cannot stand in for the other. This guide is for site managers, contractors, and facility owners
        deciding which net a job needs.
      </>
    ),
    takeaways: [
      "Personnel safety nets catch people. Debris netting catches objects. Debris netting is not a fall protection system.",
      "Under OSHA 1926.502(c), a personnel net hangs no more than 30 feet below the work surface and is drop-tested with a 400 lb bag of sand.",
      "A personnel net's mesh can be up to 6 inches on a side, so small debris passes straight through it.",
      "One system can do both jobs when a finer debris liner is added to a personnel net.",
    ],
    sections: [
      {
        id: "difference",
        heading: "What is the difference between debris netting and a personnel safety net?",
        body: (
          <>
            <p className={p}>
              The difference is what each net is built to catch. A personnel safety net is designed to stop a falling
              worker, so it is made from heavy rope or webbing, has a strong border rope, and has to absorb the impact of a
              body falling into it. Debris netting is designed to stop falling objects such as tools, fasteners, and
              offcuts. It usually has a much smaller mesh, but it is lighter and is not built or tested to take the load of
              a person. Nets Unlimited builds both as part of our{" "}
              <BlogLink to="/applications/protect/">safety and fall protection netting</BlogLink>.
            </p>
            <BlogTable
              head={["", "Personnel safety net", "Debris netting"]}
              rows={[
                ["Catches", "People", "Tools, materials, and scrap"],
                ["Counts as fall protection", <>Yes, when installed and tested to <ExtLink href={OSHA_1926_502}>OSHA 1926.502(c)</ExtLink></>, "No"],
                ["Mesh", "No larger than 6 in. on any side", "Much finer, sized to the smallest object"],
                ["Testing", "Drop test with a 400 lb bag of sand, or a certification record", "Not drop-tested for people"],
              ]}
            />
          </>
        ),
      },
      {
        id: "debris-for-fall-protection",
        heading: "Can debris netting be used for fall protection?",
        body: (
          <p>
            No. <ExtLink href={OSHA_1926_501}>OSHA 1926.501(b)(1)</ExtLink> lists three ways to protect a worker at an
            unprotected edge 6 feet or more above a lower level: "guardrail systems, safety net systems, or personal fall
            arrest systems." A safety net only counts when it meets the requirements in{" "}
            <ExtLink href={OSHA_1926_502}>1926.502(c)</ExtLink>, including the drop test described below. Debris netting is
            not built or tested to that standard, so it does not count as fall protection, however strong it looks. If
            workers are exposed to a fall, they need a personnel net (or one of the other two systems) in addition to any
            debris netting.
          </p>
        ),
      },
      {
        id: "osha-requirements",
        heading: "What does OSHA require for a safety net system?",
        body: (
          <>
            <p className={p}>
              For construction work, the rules are in <ExtLink href={OSHA_1926_502}>OSHA 29 CFR 1926.502(c)</ExtLink>. The
              main points are:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-5">
              <li><strong>Distance below the work surface:</strong> as close as practicable, and "in no case more than 30 feet (9.1 m) below" the level where people are working.</li>
              <li><strong>Outward extension:</strong> the net must reach out past the edge of the work surface by 8 feet if it hangs up to 5 feet below, 10 feet if it hangs 5 to 10 feet below, and 13 feet if it hangs more than 10 feet below.</li>
              <li><strong>Clearance:</strong> enough space under the net that it does not hit the surface or structures below when loaded.</li>
              <li><strong>Drop test:</strong> a 400 pound bag of sand, 30 ± 2 inches across, dropped into the net from the highest working surface (and not less than 42 inches above it). The test is done after installation, whenever the net is moved, after major repair, and every 6 months if the net stays in one place. Where a drop test is unreasonable, a competent person can prepare a certification record instead.</li>
              <li><strong>Inspection:</strong> nets must be inspected "at least once a week for wear, damage, and other deterioration," and after anything that could affect the net.</li>
              <li><strong>Mesh and borders:</strong> mesh openings no larger than 36 square inches and no longer than 6 inches on any side, with a border rope of at least 5,000 pounds breaking strength.</li>
            </ul>
            <p>
              You may also see an older OSHA rule, <ExtLink href={OSHA_1926_105}>1926.105</ExtLink>, quoted online. It calls
              for nets where workplaces are more than 25 feet above the ground or water, and also sets a 6 by 6 inch maximum
              mesh. Check with your safety officer which rule applies to your work.
            </p>
          </>
        ),
        cta: {
          eyebrow: "Safety & Fall Protection Netting",
          heading: "Need fall or debris netting for your site?",
          body: "Custom systems built to catch people, debris, or both, for indoor or outdoor use.",
          label: "See Safety Netting",
          to: "/applications/protect/",
        },
      },
      {
        id: "debris-mesh",
        heading: "What mesh size do you need for debris?",
        body: (
          <p>
            Size the mesh to the smallest object you need to stop. A personnel net can have openings up to 6 inches on a
            side, which will hold a person but let bolts, hand tools, and concrete chips fall straight through. Debris
            netting closes that gap with a much finer mesh. Start by listing what could actually fall from the work area,
            then choose a mesh that stops the smallest item on that list. Because we{" "}
            <BlogLink to="/services/">custom fabricate every net</BlogLink>, the mesh can be matched to your site.
          </p>
        ),
      },
      {
        id: "both-jobs",
        heading: "Can one system do both jobs?",
        body: (
          <>
            <p className={p}>
              Yes. A common approach is a personnel safety net with a finer debris liner attached to it, so the heavy net
              carries the load of a falling person and the liner stops small objects. The combined system still has to
              meet every personnel net requirement, including the drop test and weekly inspection.
            </p>
            <p>
              Debris that lands in the net has to be cleared too.{" "}
              <ExtLink href={OSHA_1926_502}>OSHA 1926.502(c)(6)</ExtLink> says materials, scrap, equipment, and tools that
              fall into a safety net "shall be removed as soon as possible from the net and at least before the next work
              shift." Plan who will do that, and how they will reach the net safely.
            </p>
          </>
        ),
      },
      {
        id: "our-work",
        heading: "How does Nets Unlimited build fall and debris netting?",
        body: (
          <p>
            Our fall and debris protection systems are custom made for each site and can be designed to catch people,
            debris, or both, for indoor or outdoor use. Beyond construction sites, we build secondary barriers behind
            handrails and queue lines, and our blast force protection netting is GSA approved. Our supervisors are OSHA 30
            trained, and every installer is OSHA 10 certified at a minimum. See our{" "}
            <BlogLink to="/applications/protect/">safety and fall protection netting</BlogLink>, browse the{" "}
            <BlogLink to="/gallery/protection-netting/">protection netting gallery</BlogLink>, or{" "}
            <BlogLink to="/contact/">ask for a quote</BlogLink>.
          </p>
        ),
      },
    ],
    faqs: [
      { question: "Is debris netting the same as a safety net?", answer: "No. A personnel safety net is built and tested to catch a falling person. Debris netting catches tools and materials and does not count as fall protection." },
      { question: "How far below the work surface can a safety net hang?", answer: "Under OSHA 1926.502(c), as close as practicable and no more than 30 feet below the surface where people are working." },
      { question: "How often does a safety net need to be inspected?", answer: "OSHA requires safety nets to be inspected at least once a week, and after anything that could affect the net." },
      { question: "Can you build a net that catches both people and debris?", answer: "Yes. We custom make fall and debris systems that can be designed to catch people, debris, or both, for indoor or outdoor use." },
    ],
    sources: [
      { label: "OSHA rule 29 CFR 1926.502: Fall protection systems criteria and practices (full text, Cornell LII)", url: OSHA_1926_502 },
      { label: "OSHA rule 29 CFR 1926.501: Duty to have fall protection (full text, Cornell LII)", url: OSHA_1926_501 },
      { label: "OSHA rule 29 CFR 1926.105: Safety nets (full text, Cornell LII)", url: OSHA_1926_105 },
    ],
    cta: { heading: "Need fall or debris protection?", body: "Tell us about the site and what you need to catch, and we will design a system around it.", label: "Request a Quote", to: "/contact/" },
  },
  {
    slug: "knotted-vs-knotless-netting",
    title: "Knotted vs Knotless Netting: Which Should You Choose?",
    metaTitle: "Knotted vs Knotless Netting | Nets Unlimited",
    description: "How knotted and knotless netting compare on cost, repair, feel, and strength, and which suits sports barriers, safety nets, and play.",
    category: "Materials",
    published: "2026-11-26",
    readMinutes: 5,
    image: { src: baseballBarrierNetting, alt: "Tall barrier netting on poles beside a baseball field", width: 1600, height: 1200 },
    excerpt: "Knotted netting is usually cheaper and easier to repair on site. Knotless netting is smoother to the touch. Which is stronger depends on how the net is made.",
    intro: (
      <>
        Knotted netting has a knot at every mesh crossing. Knotless netting joins the strands without knots, usually by
        twisting, braiding, or knitting them together. Knotted netting is usually cheaper and easier to repair on site;
        knotless netting is smoother, so it is gentler on hands, balls, and surfaces. Neither is always stronger. This guide
        is for buyers choosing a net for sport, safety, or play.
      </>
    ),
    takeaways: [
      "Knotted netting is usually the lower-cost option and is easier to repair on site.",
      "Knotless netting is smoother and causes less abrasion where it touches people, balls, or surfaces.",
      "Which is stronger depends on the material, the construction, and the application, not just on knots.",
      "For a safety net, the mesh must not stretch open under load, whichever type you use.",
    ],
    sections: [
      {
        id: "difference",
        heading: "What is the difference between knotted and knotless netting?",
        body: (
          <p>
            In knotted netting, each strand is tied to the next at every mesh crossing, by hand or by machine. The knots
            lock the mesh into shape and give the net a textured surface. In knotless netting, the strands are twisted,
            braided, or knitted into each other where they cross, so there is no knot. The result is a flatter, smoother
            net that is usually lighter for the same area. Our{" "}
            <BlogLink to="/services/">custom net fabrication</BlogLink> covers hand-tied rope nets and machine-knotted
            netting.
          </p>
        ),
      },
      {
        id: "stronger",
        heading: "Which is stronger?",
        body: (
          <>
            <p className={p}>
              The honest answer is that it depends. Some suppliers say knots weaken a strand; others say knotless
              crossings are the weak point. Both sides quote figures, and they rarely compare like with like. Strength
              really comes from the fiber, the twine or rope diameter, the mesh size, how well the crossings are made, and
              how the net is hung and loaded.
            </p>
            <p>
              What matters more is that the mesh holds its shape. For construction safety nets,{" "}
              <ExtLink href={OSHA_1926_502}>OSHA 1926.502(c)(7)</ExtLink> requires that "all mesh crossings shall be
              secured to prevent enlargement of the mesh opening." That applies to knotted and knotless nets alike. When
              you compare quotes, ask for the breaking strength of the actual net being offered, not a general claim about
              knots.
            </p>
          </>
        ),
      },
      {
        id: "repair",
        heading: "Which is easier to repair?",
        body: (
          <p>
            Knotted netting is usually easier to repair on site. A damaged mesh can be cut out and re-tied by hand, and the
            new knots hold the repair in place. Knotless netting is harder to patch neatly in the field, and a repair can
            look and behave differently from the rest of the net. If a net will take regular wear, such as a{" "}
            <BlogLink to="/applications/sport/">batting cage</BlogLink> or a busy{" "}
            <BlogLink to="/applications/play/">play area</BlogLink>, easy repair can matter more than the purchase price.
          </p>
        ),
      },
      {
        id: "which-use",
        heading: "Which is better for sports barriers, safety nets, and play?",
        body: (
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Sports barriers and batting cages:</strong> knotted netting is common because it is cost-effective on large areas and easy to repair. Knotless netting is sometimes chosen where balls or players rub against the net, since it is gentler on both. See our <BlogLink to="/applications/sport/">golf and sports barrier netting</BlogLink>.</li>
            <li><strong>Safety and fall protection:</strong> either can work if the finished net meets the required strength, mesh size, and testing. Choose on the specification, not the type. See our <BlogLink to="/applications/protect/">safety netting</BlogLink>.</li>
            <li><strong>Play and climbing nets:</strong> knotted rope gives children grip and footholds, and knots can be re-tied when a strand wears. Smoothness and abrasion still need checking wherever skin touches rope.</li>
            <li><strong>Decor and theming:</strong> knotted rope gives the classic nautical or jungle look; a smoother knotless net suits a cleaner, modern look. See our <BlogLink to="/applications/decorate/">architectural rope and net decor</BlogLink>.</li>
          </ul>
        ),
        cta: {
          eyebrow: "Custom Net & Rope Fabrication",
          heading: "Need a net made to your specification?",
          body: "Twine, rope, or stainless steel cable, custom built to your size and mesh, to install yourself or have our team install.",
          label: "See Our Services",
          to: "/services/",
        },
      },
      {
        id: "what-we-use",
        heading: "Which does Nets Unlimited use, and why?",
        body: (
          <p>
            Most of the rope and twine nets we make are knotted. Our hand-tied rope nets go into play structures, bridges,
            handrails, and theming, and our machine-knotted netting is used for barriers, sports containment, and nautical
            theming. Knotted construction suits this work because our crews can inspect and repair it on site for years
            after installation. If you are weighing up knotless netting for a project,{" "}
            <BlogLink to="/contact/">talk to our team</BlogLink> about the trade-offs for your site.
          </p>
        ),
      },
    ],
    faqs: [
      { question: "Is knotless netting stronger than knotted netting?", answer: "Not always. Strength depends on the fiber, the twine or rope size, the mesh, and how the crossings are made. Ask for the breaking strength of the specific net." },
      { question: "Is knotted netting cheaper?", answer: "Usually, yes, especially on large areas such as sports barriers." },
      { question: "Can you repair knotted netting without replacing the whole net?", answer: "Often, yes. Damaged meshes can be cut out and re-tied by hand on site, and we can often repair netting during an inspection." },
    ],
    sources: [
      { label: "OSHA rule 29 CFR 1926.502(c)(7): Safety net mesh crossings (full text, Cornell LII)", url: OSHA_1926_502 },
    ],
    cta: { heading: "Not sure which netting you need?", body: "Tell us what the net has to do and we will recommend the right construction.", label: "Request a Quote", to: "/contact/" },
  },
  {
    slug: "waterpark-netting-repair-or-replace",
    title: "Waterpark Rope Netting: When to Repair and When to Replace",
    metaTitle: "Waterpark Netting: Repair or Replace? | Nets Unlimited",
    description: "How to tell whether worn waterpark rope netting needs repair or full replacement, what wears it out, and how to plan replacement during the off-season.",
    category: "Waterparks",
    published: "2026-11-26",
    readMinutes: 5,
    image: { src: waterparkRopeNetting, alt: "Knotted rope netting handrail along a waterpark walkway beside a pool", width: 1600, height: 900 },
    excerpt: "Repair local damage; replace when wear is spread across the net. What wears waterpark rope out, the signs to look for, and how to plan the work for the off-season.",
    intro: (
      <>
        Repair waterpark rope netting when the damage is local, such as a few broken strands or one worn connection.
        Replace it when the wear is spread across the net: widespread fiber shedding, sagging that will not hold tension,
        or repairs that keep coming back. Planning replacement in the off-season usually costs less than an emergency
        replacement mid-season. This guide is for waterpark operations and maintenance managers.
      </>
    ),
    takeaways: [
      "Sun, pool chemicals, and guest traffic all wear rope netting, and every site wears differently.",
      "Local damage can usually be repaired; wear spread across the net is a sign it needs replacing.",
      "Fiber shedding and sag that will not hold tension are two of the clearest warning signs.",
      "A planned off-season replacement avoids closing an attraction in peak season.",
    ],
    sections: [
      {
        id: "how-long",
        heading: "How long does waterpark rope netting last?",
        body: (
          <p>
            There is no single number. Service life depends on the rope, how much sun and water the net gets, how many
            guests use it, and how well it is maintained. Two nets of the same age at the same park can be in very
            different condition. That is why regular inspection, not age alone, should decide when a net is replaced. When
            we replace old rope and net on <BlogLink to="/applications/waterpark/">waterpark attractions</BlogLink>, we use
            our NU-Line rope, which provides a service life that is far greater than traditional manila or other synthetic
            options.
          </p>
        ),
      },
      {
        id: "what-wears",
        heading: "What wears out waterpark netting?",
        body: (
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Sun:</strong> UV exposure weakens and dries out rope fibers over time, especially on nets that sit in full sun all season.</li>
            <li><strong>Pool chemicals and water:</strong> nets near pools, splash pads, and slides are wet and dry over and over, and are exposed to treated water.</li>
            <li><strong>Guest traffic:</strong> hands, feet, and bodies rub the rope every day. Wear is usually worst where guests grab, climb, or lean, such as on rope climbs and dry play elements.</li>
            <li><strong>Connections:</strong> fittings, lashings, and anchor points take the load and often wear before the net itself.</li>
          </ul>
        ),
      },
      {
        id: "repair-signs",
        heading: "What are the signs your netting needs repair?",
        body: (
          <>
            <p className={p}>
              Repair is usually the right call when the problem is in one place and the rest of the net is sound:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-5">
              <li>A few broken, cut, or frayed strands in one area</li>
              <li>One loose or worn knot, lashing, or connection</li>
              <li>A single hardware fitting or anchor point that needs replacing</li>
              <li>Local tension loss that comes back once a connection is fixed</li>
            </ul>
            <p>
              Small repairs like these can often be made during an inspection. See our{" "}
              <BlogLink to="/services/">inspection, repair, and maintenance services</BlogLink>.
            </p>
          </>
        ),
      },
      {
        id: "replace-signs",
        heading: "What are the signs it needs full replacement?",
        body: (
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Fiber shedding across the net:</strong> rope that sheds fibers or feels dry and brittle all over has lost much of its strength.</li>
            <li><strong>Sag that will not hold:</strong> if the net keeps sagging after it is re-tensioned, the rope itself has stretched or weakened.</li>
            <li><strong>Repeat repairs:</strong> when new damage appears next to last month's repair, the whole net is reaching the end of its life.</li>
            <li><strong>Worn connections everywhere:</strong> widespread wear at knots and attachment points means the system, not one spot, needs attention.</li>
            <li><strong>Looks:</strong> a faded, patched net can make an attraction look tired, even before it becomes a safety issue.</li>
          </ul>
        ),
        cta: {
          eyebrow: "Waterpark & Theme Park Netting",
          heading: "Time to replace tired rope and netting?",
          body: "We replace worn rope and net with our NU-Line rope, and can refresh older guest areas at the same time.",
          label: "See Waterpark Netting",
          to: "/applications/waterpark/",
        },
      },
      {
        id: "off-season",
        heading: "How do you plan replacement in the off-season?",
        body: (
          <>
            <p className={p}>
              Inspect at the end of the season, while any problems are still visible and fresh in the staff's minds. Use
              that inspection to decide which nets need repair and which need replacing, then get measurements and quotes
              early. Our nets are <BlogLink to="/services/">custom made to order</BlogLink>, so ordering early leaves time
              for fabrication and installation before the park reopens.
            </p>
            <p>
              A planned replacement lets you choose the timing and the materials. An emergency replacement mid-season can
              mean a closed attraction, rushed work, and higher cost. It is also a good moment to update an older guest
              area or play element rather than replace it like for like. Learn more about our{" "}
              <BlogLink to="/applications/waterpark/">waterpark and theme park netting</BlogLink>.
            </p>
          </>
        ),
      },
      {
        id: "site-survey",
        heading: "What does a site survey cover?",
        body: (
          <>
            <p className={p}>
              When our team inspects waterpark netting, we work through the same five areas every time:
            </p>
            <ol className="list-decimal pl-6 space-y-2 mb-5">
              <li><strong>Construction:</strong> was the structure built to industry standards?</li>
              <li><strong>Net condition:</strong> is the net intact, or showing signs of wear, abrasion, or UV damage?</li>
              <li><strong>Connections and anchors:</strong> are knots, terminations, fittings, and anchor points secure?</li>
              <li><strong>Tension:</strong> are tension and sag within safe limits?</li>
              <li><strong>Safety risks:</strong> is there anything that could put people at risk?</li>
            </ol>
            <p>
              After every onsite inspection, you get a written report that records what we checked, what we found, and
              what we recommend, which you can keep for your records. Small repairs can often be made during the
              inspection. Between detailed inspections, staff checks matter too:{" "}
              <ExtLink href={PLAYCORE_INSPECTIONS}>PlayCore</ExtLink> notes that high-frequency inspections are often
              performed daily or weekly and look at conditions caused by "use, weather, and/or vandalism."{" "}
              <BlogLink to="/contact/">Book a site survey</BlogLink> before you set next season's budget.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      { question: "Can you replace worn rope and netting on an existing attraction?", answer: "Yes. Nets and ropes need maintenance and replacement over time. We can replace old rope and net with our NU-Line rope, and redesign older guest areas at the same time." },
      { question: "Can you inspect netting installed by another company?", answer: "Yes. We inspect existing net structures whoever installed them, and provide a written report after every onsite inspection." },
      { question: "When is the best time to replace waterpark netting?", answer: "During the off-season. Inspect at the end of the season, then order early so the new nets can be made and installed before the park reopens." },
    ],
    sources: [
      { label: "PlayCore: Playground maintenance, the process and when to perform inspections", url: PLAYCORE_INSPECTIONS },
    ],
    cta: { heading: "Planning next season's netting work?", body: "Book an inspection now and get a written report before you set the budget.", label: "Book an Inspection", to: "/contact/" },
  },
  {
    slug: "types-of-rope-bridges",
    title: "Types of Rope Bridges for Playgrounds, Parks, and Attractions",
    metaTitle: "Types of Rope Bridges for Playgrounds | Nets Unlimited",
    description: "Stationary, suspension, moving, V-bridge, net bridge, and rope tunnel: the main types of rope bridges for playgrounds and parks, and how to choose.",
    category: "Rope Bridges",
    published: "2026-11-26",
    readMinutes: 6,
    image: { src: tropicalRopeBridge, alt: "Rope bridge with netting sides crossing through a tropical landscape", width: 1600, height: 1200 },
    excerpt: "From solid-deck bridges to wobbly suspension bridges and rope tunnels, here are the main types of rope bridges and what each one suits.",
    intro: (
      <>
        Most rope bridges fall into a few types: stationary or solid surface bridges that do not move, suspension and
        moving bridges that sway or clatter underfoot, one-way or V-bridges built from rope or netting on a cable frame,
        net bridges, and enclosed rope tunnels. The right one depends on who will cross it, how far it spans, and how much
        movement you want. This guide is for landscape architects, park planners, and attraction designers.
      </>
    ),
    takeaways: [
      "Stationary bridges suit all ages and heavy traffic; moving bridges add challenge and fun.",
      "Suspension bridges hang the deck from cables; moving bridges look similar but are not supported by cables alone.",
      "One-way and V-bridges are narrow, so plan them for one direction of traffic.",
      "Decide on users, span, anchors, and movement early, while the design is still on paper.",
    ],
    sections: [
      {
        id: "stationary",
        heading: "What is a stationary or solid surface bridge?",
        body: (
          <p>
            A stationary bridge does not move. The walking surface is usually flat and solid, with rope or netting on the
            sides. This is the easiest bridge for younger children and the most comfortable for families and heavy
            traffic. Sometimes it is simply a walking path dressed up to look like a bridge, which is a good way to add{" "}
            theming to a route without adding movement. Every{" "}
            <BlogLink to="/applications/bridge/">custom rope bridge</BlogLink> we build starts with this choice: should it
            move or not?
          </p>
        ),
      },
      {
        id: "suspension-moving",
        heading: "What is the difference between a suspension bridge and a moving bridge?",
        body: (
          <>
            <p className={p}>
              On a suspension bridge, the deck hangs below suspension cables on vertical suspenders. A moving bridge often
              looks the same and its walking path moves or clatters underfoot, but it is not supported only by suspension
              cables. Both are often called wobbly bridges.
            </p>
            <p>
              Movement is the whole point of these bridges: it makes the crossing an experience. It also means the anchors,
              cables, and connections take more dynamic load, so they need careful design and{" "}
              <BlogLink to="/services/">regular inspection</BlogLink>.
            </p>
          </>
        ),
        cta: {
          eyebrow: "Custom Rope Bridges & Tunnels",
          heading: "Planning a bridge for a park or attraction?",
          body: "We have built hundreds of bridges for zoos, theme parks, golf courses, and children's museums.",
          label: "See Rope Bridges",
          to: "/applications/bridge/",
        },
      },
      {
        id: "v-bridge",
        heading: "What is a one-way or V-bridge?",
        body: (
          <p>
            One-way and V-bridges are made by attaching rope or netting to a cable framework, sometimes with a wood
            walking surface. The sides rise in a V shape, so the crosser holds on to rope on both sides. They are usually
            one-directional, because they are not wide enough for two-way traffic. They suit adventure trails,{" "}
            ropes courses, and play routes with a clear start and finish.
          </p>
        ),
      },
      {
        id: "net-tunnel",
        heading: "What about net bridges and rope tunnels?",
        body: (
          <p>
            On a net bridge, netting forms the walking surface as well as the sides, so children climb across rather than
            walk. A rope tunnel encloses the crossing in netting on all sides, which makes it feel exciting while keeping
            children contained. Both often link play towers or platforms. See our{" "}
            <BlogLink to="/applications/play/">rope play systems</BlogLink> for tunnels, climbing nets, and other elements
            that pair well with a bridge.
          </p>
        ),
      },
      {
        id: "choose",
        heading: "How do you choose the right bridge?",
        body: (
          <>
            <ul className="list-disc pl-6 space-y-2 mb-5">
              <li><strong>Who will cross it:</strong> young children, all ages, or adults and families. This sets how much movement and challenge is right.</li>
              <li><strong>Traffic:</strong> two-way traffic needs a wider, often stationary bridge; one-way routes can use a V-bridge.</li>
              <li><strong>Span and anchors:</strong> the distance and what the bridge attaches to (towers, posts, trees, or rockwork) drive the structural design.</li>
              <li><strong>Height and side netting:</strong> how high the bridge is above the ground sets how enclosed the sides need to be.</li>
              <li><strong>Materials:</strong> rope for warmth and theming, or stainless steel mesh for a modern look. Outdoors, choose a rope built for long service life, such as our NU-Line rope.</li>
              <li><strong>Inspection:</strong> plan how the bridge will be inspected once it is open. <ExtLink href={PLAYCORE_INSPECTIONS}>PlayCore</ExtLink> describes quick checks "often performed daily or weekly" and in-depth inspections "often performed quarterly or semi-annually."</li>
            </ul>
            <p>
              For play equipment in the United States, designers commonly work to ASTM F1487 and the CPSC Public
              Playground Safety Handbook. Confirm which standards apply to your project with your designer or engineer.
              Our <BlogLink to="/services/">design and consultation</BlogLink> team can help while the bridge is still on
              paper.
            </p>
          </>
        ),
      },
      {
        id: "our-bridges",
        heading: "Who builds custom rope bridges?",
        body: (
          <p>
            Nets Unlimited has built hundreds of bridges for zoos, theme parks, golf courses, children's museums, and many
            other businesses across the United States. Because the same team designs, fabricates, and installs, the bridge
            on the drawing is the bridge that gets built. Explore our{" "}
            <BlogLink to="/applications/bridge/">custom rope bridges and tunnels</BlogLink>, or see the{" "}
            <BlogLink to="/gallery/bridges/">bridges gallery</BlogLink>.
          </p>
        ),
      },
    ],
    faqs: [
      { question: "What types of rope bridges do you build?", answer: "We build stationary or solid surface bridges, suspension and moving bridges, and one-way or V-bridges made by attaching rope or netting to a cable framework." },
      { question: "What is a wobbly bridge?", answer: "A wobbly bridge is a common name for a suspension or moving bridge, where the walking path moves or clatters underfoot." },
      { question: "Can a rope bridge handle two-way traffic?", answer: "It depends on the type. Stationary bridges can be built wide enough for two-way traffic. One-way and V-bridges are usually too narrow, so they are planned for one direction." },
    ],
    sources: [
      { label: "PlayCore: Playground maintenance, the process and when to perform inspections", url: PLAYCORE_INSPECTIONS },
    ],
    cta: { heading: "Planning a rope bridge?", body: "Share your site, span, and who will use it, and we will help you choose the right bridge.", label: "Request a Consultation", to: "/contact/" },
  },
];

export const blogPostMap: Record<string, BlogPost> = Object.fromEntries(blogPosts.map((post) => [post.slug, post]));
