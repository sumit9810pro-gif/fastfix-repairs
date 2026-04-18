import { j as jsxRuntimeExports, L as Link } from "./index-BK03mgg8.js";
import { d as createLucideIcon, L as Layout, m as motion, B as Badge, b as Card, c as CardContent, a as Button, W as Wrench } from "./proxy-CW9Oqwri.js";
import { Z as Zap, A as ArrowRight } from "./zap-CAX0CvZ2.js";
import { C as CircleCheckBig } from "./circle-check-big-B5mAbI1O.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "knzxuh"
    }
  ],
  [
    "path",
    {
      d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "2jd2cc"
    }
  ],
  [
    "path",
    {
      d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "rd2r6e"
    }
  ]
];
const Waves = createLucideIcon("waves", __iconNode);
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
      "Frost-free issues"
    ],
    cta: "Book Fridge Repair"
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
      "Water not filling"
    ],
    cta: "Book Washer Repair"
  }
];
const process = [
  {
    icon: CircleAlert,
    step: "01",
    title: "Describe Problem",
    desc: "Tell us what's wrong with your appliance."
  },
  {
    icon: Settings,
    step: "02",
    title: "We Visit",
    desc: "Ronak comes to your home for ₹150 diagnosis visit."
  },
  {
    icon: Wrench,
    step: "03",
    title: "Expert Repair",
    desc: "Problem diagnosed and fixed on the spot, usually same-day."
  },
  {
    icon: CircleCheckBig,
    step: "04",
    title: "Guaranteed",
    desc: "Work is 100% guaranteed — your satisfaction is our priority."
  }
];
function ServicesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "services.header_section",
        className: "py-16 bg-muted/30 border-b border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mb-4 bg-primary/10 text-primary border border-primary/30 font-display font-semibold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 mr-1.5" }),
                "Expert Repairs"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl sm:text-5xl text-foreground mb-4", children: [
                "Our ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-secondary", children: "Services" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-xl mx-auto text-lg", children: "Specialist repair for the two appliances you depend on every day — fridges and washing machines." })
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "services.cards_section",
        className: "py-20 bg-background",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-8", children: services.map(
          ({
            id,
            icon: Icon,
            title,
            tagline,
            price,
            priceLabel,
            color,
            features,
            cta
          }, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.15 },
              "data-ocid": `services.card.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "h-full bg-card border-border hover:border-primary/40 hover:shadow-elevated transition-smooth overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `h-2 bg-gradient-to-r ${color}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-6", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-elevated flex-shrink-0`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-white" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground", children: title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body mt-1", children: tagline })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-1.5 mb-6 p-4 rounded-xl bg-muted/50 border border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-3xl text-secondary", children: price }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm font-body", children: priceLabel })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-2 gap-2 mb-8", children: features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex items-center gap-2 text-sm text-muted-foreground font-body",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-primary flex-shrink-0" }),
                        f
                      ]
                    },
                    f
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/booking",
                      "data-ocid": `services.book_button.${i + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "w-full gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg hover:scale-[1.02] transition-smooth", children: [
                        cta,
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
                      ] })
                    }
                  )
                ] })
              ] })
            },
            id
          )
        ) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "services.process_section",
        className: "py-20 bg-muted/30",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-7xl mx-auto px-4 sm:px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-3", children: "How It Works" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body max-w-xl mx-auto", children: "From booking to fixed appliance in 4 simple steps." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: process.map(({ icon: Icon, step, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: i * 0.1 },
              "data-ocid": `services.step.${i + 1}`,
              className: "text-center",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-flex mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-8 h-8 text-primary-foreground" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-secondary-foreground font-display font-bold text-xs flex items-center justify-center", children: i + 1 })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body leading-relaxed", children: desc })
              ]
            },
            step
          )) })
        ] })
      }
    )
  ] });
}
export {
  ServicesPage as default
};
