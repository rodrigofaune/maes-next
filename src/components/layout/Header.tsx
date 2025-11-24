"use client";

import { useState } from "react";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useServiceTab } from "@/contexts/ServiceTabContext";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedSubmenu, setExpandedSubmenu] = useState<string | null>(null);
  const { scrollToSection } = useSmoothScroll();
  const activeSection = useScrollSpy(["section1", "section2", "section3", "section4"]);
  const { setActiveTab } = useServiceTab();

  const handleNavClick = (href: string, tabId?: string) => {
    const sectionId = href.replace("#", "");
    if (tabId) {
      setActiveTab(tabId);
    }
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileSubmenu = (itemId: string) => {
    setExpandedSubmenu(expandedSubmenu === itemId ? null : itemId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="logo">
            <a
              href="#section1"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#section1");
              }}
              className="text-xl md:text-2xl font-bold text-white hover:text-primary transition-colors"
            >
              <em>MAES</em> INGENIERIA
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");

              if (item.submenu) {
                return (
                  <div key={item.id} className="relative group">
                    <button
                      className={`px-5 py-2 text-sm font-medium transition-colors border-r border-white/10 ${
                        isActive
                          ? "text-primary"
                          : "text-white hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-72 bg-secondary/95 backdrop-blur-sm shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-white/10">
                      {item.submenu.map((subItem, idx) => (
                        <a
                          key={idx}
                          href={subItem.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(subItem.href, subItem.tabId);
                          }}
                          className="block px-5 py-4 text-sm text-white hover:bg-primary/20 hover:text-primary transition-colors first:rounded-t-lg last:rounded-b-lg border-b border-white/10 last:border-b-0"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`px-5 py-2 text-sm font-medium transition-colors ${
                    item.id !== "cotizacion" ? "border-r border-white/10" : ""
                  } ${
                    isActive
                      ? "text-primary"
                      : "text-white hover:text-primary"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              const isExpanded = expandedSubmenu === item.id;

              return (
                <div key={item.id} className="border-b border-white/10 pb-2">
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => toggleMobileSubmenu(item.id)}
                        className={`flex items-center justify-between w-full py-3 text-base font-medium transition-colors min-h-[44px] ${
                          isActive
                            ? "text-primary"
                            : "text-white hover:text-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5" />
                        ) : (
                          <ChevronDown className="w-5 h-5" />
                        )}
                      </button>
                      {isExpanded && (
                        <div className="pl-4 space-y-3 mt-2">
                          {item.submenu.map((subItem, idx) => (
                            <a
                              key={idx}
                              href={subItem.href}
                              onClick={(e) => {
                                e.preventDefault();
                                handleNavClick(subItem.href, subItem.tabId);
                              }}
                              className="block py-3 text-sm text-gray-300 hover:text-primary transition-colors min-h-[44px] flex items-center"
                            >
                              {subItem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={`block py-3 text-base font-medium transition-colors min-h-[44px] flex items-center ${
                        isActive
                          ? "text-primary"
                          : "text-white hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
