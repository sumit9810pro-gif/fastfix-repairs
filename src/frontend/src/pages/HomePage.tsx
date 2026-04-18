import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  Phone,
  Shield,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import type * as THREE from "three";

// ---- 3D Scene ----
function TechOrb({
  position,
  color,
  scale = 1,
}: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshDistortMaterial
          color={color}
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#0d9488" />
      <pointLight position={[-10, -5, -10]} intensity={0.8} color="#f59e0b" />
      <TechOrb position={[0, 0, 0]} color="#0d9488" scale={1.6} />
      <TechOrb position={[3, 1.5, -2]} color="#f59e0b" scale={0.6} />
      <TechOrb position={[-3, -1, -1]} color="#0f766e" scale={0.5} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
}

// ---- Feature card ----
const features = [
  {
    icon: Shield,
    label: "100% Guarantee",
    desc: "All work fully guaranteed — no fix, no fee.",
  },
  {
    icon: Clock,
    label: "Same-Day Service",
    desc: "Book today, get repaired today in most areas.",
  },
  {
    icon: Zap,
    label: "₹150 Visit Charge",
    desc: "Transparent pricing — just ₹150 to come to you.",
  },
  {
    icon: Star,
    label: "Expert Technician",
    desc: "Ronak brings years of hands-on repair experience.",
  },
];

const services = [
  {
    title: "Fridge Repair",
    desc: "Complete diagnostics and repair for all refrigerator models — single door, double door, side-by-side.",
    img: "/assets/generated/hero-appliances.dim_900x600.jpg",
    to: "/booking?service=fridge",
    badge: "₹150 Visiting",
  },
  {
    title: "Washing Machine Repair",
    desc: "Expert service for top-load, front-load, and semi-automatic washers of every brand.",
    img: "/assets/generated/hero-appliances.dim_900x600.jpg",
    to: "/booking?service=washer",
    badge: "₹150 Visiting",
  },
];

export default function HomePage() {
  return (
    <Layout heroPage>
      {/* ─── Hero ─── */}
      <section
        data-ocid="hero.section"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.03 255) 0%, oklch(0.18 0.05 190) 60%, oklch(0.16 0.04 220) 100%)",
        }}
      >
        {/* 3D canvas */}
        <div
          className="absolute inset-0 opacity-60 pointer-events-none"
          aria-hidden
        >
          <HeroScene />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.7 0.1 200 / 0.06) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.1 200 / 0.06) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative container max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Badge
                data-ocid="hero.guarantee_badge"
                className="mb-6 bg-secondary/20 text-secondary border border-secondary/40 font-display font-semibold px-4 py-1.5 text-sm"
              >
                <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                100% Guarantee on All Work
              </Badge>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight text-white mb-6">
                Fast, Reliable{" "}
                <span className="bg-gradient-to-r from-secondary to-amber-300 bg-clip-text text-transparent">
                  Appliance
                </span>{" "}
                Repair
              </h1>
              <p className="font-body text-lg text-white/70 mb-8 max-w-lg leading-relaxed">
                Professional fridge and washing machine repair by{" "}
                <strong className="text-white">Ronak</strong>. Just ₹150
                visiting charge — quick diagnosis, expert fix, complete
                satisfaction.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/booking" data-ocid="hero.book_repair_button">
                  <Button
                    size="lg"
                    className="gradient-warm text-foreground font-display font-bold text-base shadow-elevated hover:shadow-lg hover:scale-[1.03] transition-smooth border-0 w-full sm:w-auto"
                  >
                    Book Your Repair
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <a href="tel:9289748694" data-ocid="hero.call_now_link">
                  <Button
                    variant="outline"
                    size="lg"
                    className="font-display font-semibold text-base border-white/30 text-white hover:bg-white/10 transition-smooth w-full sm:w-auto"
                  >
                    <Phone className="mr-2 w-4 h-4" />
                    Call Now: 9289748694
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-white/10">
                <img
                  src="/assets/generated/hero-appliances.dim_900x600.jpg"
                  alt="Fridge and Washing Machine being repaired"
                  className="w-full h-80 object-cover object-center"
                  data-ocid="hero.appliance_image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center shadow-elevated">
                      <span className="text-white font-display font-bold text-sm">
                        R
                      </span>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-sm text-foreground">
                        Ronak
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Certified Appliance Technician
                      </p>
                    </div>
                    <Badge className="ml-auto bg-secondary/20 text-secondary border border-secondary/40 text-xs">
                      Available Now
                    </Badge>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll arrow */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section data-ocid="features.section" className="py-20 bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
              Why Choose FastFix?
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              We take the stress out of appliance breakdowns with transparent
              pricing and expert care.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`features.card.${i + 1}`}
              >
                <Card className="h-full bg-card border-border hover:border-primary/40 hover:shadow-elevated transition-smooth group">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-elevated group-hover:scale-110 transition-smooth">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-2">
                      {label}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                      {desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Services Preview ─── */}
      <section
        data-ocid="services_preview.section"
        className="py-20 bg-background"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
              Our Services
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Specialist repair for the two appliances that matter most in every
              home.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map(({ title, desc, img, badge }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`services_preview.card.${i + 1}`}
              >
                <Card className="overflow-hidden bg-card border-border hover:border-primary/40 hover:shadow-elevated transition-smooth group h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={img}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                    <Badge className="absolute top-4 right-4 bg-secondary/90 text-secondary-foreground border-0 font-display font-bold">
                      {badge}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-display font-bold text-xl text-foreground mb-2">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body mb-5 leading-relaxed">
                      {desc}
                    </p>
                    <Link
                      to="/booking"
                      data-ocid={`services_preview.book_button.${i + 1}`}
                    >
                      <Button className="w-full gradient-primary text-primary-foreground font-display font-semibold border-0 shadow-elevated hover:shadow-lg hover:scale-[1.02] transition-smooth">
                        Book {title}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section data-ocid="cta.section" className="py-16 bg-muted/30">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card rounded-2xl p-10 border border-border shadow-elevated relative overflow-hidden"
          >
            <div className="absolute inset-0 gradient-primary opacity-5 rounded-2xl" />
            <Badge className="mb-4 bg-secondary/20 text-secondary border border-secondary/40 font-display font-semibold">
              <CheckCircle className="w-3.5 h-3.5 mr-1.5" /> 100% Work Guarantee
            </Badge>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Ready to Fix Your Appliance?
            </h2>
            <p className="text-muted-foreground font-body mb-8 max-w-lg mx-auto">
              Call Ronak directly or book online. Fast turnaround, transparent
              pricing, zero hidden charges.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/booking" data-ocid="cta.book_now_button">
                <Button
                  size="lg"
                  className="gradient-warm text-foreground font-display font-bold text-base border-0 shadow-elevated hover:scale-[1.03] transition-smooth w-full sm:w-auto"
                >
                  Book Your Repair
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <a href="tel:9289748694" data-ocid="cta.call_link">
                <Button
                  variant="outline"
                  size="lg"
                  className="font-display font-semibold border-primary/40 hover:bg-primary/10 transition-smooth w-full sm:w-auto"
                >
                  <Phone className="mr-2 w-4 h-4" />
                  9289748694
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
