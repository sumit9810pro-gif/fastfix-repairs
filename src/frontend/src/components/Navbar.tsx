import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useRouter } from "@tanstack/react-router";
import { Menu, Phone, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Book a Repair", to: "/booking" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      data-ocid="navbar"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-elevated"
          : "bg-transparent",
      )}
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="navbar.logo_link"
          >
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shadow-elevated group-hover:scale-105 transition-smooth">
              <Wrench className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-xl text-foreground">
                Fast<span className="text-secondary">Fix</span>
              </span>
              <span className="text-[10px] text-muted-foreground font-body tracking-wide">
                Appliance Repair
              </span>
            </div>
          </Link>

          {/* Owner badge - desktop */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-muted/50 text-xs text-muted-foreground">
            <span className="font-body">Owner:</span>
            <span className="font-display font-semibold text-foreground">
              Ronak
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={`navbar.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                  currentPath === link.to
                    ? "text-secondary bg-secondary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:9289748694"
              data-ocid="navbar.phone_link"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary transition-smooth"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="font-mono">9289748694</span>
            </a>
            <Link to="/booking">
              <Button
                data-ocid="navbar.book_now_button"
                size="sm"
                className="gradient-primary text-primary-foreground font-display font-semibold shadow-elevated hover:shadow-lg hover:scale-[1.03] transition-smooth border-0"
              >
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted/60 transition-smooth"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="navbar.mobile_menu_toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          data-ocid="navbar.mobile_menu"
          className="md:hidden bg-card/98 backdrop-blur-md border-b border-border shadow-elevated"
        >
          <div className="container px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                data-ocid={`navbar.mobile_${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                className={cn(
                  "px-4 py-3 rounded-lg text-sm font-display font-medium transition-smooth",
                  currentPath === link.to
                    ? "text-secondary bg-secondary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:9289748694"
              data-ocid="navbar.mobile_phone_link"
              className="flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground hover:text-secondary transition-smooth"
            >
              <Phone className="w-4 h-4" />
              <span className="font-mono">9289748694</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
