"use client";

import { useState } from "react";
import { Target, Eye, ShoppingCart, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface FlipCardProps {
  icon: string;
  title: string;
  content: string;
  index: number;
}

const iconMap: Record<string, LucideIcon> = {
  Target,
  Eye,
  ShoppingCart,
};

export function FlipCard({ icon, title, content, index }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const IconComponent = iconMap[icon] || Target;

  const colorClasses = [
    "bg-gradient-to-br from-primary to-orange-600",
    "bg-gradient-to-br from-blue-500 to-blue-700",
    "bg-gradient-to-br from-purple-500 to-purple-700",
  ];

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div
      className="h-80 cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${title} card - click to flip`}
      aria-pressed={isFlipped}
    >
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 ${colorClasses[index % 3]} rounded-lg shadow-xl flex flex-col items-center justify-center p-8 text-white ring-2 ring-transparent group-focus:ring-primary group-hover:shadow-2xl transition-shadow`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <IconComponent className="w-16 h-16 mb-4" aria-hidden="true" />
          <h4 className="text-2xl font-bold mb-2">{title}</h4>
          <p className="text-xs opacity-80 text-center">Toca o pasa el cursor para ver más</p>
        </div>

        {/* Back */}
        <div
          className={`absolute inset-0 ${colorClasses[index % 3]} rounded-lg shadow-xl flex items-center justify-center p-8 text-white ring-2 ring-transparent group-focus:ring-primary`}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <p className="text-sm leading-relaxed text-justify">{content}</p>
        </div>
      </motion.div>
    </div>
  );
}
