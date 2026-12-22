import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, X } from 'lucide-react';
import { CONTACT_DETAILS, IMAGES, type Product } from '../data/catalog';
import { SafeImage } from '../components/SafeImage';

interface StoredEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  productModel?: string;
  submittedAt: string;
}

interface ContactPageProps {
  enquiryProduct: Product | null;
  onClearEnquiryProduct: () => void;
}

const STORAGE_KEY = 'toolforge_enquiries_v1';
const LEGACY_STORAGE_KEY = 'perfect_tools_enquiries_v1';

function loadEnquiries(): StoredEnquiry[] {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactPage({
  enquiryProduct,
  onClearEnquiryProduct,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<StoredEnquiry[]>(() =>
    loadEnquiries(),
  );

  useEffect(() => {
    if (enquiryProduct) {
      setMessage(
        `Please share pricing and availability for ${enquiryProduct.name} (${enquiryProduct.model} by ${enquiryProduct.brand}).`,
      );
      setSubmittedRef(null);
    }
  }, [enquiryProduct]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const refNumber = `PT-${String(1040 + enquiries.length + 1)}`;
    const newEntry: StoredEnquiry = {
      id: refNumber,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
      productModel: enquiryProduct?.model,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newEntry, ...enquiries].slice(0, 10);
    setEnquiries(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors in restricted frames
    }

    setSubmittedRef(refNumber);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    onClearEnquiryProduct();
  };

  return (
    <div className="bg-light-surface-container-low flex-1">
      {/* Page Header */}
      <section className="bg-light-surface border-b border-light-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
            Direct Sales &amp; Support
          </p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Contact Us
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-xs">
            Submit a product enquiry or reach our industrial equipment desk
            using the contact details below.
          </p>
        </div>
      </section>

      {/* Contact Info + Enquiry Form */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Contact Information Card */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-brand-black text-brand-white border border-neutral-20 rounded-md overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-neutral-20 relative">
                <SafeImage
                  src={IMAGES.workbenchTools}
                  alt="ToolForge industrial equipment desk and brushed-steel workbench"
                  fit="cover"
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-brand-black/20 to-transparent" />
              </div>

              <div className="p-gutter-xl flex flex-col gap-gutter-lg">
                <div>
                  <h2 className="font-headline text-headline-md text-brand-white">
                    Contact Information
                  </h2>
                  <p className="font-body text-body-sm text-neutral-80 mt-gutter-xs">
                    Reach our commercial sales and technical specification team
                    for orders, lead times, and spare-parts support.
                  </p>
                </div>

              <div className="flex flex-col gap-gutter-md border-t border-neutral-20 pt-gutter-lg">
                <div className="flex items-start gap-gutter-md">
                  <Phone
                    className="w-5 h-5 text-brand-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-md text-neutral-70 uppercase">
                      Phone Number
                    </p>
                    <a
                      href={`tel:${CONTACT_DETAILS.phone.replace(/[^\d+]/g, '')}`}
                      className="font-body text-body-md text-brand-white hover:underline tabular-nums"
                    >
                      {CONTACT_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <Mail
                    className="w-5 h-5 text-brand-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-md text-neutral-70 uppercase">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${CONTACT_DETAILS.email}`}
                      className="font-body text-body-md text-brand-white hover:underline"
                    >
                      {CONTACT_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md">
                  <MapPin
                    className="w-5 h-5 text-brand-orange shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-label text-label-md text-neutral-70 uppercase">
                      Business Address
                    </p>
                    <p className="font-body text-body-md text-brand-white">
                      {CONTACT_DETAILS.address}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {enquiries.length > 0 && (
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-md text-light-on-surface uppercase">
                  Recent Enquiries
                </h3>
                <ul className="divide-y divide-light-outline-variant">
                  {enquiries.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="py-2.5 flex flex-col gap-0.5 text-body-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-md text-light-primary tabular-nums">
                          {item.id}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {item.submittedAt}
                        </span>
                      </div>
                      <span className="font-body text-body-sm text-light-on-surface truncate">
                        {item.productModel
                          ? `${item.productModel} — ${item.name}`
                          : item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl">
            <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
              Product Enquiry Form
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mb-gutter-lg">
              Include the product name or model number in your message for
              faster quotation.
            </p>

            {enquiryProduct && (
              <div className="mb-gutter-lg flex items-center justify-between gap-gutter-md rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-3">
                <div className="font-body text-body-sm text-light-on-surface">
                  Enquiring about{' '}
                  <span className="font-semibold">{enquiryProduct.name}</span>{' '}
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    ({enquiryProduct.model})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClearEnquiryProduct}
                  aria-label="Clear selected product"
                  className="text-light-on-surface-variant hover:text-light-on-surface cursor-pointer p-1"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    Phone
                  </span>
                  <input
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Email
                </span>
                <input
                  type="email"
                  inputMode="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Message
                </span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify the tool model number, quantity, or technical question..."
                  className="w-full rounded border border-light-outline-variant bg-light-surface px-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-gutter-xl py-3 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
                  <span className="font-label text-label-lg">Send Enquiry</span>
                </button>

                {submittedRef && (
                  <div
                    role="status"
                    className="inline-flex items-center gap-gutter-xs font-label text-body-sm text-light-primary"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Enquiry {submittedRef} recorded. Our team will respond
                      shortly.
                    </span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Enquiry Guidance & Helpful Links */}
      <section className="bg-light-surface border-t border-light-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              What to Include in Your Quote Request
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
              Share the model number (for example, PT-DRL-850X or PT-AG-125PRO),
              required quantity, primary material being worked, and preferred
              voltage or accessory kits so our desk can answer accurately on the
              first reply.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Spare Parts &amp; Consumable Matching
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
              If you are sourcing replacement carbide saw blades, thin abrasive
              cutting discs, cobalt twist drill bits, or SDS-Plus and SDS-Max
              chisels, note the bore diameter or spindle thread on your existing
              machine to confirm compatibility.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Explore Before You Enquire
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
              Compare technical specifications in our{' '}
              <a
                href="/products"
                className="text-light-primary font-label hover:underline"
              >
                Products Catalogue
              </a>{' '}
              or read practical buying checklists, maintenance schedules, and
              safety guides inside the{' '}
              <a
                href="/blog"
                className="text-light-primary font-label hover:underline"
              >
                ToolForge Knowledge Hub
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
