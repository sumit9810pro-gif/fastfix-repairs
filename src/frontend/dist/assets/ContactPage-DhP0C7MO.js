import { j as jsxRuntimeExports, L as Link } from "./index-BK03mgg8.js";
import { d as createLucideIcon, L as Layout, m as motion, B as Badge, P as Phone, M as Mail, h as MapPin, b as Card, c as CardContent, a as Button, C as Clock, W as Wrench } from "./proxy-CW9Oqwri.js";
import { S as Star } from "./star-xt4sVhyV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
const contactInfo = [
  {
    icon: Phone,
    title: "Call Ronak",
    value: "9289748694",
    desc: "Available daily during business hours",
    href: "tel:9289748694",
    cta: "Call Now",
    color: "gradient-primary",
    ocid: "contact.phone_link"
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "fastfixofficials@gmail.com",
    desc: "We reply within a few hours",
    href: "mailto:fastfixofficials@gmail.com",
    cta: "Send Email",
    color: "gradient-warm",
    ocid: "contact.email_link"
  },
  {
    icon: MapPin,
    title: "Service Area",
    value: "Home Visits Available",
    desc: "We come to your location across the city",
    href: "/booking",
    cta: "Book a Visit",
    color: "gradient-primary",
    ocid: "contact.location_link"
  }
];
const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
  { day: "Sunday", time: "10:00 AM – 4:00 PM" }
];
const reviews = [
  {
    name: "Suresh Kumar",
    stars: 5,
    text: "Ronak fixed my double-door fridge within 2 hours of calling. Very professional!",
    service: "Fridge Repair"
  },
  {
    name: "Priya Sharma",
    stars: 5,
    text: "Washing machine was making a terrible noise. Ronak diagnosed and fixed it same day. Highly recommend!",
    service: "Washer Repair"
  },
  {
    name: "Amit Verma",
    stars: 5,
    text: "Transparent pricing, no hidden charges. The ₹150 visit + repair cost was exactly as quoted.",
    service: "Fridge Repair"
  }
];
function ContactPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "contact.header_section",
        className: "py-12 bg-muted/30 border-b border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mb-4 bg-primary/10 text-primary border border-primary/30 font-display font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3.5 h-3.5 mr-1.5" }),
                "Get In Touch"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl sm:text-5xl text-foreground mb-4", children: [
                "Contact ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "FastFix" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-lg mx-auto text-lg", children: "Reach out to Ronak directly — by phone, email, or online booking." })
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "contact.cards_section",
        className: "py-20 bg-background",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6 mb-16", children: contactInfo.map(
            ({ icon: Icon, title, value, desc, href, cta, color, ocid }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { duration: 0.5, delay: i * 0.1 },
                "data-ocid": `contact.card.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "h-full bg-card border-border hover:border-primary/40 hover:shadow-elevated transition-smooth text-center group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 flex flex-col items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-16 h-16 rounded-2xl ${color} flex items-center justify-center mb-5 shadow-elevated group-hover:scale-110 transition-smooth`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-8 h-8 text-white" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground mb-1", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-sm text-secondary font-semibold mb-2 break-all", children: value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mb-5 leading-relaxed", children: desc }),
                  href.startsWith("/") ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg transition-smooth", children: cta }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href, "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg transition-smooth", children: cta }) })
                ] }) })
              },
              title
            )
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-8 mb-16", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: -20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.5 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "bg-card border-border h-full",
                    "data-ocid": "contact.hours_card",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5 text-primary-foreground" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Business Hours" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-4", children: hours.map(({ day, time }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "li",
                        {
                          className: "flex items-center justify-between py-3 border-b border-border last:border-0",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-body text-sm", children: day }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground text-sm", children: time })
                          ]
                        },
                        day
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 p-4 rounded-xl bg-muted/50 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Emergency?" }),
                        " ",
                        "Call Ronak directly at",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "a",
                          {
                            href: "tel:9289748694",
                            className: "text-secondary hover:underline font-mono",
                            children: "9289748694"
                          }
                        ),
                        " ",
                        "— he does his best to accommodate urgent situations."
                      ] }) })
                    ] })
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 20 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.5 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "bg-card border-border h-full",
                    "data-ocid": "contact.about_card",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-warm flex items-center justify-center shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { className: "w-5 h-5 text-foreground" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Meet Ronak" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-6", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center shadow-elevated flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-3xl text-primary-foreground", children: "R" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Ronak" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body", children: "Owner & Lead Technician, FastFix" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mt-1", children: ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Star,
                            {
                              className: "w-3.5 h-3.5 fill-secondary text-secondary"
                            },
                            k
                          )) })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm leading-relaxed mb-5", children: "With years of hands-on experience in appliance repair, Ronak runs FastFix as a personal service — meaning you always deal directly with the expert, not a middleman. Every repair comes with his personal 100% guarantee." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl bg-muted/50 border border-border text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-primary", children: "₹150" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Visiting Charge" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl bg-muted/50 border border-border text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-secondary", children: "100%" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Work Guarantee" })
                        ] })
                      ] })
                    ] })
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              "data-ocid": "contact.reviews_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-6 text-center", children: "What Customers Say" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-3 gap-6", children: reviews.map(({ name, stars, text, service }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Card,
                  {
                    className: "bg-card border-border",
                    "data-ocid": `contact.review.${i + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-3", children: ["a", "b", "c", "d", "e"].slice(0, stars).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Star,
                        {
                          className: "w-4 h-4 fill-secondary text-secondary"
                        },
                        k
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body leading-relaxed mb-4", children: [
                        '"',
                        text,
                        '"'
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground", children: name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "text-xs bg-muted/50 text-muted-foreground border-border font-body", children: service })
                      ] })
                    ] })
                  },
                  name
                )) })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "contact.cta_section",
        className: "py-12 bg-muted/30 border-t border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl mx-auto px-4 sm:px-6 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl text-foreground mb-4", children: "Ready to Get Started?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mb-6 max-w-md mx-auto", children: "Book a repair in minutes or call Ronak directly. Fast, reliable, and 100% guaranteed." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/booking", "data-ocid": "contact.book_repair_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "lg",
                className: "gradient-primary text-primary-foreground font-display font-bold text-base border-0 shadow-elevated hover:scale-[1.03] transition-smooth w-full sm:w-auto",
                children: "Book a Repair"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:9289748694", "data-ocid": "contact.call_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "lg",
                className: "font-display font-semibold border-border hover:border-secondary/40 transition-smooth w-full sm:w-auto",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "mr-2 w-4 h-4" }),
                  "9289748694"
                ]
              }
            ) })
          ] })
        ] })
      }
    )
  ] });
}
export {
  ContactPage as default
};
