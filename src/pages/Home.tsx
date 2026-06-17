import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { plants } from "@/data/plants";
import PlantCard from "@/components/PlantCard";
import heroImg from "@/assets/hero-nursery.jpg";
import {
  Leaf,
  Users,
  TruckIcon,
  ShieldCheck,
  Star,
  Phone,
  MessageCircle,
  Scissors,
  TreePine,
  Sprout,
  MapPin,
  Truck,
} from "lucide-react";

const Home = () => {
  const { t } = useLanguage();
  const featuredPlants = plants.filter((p) => p.featured);

  const testimonials = [
    {
      name: "Ramesh Kumar",
      location: "Hassan",
      text: "Excellent quality macadamia plants. My plantation is thriving after 2 years.",
      rating: 5,
    },
    {
      name: "Lakshmi Devi",
      location: "Tumkur",
      text: "Best nursery in the region. The grafted mango saplings are producing fruit already.",
      rating: 5,
    },
    {
      name: "Suresh Gowda",
      location: "Chitradurga",
      text: "Ordered 500 areca plants for my farm. Great quality and prompt delivery.",
      rating: 5,
    },
  ];

  const services = [
    {
      icon: Scissors,
      title: t("services.grafting"),
      desc: t("services.graftingDesc"),
      color: "bg-primary/10 text-primary",
    },
    {
      icon: TreePine,
      title: t("services.landscaping"),
      desc: t("services.landscapingDesc"),
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: TruckIcon,
      title: t("services.bulkSupply"),
      desc: t("services.bulkSupplyDesc"),
      color: "bg-accent/10 text-accent",
    },
    {
      icon: Sprout,
      title: t("services.consultation"),
      desc: t("services.consultationDesc"),
      color: "bg-brand-leaf/10 text-brand-leaf",
    },
    {
      icon: Truck,
      title: t("services.delivery"),
      desc: t("services.deliveryDesc"),
      color: "bg-brand-warm/10 text-brand-earth",
    },
    {
      icon: MapPin,
      title: t("services.farmVisit"),
      desc: t("services.farmVisitDesc"),
      color: "bg-primary/10 text-primary",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Balaji Plantation Nursery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/20" />
        </div>
        <div className="relative container-custom px-4 md:px-8">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Leaf className="h-4 w-4" /> {t("hero.badge")}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display text-primary-foreground leading-tight mb-6">
              {t("hero.title")}
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/plants"
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-secondary transition-colors text-lg shadow-lg shadow-primary/25"
              >
                {t("hero.viewPlants")}
              </Link>
              <Link
                to="/contact"
                className="border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-foreground/10 transition-colors text-lg backdrop-blur-sm"
              >
                {t("hero.contactNursery")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-section section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: t("features.quality"),
                desc: t("features.qualityDesc"),
                gradient: "from-primary/10 to-secondary/5",
              },
              {
                icon: Users,
                title: t("features.guidance"),
                desc: t("features.guidanceDesc"),
                gradient: "from-accent/10 to-brand-warm/5",
              },
              {
                icon: TruckIcon,
                title: t("features.bulk"),
                desc: t("features.bulkDesc"),
                gradient: "from-secondary/10 to-primary/5",
              },
            ].map((f, i) => (
              <div
                key={i}
                className={`bg-gradient-to-br ${f.gradient} p-8 rounded-2xl border border-border shadow-sm text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="w-16 h-16 bg-primary/15 rounded-2xl flex items-center justify-center mx-auto mb-5 rotate-3 hover:rotate-0 transition-transform">
                  <f.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {t("features.booking") || "Plant Booking"}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              {t("featured.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-display mt-2 mb-3">
              {t("featured.title")}
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              {t("featured.subtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} compact />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/plants"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-secondary transition-colors shadow-md shadow-primary/20"
            >
              {t("hero.viewPlants")} →
            </Link>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="bg-section section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">
              {t("services.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-display mt-2 mb-3">
              {t("services.title")}
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              {t("services.subtitle")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div
                  className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-display text-center mb-12">
            {t("why.title")}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                label: t("why.healthy"),
                color: "text-primary bg-primary/10",
              },
              {
                icon: Users,
                label: t("why.experienced"),
                color: "text-secondary bg-secondary/10",
              },
              {
                icon: Star,
                label: t("why.trusted"),
                color: "text-accent bg-accent/10",
              },
              {
                icon: Leaf,
                label: t("why.plantation"),
                color: "text-brand-leaf bg-brand-leaf/10",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card hover:shadow-md transition-all"
              >
                <div
                  className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-4`}
                >
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-base">{item.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-section section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-display text-center mb-12">
            {t("testimonials.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((tm, i) => (
              <div
                key={i}
                className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: tm.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic leading-relaxed">
                  "{tm.text}"
                </p>
                <p className="font-semibold text-sm">{tm.name}</p>
                <p className="text-xs text-muted-foreground">{tm.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-display text-primary-foreground mb-4">
            {t("cta.title")}
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            {t("cta.subtitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/919742244431?text=${encodeURIComponent("Hello, I would like to enquire about plants.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-foreground/90 transition-colors shadow-lg"
            >
              <MessageCircle className="h-5 w-5" /> {t("cta.whatsapp")}
            </a>
            <a
              href="tel:+919742244431"
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-foreground/10 transition-colors backdrop-blur-sm"
            >
              <Phone className="h-5 w-5" /> {t("cta.call")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
