import type { Product } from './catalog';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'types-of-power-tools',
    question: 'What are the different types of industrial power tools?',
    answer:
      'Industrial power tools cover drilling, grinding, breaking, cutting, fastening, and welding tasks. Core workshop categories include corded rotary drilling machines, SDS-Plus impact drills, SDS-Max demolition hammers, 125 mm angle grinders, circular saws, high-torque impact wrenches, cordless electric screwdrivers, IGBT inverter arc welders, and carbide accessories.',
  },
  {
    id: 'heavy-duty-drilling-machine',
    question: 'Which drilling machine is suitable for heavy-duty work?',
    answer:
      'For continuous structural steel and fabrication drilling, choose a corded industrial drilling machine with a die-cast metal gearbox, 13 mm keyed steel chuck, and variable speed control—such as the KRONOS PT-DRL-850X (850 W). For dense concrete and anchor holes, step up to an SDS-Plus rotary hammer like the PT-RH-2600 (900 W, 3.2 J).',
  },
  {
    id: 'impact-vs-rotary-drill',
    question: 'What is the difference between an impact drill and a rotary drill?',
    answer:
      'A rotary drill uses pure rotational torque for clean holes in steel, aluminum, timber, and sheet stock. An impact or rotary hammer drill adds rapid axial blows behind the bit so masonry and reinforced concrete fracture quickly with less operator push force.',
  },
  {
    id: 'angle-grinder-uses',
    question: 'What is an angle grinder used for?',
    answer:
      'Professional angle grinders are used for metal cutting, weld seam grinding, edge beveling, deburring, rust removal, and surface preparation. Pairing a 125 mm M14 grinder such as the FORGEWORK PT-AG-125PRO with the right abrasive cutting disc or grinding wheel handles continuous steel fabrication work.',
  },
  {
    id: 'select-right-power-tool',
    question: 'How do I select the right power tool?',
    answer:
      'Match the tool to the primary material, duty cycle, and power source. Check rated input power (watts or torque in Nm), chuck or arbor size, speed range, net weight for overhead or shift use, and voltage compatibility (220–240 V / 50–60 Hz or 12 V Li-Ion). Use the product enquiry form if you need help comparing models.',
  },
  {
    id: 'required-accessories',
    question: 'What accessories are required for power tools?',
    answer:
      'Essential consumables include carbide-tipped circular saw blades (150–190 mm), thin abrasive cutting discs and grinding wheels (115–125 mm), cobalt- or titanium-coated twist drill bits, SDS-Plus/SDS-Max concrete bits and chisels, and hardened 1/4-inch hex driver bits. Standard arbors let kits like the PT-ACC-42S serve multiple workshop machines.',
  },
  {
    id: 'maintenance-tips',
    question: 'How should industrial power tools be maintained?',
    answer:
      'Keep cooling vents free of metal filings and concrete dust with dry compressed air, inspect power cords and wheel guards before every shift, wipe steel chucks and tool holders lightly after use, replace worn abrasive discs or dull blades immediately, and store machines in dry conditions away from moisture.',
  },
];

export function getProductFaqs(product: Product): FaqItem[] {
  const powerSpec = product.specs[1];
  const weightSpec = product.specs.find((s) =>
    s.label.toLowerCase().includes('weight'),
  );
  const voltageSpec = product.specs.find((s) =>
    s.label.toLowerCase().includes('voltage'),
  );

  return [
    {
      id: `${product.model}-application`,
      question: `What tasks is the ${product.model} designed for?`,
      answer: `${product.name} (${product.model} by ${product.brand}) is built for ${product.applicationTitle.toLowerCase()}. ${product.applicationNote}`,
    },
    {
      id: `${product.model}-specs`,
      question: `What are the key specifications of the ${product.name} (${product.model})?`,
      answer: `Key ratings include ${product.keySpecSummary}${
        powerSpec ? `, ${powerSpec.label}: ${powerSpec.value}` : ''
      }${voltageSpec ? `, ${voltageSpec.label}: ${voltageSpec.value}` : ''}${
        weightSpec ? `, and net weight of ${weightSpec.value}` : ''
      }. Review the Technical Specifications table above for full reference data.`,
    },
    {
      id: `${product.model}-quote`,
      question: `How can I request a quote or compatible accessories for ${product.model}?`,
      answer: `Select "Enquire About This Product" on this page to pre-fill model ${product.model} in our Contact Us form, and specify your required quantity and accessory kits (such as carbide blades, cutting discs, or drill bits).`,
    },
  ];
}
