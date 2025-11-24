import { ABOUT_CONTENT } from "@/lib/constants";
import { VideoModal } from "@/components/ui/VideoModal";

export function AboutSection() {
  return (
    <section id="section3" className="py-20 bg-secondary text-white scroll-mt-20">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 px-4 md:px-0">
            <span className="text-primary text-lg font-medium">
              {ABOUT_CONTENT.subtitle}
            </span>
            <h4 className="text-3xl md:text-4xl font-bold">
              <em className="not-italic text-primary">
                {ABOUT_CONTENT.title.split(" ")[0]}
              </em>{" "}
              {ABOUT_CONTENT.title.split(" ").slice(1).join(" ")}
            </h4>

            {ABOUT_CONTENT.description.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed text-gray-300">
                {paragraph}
              </p>
            ))}

            <ul className="space-y-2 pl-4">
              {ABOUT_CONTENT.points.map((point, idx) => (
                <li key={idx} className="text-gray-300 list-disc">
                  {point}
                </li>
              ))}
            </ul>

            {ABOUT_CONTENT.closing.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed text-gray-300">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Right Content - Video */}
          <div className="px-4 md:px-0">
            <VideoModal
              videoSrc={ABOUT_CONTENT.videoSrc}
              thumbnailSrc={ABOUT_CONTENT.videoThumbnail}
              title={ABOUT_CONTENT.videoTitle}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
