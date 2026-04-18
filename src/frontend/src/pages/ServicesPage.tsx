import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Settings,
  Thermometer,
  Waves,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    id: "fridge",
    icon: Thermometer,
    title: "Fridge Repair",
    tagline: "All refrigerator models serviced",
    price: "₹150",
    priceLabel: "Visiting Charge",
    color: "from-primary to-accent",
    features: [
      "Cooling not working",
      "Compressor issues",
      "Water leakage",
      "Noisy operation",
      "Door seal replacement",
      "Thermostat repair",
      "Ice maker problems",
      "Frost-free issues",
    ],
    cta: "Book Fridge Repair",
  },
  {
    id: "washer",
    icon: Waves,
    title: "Washing Machine Repair",
    tagline: "Top-load, Front-load & Semi-automatic",
    price: "₹150",
    priceLabel: "Visiting Charge",
    color: "from-secondary to-amber-400",
    features: [
      "Not spinning",
      "Water drainage issues",
      "Motor problems",
      "Drum bearing failure",
      "Control board repair",
      "Belt replacement",
      "Vibration & noise",
      "Water not filling",
    ],
    cta: "Book Washer Repair",
  },
];

const process = [
  {
    icon: AlertCircle,
    step: "01",
    title: "Describe Problem",
    desc: "Tell us what's wrong with your appliance.",
  },
  {
    icon: Settings,
    step: "02",
    title: "We Visit",
    desc: "Ronak comes to your home for ₹150 diagnosis visit.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Expert Repair",
    desc: "Problem diagnosed and fixed on the spot, usually same-day.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Guaranteed",
    desc: "Work is 100% guaranteed — your satisfaction is our priority.",
  },
];

export default function ServicesPage() {
  return (
    <Layout>
      {/* Header */}
      <section
        data-ocid="services.header_section"
        className="py-16 bg-muted/30 border-b border-border"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border border-primary/30 font-display font-semibold">
              <Zap className="w-3.5 h-3.5 mr-1.5" />
              Expert Repairs
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
              Our <span className="text-secondary">Services</span>
            </h1>
            <p className="text-muted-foreground font-body max-w-xl mx-auto text-lg">
              Specialist repair for the two appliances you depend on every day —
              fridges and washing machines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Cards */}
      <section
        data-ocid="services.cards_section"
        className="py-20 bg-background"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map(
              (
                {
                  id,
                  icon: Icon,
                  title,
                  tagline,
                  price,
                  priceLabel,
                  color,
                  features,
                  cta,
                },
                i,
              ) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  data-ocid={`services.card.${i + 1}`}
                >
                  <Card className="h-full bg-card border-border hover:border-primary/40 hover:shadow-elevated transition-smooth overflow-hidden">
                    <div className={`h-2 bg-gradient-to-r ${color}`} />
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-elevated flex-shrink-0`}
                        >
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h2 className="font-display font-bold text-2xl text-foreground">
                            {title}
                          </h2>
                          <p className="text-muted-foreground text-sm font-body mt-1">
                            {tagline}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-baseline gap-1.5 mb-6 p-4 rounded-xl bg-muted/50 border border-border">
                        <span className="font-display font-bold text-3xl text-secondary">
                          {price}
                        </span>
                        <span className="text-muted-foreground text-sm font-body">
                          {priceLabel}
                        </span>
                      </div>

                      <ul className="grid grid-cols-2 gap-2 mb-8">
                        {features.map((f) => (
                          <li
                            key={f}
                            className="flex items-center gap-2 text-sm text-muted-foreground font-body"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>

                      <Link
                        to="/booking"
                        data-ocid={`services.book_button.${i + 1}`}
                      >
                        <Button className="w-full gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg hover:scale-[1.02] transition-smooth">
                          {cta}
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        data-ocid="services.process_section"
        className="py-20 bg-muted/30"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              From booking to fixed appliance in 4 simple steps.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map(({ icon: Icon, step, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`services.step.${i + 1}`}
                className="text-center"
              >
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shadow-elevated">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-secondary-foreground font-display font-bold text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
