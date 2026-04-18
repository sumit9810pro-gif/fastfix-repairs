import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Star,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Ronak",
    value: "9289748694",
    desc: "Available daily during business hours",
    href: "tel:9289748694",
    cta: "Call Now",
    color: "gradient-primary",
    ocid: "contact.phone_link",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "fastfixofficials@gmail.com",
    desc: "We reply within a few hours",
    href: "mailto:fastfixofficials@gmail.com",
    cta: "Send Email",
    color: "gradient-warm",
    ocid: "contact.email_link",
  },
  {
    icon: MapPin,
    title: "Service Area",
    value: "Home Visits Available",
    desc: "We come to your location across the city",
    href: "/booking",
    cta: "Book a Visit",
    color: "gradient-primary",
    ocid: "contact.location_link",
  },
];

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "10:00 AM – 4:00 PM" },
];

const reviews = [
  {
    name: "Suresh Kumar",
    stars: 5,
    text: "Ronak fixed my double-door fridge within 2 hours of calling. Very professional!",
    service: "Fridge Repair",
  },
  {
    name: "Priya Sharma",
    stars: 5,
    text: "Washing machine was making a terrible noise. Ronak diagnosed and fixed it same day. Highly recommend!",
    service: "Washer Repair",
  },
  {
    name: "Amit Verma",
    stars: 5,
    text: "Transparent pricing, no hidden charges. The ₹150 visit + repair cost was exactly as quoted.",
    service: "Fridge Repair",
  },
];

export default function ContactPage() {
  return (
    <Layout>
      {/* Header */}
      <section
        data-ocid="contact.header_section"
        className="py-12 bg-muted/30 border-b border-border"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/30 font-display font-semibold">
              <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
              Get In Touch
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Contact <span className="text-secondary">FastFix</span>
            </h1>
            <p className="text-muted-foreground font-body max-w-lg mx-auto text-lg">
              Reach out to Ronak directly — by phone, email, or online booking.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section
        data-ocid="contact.cards_section"
        className="py-20 bg-background"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map(
              (
                { icon: Icon, title, value, desc, href, cta, color, ocid },
                i,
              ) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  data-ocid={`contact.card.${i + 1}`}
                >
                  <Card className="h-full bg-card border-border hover:border-primary/40 hover:shadow-elevated transition-smooth text-center group">
                    <CardContent className="p-8 flex flex-col items-center">
                      <div
                        className={`w-16 h-16 rounded-2xl ${color} flex items-center justify-center mb-5 shadow-elevated group-hover:scale-110 transition-smooth`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-foreground mb-1">
                        {title}
                      </h3>
                      <p className="font-mono text-sm text-secondary font-semibold mb-2 break-all">
                        {value}
                      </p>
                      <p className="text-sm text-muted-foreground font-body mb-5 leading-relaxed">
                        {desc}
                      </p>
                      {href.startsWith("/") ? (
                        <Link to={href} data-ocid={ocid}>
                          <Button className="gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg transition-smooth">
                            {cta}
                          </Button>
                        </Link>
                      ) : (
                        <a href={href} data-ocid={ocid}>
                          <Button className="gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg transition-smooth">
                            {cta}
                          </Button>
                        </a>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ),
            )}
          </div>

          {/* Hours + About */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Business Hours */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card
                className="bg-card border-border h-full"
                data-ocid="contact.hours_card"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-elevated">
                      <Clock className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <h2 className="font-display font-bold text-xl text-foreground">
                      Business Hours
                    </h2>
                  </div>
                  <ul className="space-y-4">
                    {hours.map(({ day, time }) => (
                      <li
                        key={day}
                        className="flex items-center justify-between py-3 border-b border-border last:border-0"
                      >
                        <span className="text-muted-foreground font-body text-sm">
                          {day}
                        </span>
                        <span className="font-mono font-semibold text-foreground text-sm">
                          {time}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border">
                    <p className="text-xs text-muted-foreground font-body">
                      <strong className="text-foreground">Emergency?</strong>{" "}
                      Call Ronak directly at{" "}
                      <a
                        href="tel:9289748694"
                        className="text-secondary hover:underline font-mono"
                      >
                        9289748694
                      </a>{" "}
                      — he does his best to accommodate urgent situations.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* About Ronak */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card
                className="bg-card border-border h-full"
                data-ocid="contact.about_card"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center shadow-elevated">
                      <Wrench className="w-5 h-5 text-foreground" />
                    </div>
                    <h2 className="font-display font-bold text-xl text-foreground">
                      Meet Ronak
                    </h2>
                  </div>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-elevated flex-shrink-0">
                      <span className="font-display font-bold text-3xl text-primary-foreground">
                        R
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-foreground">
                        Ronak
                      </h3>
                      <p className="text-muted-foreground text-sm font-body">
                        Owner & Lead Technician, FastFix
                      </p>
                      <div className="flex gap-1 mt-1">
                        {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                          <Star
                            key={k}
                            className="w-3.5 h-3.5 fill-secondary text-secondary"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed mb-5">
                    With years of hands-on experience in appliance repair, Ronak
                    runs FastFix as a personal service — meaning you always deal
                    directly with the expert, not a middleman. Every repair
                    comes with his personal 100% guarantee.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-muted/50 border border-border text-center">
                      <p className="font-display font-bold text-2xl text-primary">
                        ₹150
                      </p>
                      <p className="text-xs text-muted-foreground font-body">
                        Visiting Charge
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-muted/50 border border-border text-center">
                      <p className="font-display font-bold text-2xl text-secondary">
                        100%
                      </p>
                      <p className="text-xs text-muted-foreground font-body">
                        Work Guarantee
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            data-ocid="contact.reviews_section"
          >
            <h2 className="font-display font-bold text-2xl text-foreground mb-6 text-center">
              What Customers Say
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {reviews.map(({ name, stars, text, service }, i) => (
                <Card
                  key={name}
                  className="bg-card border-border"
                  data-ocid={`contact.review.${i + 1}`}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-3">
                      {["a", "b", "c", "d", "e"].slice(0, stars).map((k) => (
                        <Star
                          key={k}
                          className="w-4 h-4 fill-secondary text-secondary"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">
                      "{text}"
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-display font-semibold text-sm text-foreground">
                        {name}
                      </span>
                      <Badge className="text-xs bg-muted/50 text-muted-foreground border-border font-body">
                        {service}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        data-ocid="contact.cta_section"
        className="py-12 bg-muted/30 border-t border-border"
      >
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-3xl text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground font-body mb-6 max-w-md mx-auto">
            Book a repair in minutes or call Ronak directly. Fast, reliable, and
            100% guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/booking" data-ocid="contact.book_repair_button">
              <Button
                size="lg"
                className="gradient-primary text-primary-foreground font-display font-bold text-base border-0 shadow-elevated hover:scale-[1.03] transition-smooth w-full sm:w-auto"
              >
                Book a Repair
              </Button>
            </Link>
            <a href="tel:9289748694" data-ocid="contact.call_button">
              <Button
                variant="outline"
                size="lg"
                className="font-display font-semibold border-border hover:border-secondary/40 transition-smooth w-full sm:w-auto"
              >
                <Phone className="mr-2 w-4 h-4" />
                9289748694
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
