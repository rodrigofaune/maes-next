import { SITE_CONFIG } from "@/lib/constants";
import { ContactForm } from "@/components/ui/ContactForm";

export function ContactSection() {
  return (
    <section id="section4" className="py-20 bg-light scroll-mt-20">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="flex flex-col items-center gap-4">
            <div className="w-px h-16 bg-gray-300" />
            <h2 className="text-4xl md:text-5xl font-bold text-secondary px-4">
              COTIZA CON NOSOTROS
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Contact Form */}
          <div className="px-4 md:px-0">
            <ContactForm />
          </div>

          {/* Google Maps */}
          <div className="px-4 md:px-0">
            <div className="relative w-full h-full min-h-[400px] rounded-lg overflow-hidden shadow-xl">
              <iframe
                src={SITE_CONFIG.mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "450px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MAES Ingeniería Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
