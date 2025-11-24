"use client";

import Image from "next/image";
import * as Tabs from "@radix-ui/react-tabs";
import { SERVICES } from "@/lib/constants";
import { useServiceTab } from "@/contexts/ServiceTabContext";

export function ServicesSection() {
  const { activeTab, setActiveTab } = useServiceTab();

  return (
    <section id="section2" className="py-20 bg-light scroll-mt-20">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="flex flex-col items-center gap-4">
            <div className="w-px h-16 bg-gray-300" />
            <h2 className="text-4xl md:text-5xl font-bold text-secondary px-4">
              NUESTROS SERVICIOS
            </h2>
          </div>
        </div>

        {/* Tabs */}
        <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Tab List */}
          <Tabs.List className="flex flex-wrap justify-center gap-3 mb-12 px-4">
            {SERVICES.map((service) => (
              <Tabs.Trigger
                key={service.id}
                value={service.id}
                className="px-4 md:px-6 py-3 text-sm md:text-base font-medium bg-white border-2 border-secondary text-secondary hover:bg-secondary hover:text-white transition-colors data-[state=active]:bg-secondary data-[state=active]:text-white rounded-lg shadow-sm hover:shadow-md min-h-[44px]"
              >
                {service.title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {/* Tab Content */}
          {SERVICES.map((service) => (
            <Tabs.Content key={service.id} value={service.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Image */}
                <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="space-y-4 px-4 md:px-0">
                  <h4 className="text-2xl md:text-3xl font-bold text-secondary">
                    {service.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-justify">
                    {service.description}
                  </p>
                </div>
              </div>
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
