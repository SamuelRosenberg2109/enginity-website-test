// English content. Mirrors site.js (Hebrew); `id` links each page to its Hebrew twin.
export { company } from './site.js';
import { clients as heClients } from './site.js';

export const services = [
  {
    id: 'project-management', slug: 'project-management', n: '01', code: 'PROJECT MANAGEMENT',
    title: 'Project management',
    short: 'Managing the design and construction of labs, cleanrooms and production facilities — from A to Z.',
    lead: 'We manage the design and construction — or adaptation — of cleanrooms, labs, production facilities and offices for high-tech industries. We represent you before every trade and hand over a finished facility, ready to work.',
    intro: [
      'Technology projects are complex by nature. The engineers, doctors and researchers who will use the lab or cleanroom rarely know the technical and engineering requirements of its design and construction in depth.',
      'How to plan the space precisely for its purpose, which equipment it needs, how to fit it out, and how to verify after construction that everything meets the requirements — that takes one professional party who holds the whole picture.',
    ],
    steps: [
      ['Concept and requirement documents', 'Collecting all relevant information and breaking it down into milestones and defined engineering documents that get the project moving.', ['BOD', 'URS', 'BLOCK DIAGRAM']],
      ['Basic and detailed design', 'Defining the design stages and bringing in every consultant needed — safety, electrical, plumbing, HVAC and more.'],
      ['Tenders and contracting', 'Running tenders and contracting with contractors and suppliers on the client’s behalf.'],
      ['Supervision and acceptance', 'Supervising construction, representing the client before every trade, and accepting a finished facility that meets the requirements.'],
      ['Setting up maintenance', 'Helping set up the facility’s maintenance system so it keeps working after handover.'],
    ],
    faq: [
      ['When should a project manager come in?', 'As early as possible — at the definition stage. Decisions made in the URS set most of the project’s cost and schedule.'],
      ['Can you help with only part of the project?', 'Yes. You can get full support from definition to handover, or bring us in for a specific stage — writing the URS, managing design or validation.'],
      ['Who represents us before contractors and consultants?', 'We do. We run tenders and contracts on your behalf and represent you before every trade throughout the project.'],
    ],
  },
  {
    id: 'design-management', slug: 'design-management', n: '02', code: 'DESIGN MANAGEMENT',
    title: 'Design management',
    short: 'Every consultant and designer under one management — from concept to detailed design and cost estimate.',
    lead: 'Design is the heart of the project. We manage it end to end: translating your needs into engineering documents, coordinating every consultant, and following construction to make sure what was designed gets built.',
    intro: [
      'From pharma and medical cannabis to food, cultivated food and medical devices — controlled environments are critical to development and production. These companies have brilliant people, but not always the know-how to lead the engineering design of a lab, cleanroom or production facility.',
      'With more than 20 years of experience, we manage the entire design process and make sure the unique needs of your workflows are translated correctly into design and construction.',
    ],
    steps: [
      ['Concept design', 'Translating the client’s needs into engineering documents — the starting point of all design.', ['URS', 'BOD', 'PROGRAMME']],
      ['Basic and detailed design', 'All consultants’ design for the project: safety, HVAC, electrical, plumbing and more — ending with a bill of quantities and cost estimate.'],
      ['Equipment and support systems', 'Specifying and procuring equipment and machinery and adapting all support systems — including documentation, validation and regulatory compliance, from local standards to FDA and GMP.'],
      ['Construction follow-up', 'We don’t disappear when design ends: we follow construction to make sure what was designed is actually built.'],
    ],
    faq: [
      ['What does design management include?', 'Defining requirements, selecting and coordinating every consultant and designer, reviewing drawings, and producing a bill of quantities and cost estimate for construction.'],
      ['Do you plan for future expansion?', 'Yes. We design for today’s needs while leaving room to grow.'],
    ],
  },
  {
    id: 'validation', slug: 'validation', n: '03', code: 'VALIDATION',
    title: 'Validation',
    short: 'Verifying that the lab or cleanroom meets every requirement — and closing the gaps until it is fully qualified.',
    lead: 'Validation tests whether the lab, cleanroom or production facility can actually do what it was built for — over time, year after year.',
    intro: [
      'Cleanrooms and labs are tightly controlled environments, and every field and product has its own requirements — from chips to pharma, food and medicine. Construction involves tens and hundreds of details that must match the product and process specifications.',
      'Validation is the stage that confirms it all works: a series of tests after which the facility is qualified — or you know exactly what needs fixing.',
    ],
    steps: [
      ['Validation planning', 'Defining tests and acceptance criteria from the requirements set at the start of the project.', ['IQ', 'OQ', 'PQ']],
      ['Testing', 'Tests and inspections of the facility, equipment and support systems, including computerized systems.'],
      ['Closing gaps', 'When a punch list comes back, we follow the fixes and the repeat validation.'],
      ['Full qualification', 'We continue until the facility is fully qualified and ready to work.'],
    ],
    faq: [
      ['What is the difference between IQ, OQ and PQ?', 'IQ checks the system was installed to specification, OQ that it operates within the defined ranges, and PQ that it delivers the required result under real working conditions.'],
    ],
  },
  {
    id: 'engineering-services', slug: 'engineering-services', n: '04', code: 'ENGINEERING SERVICES',
    title: 'Engineering services',
    short: 'Experienced engineers for every technical need — a one-stop shop from design to maintenance.',
    lead: 'An engineering team that supports you across every aspect of the project — from defining needs to ongoing maintenance. Instead of building an in-house team of engineers, consultants and maintenance staff, you get it from us.',
    intro: [
      'Many organizations hold unique knowledge — in high-tech, medicine, food-tech or pharma. But when it comes to designing and building a lab, cleanroom or production facility, or specifying process equipment and support systems, different expertise is needed.',
      'We bring that expertise, built over years at the forefront of technology — so the solution is right, fitting and cost-effective.',
    ],
    steps: [
      ['Engineering documents', 'Specification and requirement documents, BOD, URS and the definition of the various designs.', ['BOD', 'URS']],
      ['Contractors and suppliers', 'Selecting the right contractors and suppliers.'],
      ['Supervision and management', 'Supervising and managing construction, machinery and systems.'],
      ['Ongoing support', 'Engineering support at every stage, through to maintenance.'],
    ],
    faq: [],
  },
  {
    id: 'documentation', slug: 'documentation', n: '05', code: 'DOCUMENTATION',
    title: 'Documentation',
    short: 'Precise, clear documents — the basis for sound design and control of the project.',
    lead: 'Much of a project’s success depends on how its documents are written. Precise documents create shared understanding between all parties, shorten design, and serve the facility for years.',
    intro: [
      'A document that can be read two ways is expensive — especially in cleanrooms and labs that must meet strict standards.',
      'We turn your requirements into clear engineering documents that architects, consultants and contractors then work from — and they stay with you for maintenance, audits, upgrades and expansions.',
    ],
    steps: [
      ['Defining requirements', 'Precise identification of needs with the client, converted into engineering documents.', ['BOD', 'URS', 'BLOCK DIAGRAM', 'PROGRAMME']],
      ['Design documents', 'Concept, basic and detailed design documents — for architects, consultants and contractors.'],
      ['Status and tracking', 'Status and tracking documents that run the project day to day.'],
      ['Facility records', 'Documentation for maintenance, audits, repairs and future expansion.'],
    ],
    faq: [],
  },
  {
    id: 'lab-consulting', slug: 'lab-consulting', n: '06', code: 'LAB CONSULTING',
    title: 'Lab consulting & programming',
    short: 'Translating what the lab needs into requirements, a programme and a design — fully or in stages.',
    lead: 'You know what the lab needs to do. We translate it into engineering and architectural documents — and from there, into a real building.',
    intro: [
      'Companies, start-ups, research institutes, universities and health services need labs, cleanrooms and production facilities — but usually approach the process with limited knowledge of design and construction.',
      'A lab is a controlled environment tailored to its purpose: a lab for developing a technology product is entirely different from one for biological research. We help you understand exactly what is needed — and build it.',
    ],
    steps: [
      ['Understanding the needs', 'Working closely with you to understand needs and requirements across the project.'],
      ['Programme and documents', 'Turning requirements into practical documents for every consultant and designer — electrical, plumbing, controls, safety and HVAC.', ['PROGRAMME', 'URS']],
      ['Construction supervision', 'Supervision, inspection and alignment between design and construction.'],
      ['Maintenance', 'Setting up ongoing maintenance at the end of the project.'],
    ],
    faq: [
      ['Can we get consulting for one stage only?', 'Yes. Full support is best, but focused consulting for specific stages is available.'],
    ],
  },
  {
    id: 'maintenance-management', slug: 'maintenance-management', n: '07', code: 'MAINTENANCE',
    title: 'Maintenance management',
    short: 'A maintenance system that keeps the facility running — procedures, tasks and professionals.',
    lead: 'Construction is only the beginning. To keep the lab or cleanroom serving you at its best, you need a professional, multi-disciplinary maintenance system.',
    intro: [
      'Labs, production facilities and cleanrooms are no longer only for pharma and medicine — they are part of clean-tech, food-tech, chips, software and medical devices.',
      'Proper maintenance is the key to reliable processes for years to come, and to less downtime.',
    ],
    steps: [
      ['Procedures', 'Writing procedures tailored to your development and production processes and to industry standards.'],
      ['Tasks and instructions', 'Defining every task and the operating and maintenance instructions the infrastructure needs.'],
      ['Professionals', 'Connecting you with leading professionals for maintenance and repairs.'],
    ],
    faq: [],
  },
];

export const industries = [
  { id: 'biotech', slug: 'biotech', code: 'BIO', title: 'Biotechnology', lead: 'Biological labs, R&D labs and pilot lines — with biosafety, cleanliness and material-flow requirements.',
    req: [['Biosafety', 'Biosafety levels (BSL), biological safety cabinets and pressure cascades.'], ['Flows', 'Separating the flow of people, materials and waste.'], ['Support systems', 'Purified water, gases, cooling and autoclaves.'], ['Flexibility', 'Labs that change with the research — designed to allow change.']] },
  { id: 'pharma', slug: 'pharma', code: 'PHARMA', title: 'Pharma', lead: 'Production facilities and labs that must meet GMP, local and international regulation, with full documentation.',
    req: [['GMP', 'Design to GMP and FDA requirements, including cleanliness grades and pressure cascades.'], ['Flows', 'Separate flows for raw materials, product, people and waste.'], ['Validation', 'IQ, OQ, PQ for the facility, equipment and systems.'], ['Documentation', 'Documents that stand up to regulatory audit.']] },
  { id: 'climate-tech', slug: 'climate-tech', code: 'CLIMATE', title: 'Climate tech', lead: 'R&D labs and pilot plants for climate and energy technologies — on the way from lab to production.',
    req: [['Scale-up', 'From lab to pilot, and from pilot to production.'], ['Process equipment', 'Integrating dedicated equipment and complex support systems.'], ['Safety', 'Working with hazardous materials, gases and pressure.'], ['Flexibility', 'Infrastructure that lets the process change during development.']] },
  { id: 'medical-devices', slug: 'medical-devices', code: 'MED-DEV', title: 'Medical devices', lead: 'Cleanrooms for manufacturing and assembly, R&D and test labs — in a controlled, documented environment.',
    req: [['Cleanrooms', 'ISO 14644 classification to suit the process.'], ['Quality', 'Infrastructure that supports the company’s quality system.'], ['Validation', 'Qualifying the room, equipment and processes.'], ['Flow', 'Assembly and packaging lines laid out for the right workflow.']] },
  { id: 'semiconductors', slug: 'semiconductors', code: 'SEMI', title: 'Semiconductors', lead: 'R&D labs, test rooms and pilot lines in an industry where one particle, vibration or discharge costs dearly.',
    req: [['Air cleanliness', 'ISO 14644 cleanroom classification, pressure regimes, air changes and flow.'], ['Vibration', 'Metrology equipment is vibration-sensitive — design starts with the floor and structure.'], ['Electrostatic discharge', 'Conductive floors, grounding and humidity control.'], ['Support systems', 'Ultra-pure water, process gases, dedicated exhausts and clean power.']] },
  { id: 'food-tech', slug: 'food-tech', code: 'FOOD', title: 'Food & food-tech', lead: 'R&D labs and pilot facilities for food, cultivated food and fermentation — with hygiene and food-safety requirements.',
    req: [['Hygiene', 'Materials and finishes suited to washing and cleaning.'], ['Biological processes', 'Bioreactors, fermentation and support systems.'], ['Flows', 'Separating raw materials, product and waste.'], ['Scale-up', 'Lab → pilot → production.']] },
  { id: 'defense', slug: 'defense', code: 'DEFENSE', title: 'Defense', lead: 'Labs and facilities for the defense industry — with classification, security and precision requirements.',
    req: [['Security', 'Access control, protection and zone separation.'], ['Confidentiality', 'Working to classification requirements and information-security procedures.'], ['Precision', 'Electronics, optics and test labs.'], ['Documentation', 'Meeting contractual and control requirements.']] },
  { id: 'cannabis', slug: 'cannabis', code: 'CANNABIS', title: 'Medical cannabis', lead: 'Labs and production facilities for medical cannabis, in line with Israeli regulation.',
    req: [['Regulation', 'Design to the relevant regulatory requirements.'], ['Controlled environment', 'Climate, humidity and cleanliness control.'], ['Security', 'Protection and access control.'], ['Laboratory', 'Testing and analysis labs.']] },
];

export const disciplines = ['Architecture', 'Structure', 'HVAC & ventilation', 'Cleanrooms', 'Electrical', 'Lighting', 'Plumbing & drainage', 'Industrial & medical gases', 'Purified water', 'Controls & BMS', 'Safety', 'Fire detection & suppression', 'Accessibility', 'Acoustics', 'Communications & IT', 'Security & access control', 'Environment', 'Process engineering', 'Lab equipment', 'Lab furniture', 'Regulation & GMP', 'Validation', 'Maintenance'];

export const clients = heClients.map((c) => ({ ...c, name: c.name === 'משרד הביטחון' ? 'Israel Ministry of Defense' : c.name === 'אוניברסיטת תל אביב' ? 'Tel Aviv University' : c.name }));
