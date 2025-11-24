import { FOOTER_TEXT } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className="text-center">
          <p className="text-white text-sm">{FOOTER_TEXT}</p>
        </div>
      </div>
    </footer>
  );
}
