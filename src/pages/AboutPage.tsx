import { Handshake, Ruler, Wrench, Zap } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onExploreProducts: () => void;
  onContact: () => void;
}

const COMPANY_VALUES = [
  {
    title: 'Power',
    description:
      'Equipment selected to handle continuous industrial workloads without compromise.',
    Icon: Zap,
  },
  {
    title: 'Precision',
    description:
      'Consistent tolerances, accurate model documentation, and clean specification clarity.',
    Icon: Ruler,
  },
  {
    title: 'Performance',
    description:
      'Dependable operation across construction, metalworking, and workshop environments.',
    Icon: Wrench,
  },
  {
    title: 'Accountability',
    description:
      'Direct, responsive enquiry support from initial product selection to delivery.',
    Icon: Handshake,
  },
];

const FACILITY_GALLERY = [
  {
    title: 'Precision Manufacturing & Inspection',
    caption:
      'Machined metal gear housings and tolerances verified across every batch.',
    image: IMAGES.qualityWorkshop,
    alt: 'Engineer inspecting machined metal power tool housing inside a CNC manufacturing workshop',
  },
  {
    title: 'Active Fabrication & Jobsite Testing',
    caption:
      'Tools evaluated under real grinding, cutting, and structural steel workloads.',
    image: IMAGES.heroAction,
    alt: 'Professional fabricator using an industrial angle grinder with steel sparks in a workshop',
  },
  {
    title: 'Stocked Equipment & Workbench Systems',
    caption:
      'Complete power tool kits, blades, and workshop consumables ready for dispatch.',
    image: IMAGES.workbenchTools,
    alt: 'Lineup of industrial power tools arranged on a brushed-steel workbench',
  },
];

export function AboutPage({ onExploreProducts, onContact }: AboutPageProps) {
  return (
    <div className="bg-light-surface flex-1">
      {/* Company Introduction */}
      <section className="bg-light-surface py-16 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-label text-label-md text-light-primary uppercase">
              About ToolForge
            </p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Power. Precision. Performance.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              ToolForge supplies industrial power tools, hardware, and
              workshop equipment built for contractors, fabrication facilities,
              and technical maintenance teams.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Our catalogue brings together drilling machines, angle grinders,
              rotary and demolition hammers, impact wrenches, circular saws,
              welding units, and precision accessories so teams can source
              dependable equipment with clear specifications and direct support.
            </p>
            <div className="pt-gutter-sm">
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreProducts();
                }}
                className="inline-flex items-center justify-center px-gutter-xl py-3 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <span className="font-label text-label-lg">
                  Explore Products
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-brand-black border border-light-outline-variant rounded-md overflow-hidden aspect-[16/10]">
              <SafeImage
                src={IMAGES.aboutWorkshop}
                alt="Precision industrial power tools organized on steel shelving"
                fit="cover"
                priority
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workshops, Manufacturing & Equipment Gallery */}
      <section className="bg-light-surface-container-low py-section border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
              Operations &amp; Facilities
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Workshops &amp; Industrial Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {FACILITY_GALLERY.map((item) => (
              <article
                key={item.title}
                className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-brand-black border-b border-light-outline-variant">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fit="cover"
                    className="w-full h-full"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="bg-light-surface py-section border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
              Operating Principles
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Company Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {COMPANY_VALUES.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <Icon
                  className="w-6 h-6 text-light-primary"
                  aria-hidden="true"
                />
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product-Quality Focus */}
      <section className="bg-brand-black text-brand-white py-section">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="font-label text-label-md text-dark-primary uppercase">
              Quality Focus
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-brand-white">
              Built for Demanding Work Environments
            </h2>
            <p className="font-body text-body-md text-neutral-80 max-w-prose">
              Every machine and accessory in the ToolForge catalogue is
              curated for structural durability, spare-part availability, and
              safe operation on active jobsites.
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <a
              href="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                onContact();
              }}
              className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange"
            >
              <span className="font-label text-label-lg">Contact Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
