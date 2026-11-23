import {
  CardsSection,
  DarkBand,
  FaqSection,
  FinalCta,
  InlineLink,
  IntroSection,
  LinksSection,
  ProcessSection,
  ProjectGallerySection,
  ServiceHero,
  TextSection,
} from "./ServiceDetailPage";
import { netInspectionFaqs } from "../../data/serviceFaqs";
import inspectionMaintenanceSiteCheck from "../../imports/inspection-maintenance-site-check.webp";

export default function NetInspectionMaintenance() {
  return (
    <>
      <ServiceHero
        title="Net Inspection, Repair, & Maintenance"
        subheading="Keep your nets safe, compliant, and looking good, with a written report you can keep for your records."
        cta="Book an Inspection"
        image={inspectionMaintenanceSiteCheck}
        imageAlt="Technician inspecting an installed net structure"
        imageSize={[1200, 600]}
      />

      <IntroSection
        lead="A careful inspection is one of the most important steps in making your nets and structures last."
        paragraphs={[
          <>Nets Unlimited offers inspection and quality control services for existing net structures, <InlineLink to="/services/netting-installation/">whether we built them or not</InlineLink>.</>,
          "Proper inspections need technical knowledge of the materials and methods, as well as sound judgment. Our team has over 75 years of combined experience with which to review each unique situation.",
        ]}
      />

      <CardsSection
        eyebrow="Checklist"
        heading="What Our Net Inspections Cover"
        items={[
          { title: "Construction", body: "Was the structure built to industry standards?" },
          { title: "Net condition", body: "Is the net intact, or showing signs of wear, abrasion, or UV damage?" },
          { title: "Connections and anchors", body: "Are knots, terminations, fittings, and anchor points secure?" },
          { title: "Tension", body: "Are tension and sag within safe limits?" },
          { title: "Safety risks", body: "Is there anything that could put people or animals at risk?" },
        ]}
      />

      <DarkBand
        eyebrow="Reporting"
        heading="A Written Report for Your Records"
        body="After every onsite inspection you receive a written report. It records what we checked, what we found, and what we recommend, and it is yours to keep for your records."
      />

      <TextSection
        eyebrow="Maintenance"
        heading="Repairs and Maintenance Plans"
        paragraphs={[
          <>If any netting needs <InlineLink to="/services/custom-net-fabrication/">repair</InlineLink>, we can fix it during the inspection or schedule the work separately. For sites that need regular checks, such as zoos, waterparks, and play areas, our maintenance plans keep inspections and repairs on a set schedule so nothing is missed.</>,
        ]}
      />

      <LinksSection
        heading="Who We Inspect For"
        items={[
          { label: "Zoos and aquariums", to: "/applications/zoo/" },
          { label: "Waterparks and theme parks", to: "/applications/waterpark/" },
          { label: "Playgrounds, schools, and play centers", to: "/applications/play/" },
          { label: "Golf courses and sports facilities", to: "/applications/sport/" },
          { label: "Commercial buildings with safety or debris netting", to: "/applications/protect/" },
        ]}
      />

      <ProcessSection
        heading="How an Inspection Works"
        steps={[
          { title: "Book", body: "Tell us what you have and when it was installed." },
          { title: "Onsite inspection", body: "Our team inspects every net, connection, and anchor." },
          { title: "Report", body: "You receive a written report with findings and recommendations." },
          { title: "Repair or plan", body: "We carry out any repairs or set up a maintenance plan." },
        ]}
      />

      <ProjectGallerySection
        heading="Structures We Keep in Service"
        intro="Zoo habitats, waterslide barriers, play nets, and handrails all see daily wear. These are the kinds of structures our inspections and maintenance plans keep safe."
        photos={[
          { src: "/images/zoos/zoo25.webp", alt: "Large netted zoo habitat with walkways and mature trees", label: "Zoo habitat", to: "/gallery/zoos/" },
          { src: "/images/protection-netting/protection15.webp", alt: "Secondary barrier netting along a waterslide", label: "Waterslide barrier", to: "/gallery/protection-netting/" },
          { src: "/images/play-elements/play18.webp", alt: "Children playing on a rope spiderweb net", label: "Play net", to: "/gallery/play-elements/" },
          { src: "/images/handrails/rs=w_2560 (31).webp", alt: "Rope handrail along a waterpark pool deck", label: "Waterpark handrail", to: "/gallery/handrails/" },
          { src: "/images/protection-netting/protection14.webp", alt: "Protective netting around an animal yard and keeper building", label: "Animal yard barrier", to: "/gallery/protection-netting/" },
          { src: "/images/zoos/zoo41.webp", alt: "Curved mesh walkway enclosure at a zoo", label: "Mesh walkway", to: "/gallery/zoos/" },
        ]}
      />

      <FaqSection tone="light" heading="Net Inspection FAQs" items={netInspectionFaqs} />

      <FinalCta heading="Is It Time for an Inspection?" body="Book an inspection and get a clear, written picture of the condition of your nets." />
    </>
  );
}
