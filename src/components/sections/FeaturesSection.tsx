import { FEATURES } from "@/lib/constants";
import { FlipCard } from "@/components/ui/FlipCard";

export function FeaturesSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {FEATURES.map((feature, index) => (
            <FlipCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              content={feature.content}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
