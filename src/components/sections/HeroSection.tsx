import { HERO_CONTENT } from "@/lib/constants";

export function HeroSection() {
  return (
    <section
      id="section1"
      className="relative min-h-screen flex items-center justify-center overflow-hidden scroll-mt-20"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={HERO_CONTENT.videoSrc} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <h6 className="text-white text-lg md:text-xl mb-6 font-light">
            {HERO_CONTENT.subtitle}
          </h6>
          <h2 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold px-4">
            <em className="not-italic text-primary">{HERO_CONTENT.title.split(" ")[0]}</em>{" "}
            {HERO_CONTENT.title.split(" ").slice(1).join(" ")}
          </h2>
        </div>
      </div>
    </section>
  );
}
