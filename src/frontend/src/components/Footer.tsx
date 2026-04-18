import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, Wrench } from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Book a Repair", to: "/booking" },
  { label: "Contact", to: "/contact" },
];

const businessHours = [
  { day: "Monday – Friday", hours: "8:00 AM – 8:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 6:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 4:00 PM" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shadow-elevated">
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
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              Professional fridge and washing machine repair by Ronak. Fast,
              reliable, and 100% guaranteed.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/30">
              <span className="text-secondary font-display font-bold text-sm">
                100%
              </span>
              <span className="text-muted-foreground text-xs">
                Work Guarantee
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                    className="text-sm text-muted-foreground hover:text-secondary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-secondary" />
              Business Hours
            </h3>
            <ul className="space-y-2">
              {businessHours.map(({ day, hours }) => (
                <li key={day} className="flex justify-between gap-2 text-xs">
                  <span className="text-muted-foreground">{day}</span>
                  <span className="text-foreground font-mono font-medium">
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:9289748694"
                  data-ocid="footer.phone_link"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-smooth group"
                >
                  <Phone className="w-4 h-4 text-primary group-hover:text-secondary transition-smooth" />
                  <span className="font-mono">9289748694</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:fastfixofficials@gmail.com"
                  data-ocid="footer.email_link"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-smooth group"
                >
                  <Mail className="w-4 h-4 text-primary group-hover:text-secondary transition-smooth" />
                  <span className="break-all">fastfixofficials@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Available for home visits across the city</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <p>
            Owner: <span className="text-foreground font-semibold">Ronak</span>{" "}
            — ₹150 Visiting Charge
          </p>
        </div>
      </div>
    </footer>
  );
}
