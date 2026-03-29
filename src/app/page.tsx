"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useRouter } from "next/navigation";
import {
  Building2, Wifi, Wind, Droplets, Dumbbell, BookOpen, Coffee, ShieldCheck,
  Sparkles, BedDouble, Users, MapPin, Phone, Mail, Menu, X, ChevronDown,
  ArrowRight, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FAC_KEYS = [
  { icon: Wifi, labelKey: "fac.wifi.label", descKey: "fac.wifi.desc" },
  { icon: Wind, labelKey: "fac.ac.label", descKey: "fac.ac.desc" },
  { icon: Droplets, labelKey: "fac.water.label", descKey: "fac.water.desc" },
  { icon: Dumbbell, labelKey: "fac.gym.label", descKey: "fac.gym.desc" },
  { icon: BookOpen, labelKey: "fac.study.label", descKey: "fac.study.desc" },
  { icon: Coffee, labelKey: "fac.lounge.label", descKey: "fac.lounge.desc" },
  { icon: ShieldCheck, labelKey: "fac.security.label", descKey: "fac.security.desc" },
  { icon: Sparkles, labelKey: "fac.cleaning.label", descKey: "fac.cleaning.desc" },
];

const ROOM_CONFIGS = [
  {
    typeKey: "room.single", capacity: 1, rateEn: "৳8,500/mo",
    featKeys: ["room.feat.pvtbath", "room.feat.ac", "room.feat.wifi", "room.feat.minifridge", "room.feat.studydesk"],
    color: "from-[hsl(213_85%_35%)] to-[hsl(213_85%_50%)]",
  },
  {
    typeKey: "room.double", capacity: 2, rateEn: "৳6,500/mo",
    featKeys: ["room.feat.sharedbath", "room.feat.ac", "room.feat.wifi", "room.feat.wardrobe2", "room.feat.studydesk"],
    color: "from-[hsl(142_70%_32%)] to-[hsl(142_70%_45%)]",
  },
  {
    typeKey: "room.triple", capacity: 3, rateEn: "৳4,500/mo",
    featKeys: ["room.feat.sharedbath", "room.feat.fan", "room.feat.wifi", "room.feat.wardrobe3", "room.feat.table"],
    color: "from-[hsl(38_92%_35%)] to-[hsl(38_92%_50%)]",
  },
  {
    typeKey: "room.quad", capacity: 4, rateEn: "৳3,500/mo",
    featKeys: ["room.feat.commonbath", "room.feat.fan", "room.feat.wifi", "room.feat.beds4", "room.feat.locker"],
    color: "from-[hsl(270_50%_33%)] to-[hsl(270_50%_48%)]",
  },
];

const RULE_KEYS = ["rule.1","rule.2","rule.3","rule.4","rule.5","rule.6","rule.7","rule.8","rule.9","rule.10"];

const STAT_KEYS = [
  { value: "120+", label: "stat.rooms" },
  { value: "350+", label: "stat.students" },
  { value: "98%", label: "stat.resolved" },
  { value: "24/7", label: "stat.security" },
];

export default function HomePage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToDashboard = () => {
    if (!user) return;
    const map: Record<string, string> = {
      admin: "/admin/dashboard",
      supervisor: "/supervisor/complaints",
      student: "/student/room",
    };
    router.push(map[user.role] || "/login");
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] overflow-x-hidden">

      {/* ── Sticky Navigation ── */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[hsl(220_40%_6%/0.95)] backdrop-blur-md border-b border-[hsl(var(--border))] shadow-lg" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm text-white leading-none">HMS Portal</p>
              <p className="text-[10px] text-white/60">{t("nav.subtitle")}</p>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {[
              ["nav.facilities", "#facilities"],
              ["nav.rooms", "#rooms"],
              ["nav.rules", "#rules"],
              ["nav.contact", "#contact"],
            ].map(([key, href]) => (
              <a key={href} href={href} className="text-sm text-white/80 hover:text-white transition-colors">{t(key)}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">

            {user ? (
              <Button onClick={goToDashboard} variant="gradient" size="sm">
                {t("nav.dashboard")} <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Link href="/login">
                <Button variant="gradient" size="sm">{t("nav.login")} <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            )}
          </div>

          {/* Mobile: hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[hsl(220_40%_6%/0.98)] border-t border-[hsl(var(--border))] px-6 pb-4 space-y-3">
            {[
              ["nav.facilities", "#facilities"],
              ["nav.rooms", "#rooms"],
              ["nav.rules", "#rules"],
              ["nav.contact", "#contact"],
            ].map(([key, href]) => (
              <a key={href} href={href} className="block text-sm text-white/80 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>{t(key)}</a>
            ))}
            <Link href="/login" className="block">
              <Button variant="gradient" className="w-full mt-2">{t("nav.login")}</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hostel-hero.png')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220_40%_6%/0.7)] via-[hsl(220_40%_6%/0.6)] to-[hsl(220_40%_6%/0.9)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[hsl(213_85%_45%/0.18)] rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[hsl(213_85%_45%/0.4)] bg-[hsl(213_85%_45%/0.15)] backdrop-blur mb-8">
            <Star className="h-3.5 w-3.5 text-[hsl(38_92%_60%)]" />
            <span className="text-xs text-white/90 font-medium">{t("hero.badge")}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            {t("hero.title1")}<br />
            <span className="text-gradient">{t("hero.title2")}</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link href="/login">
              <Button variant="gradient" size="lg" className="shadow-2xl">
                {t("hero.cta.portal")}
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <a href="#facilities">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                {t("hero.cta.learn")}
                <ChevronDown className="h-5 w-5" />
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {STAT_KEYS.map(s => (
              <div key={s.label} className="glass rounded-xl p-4">
                <p className="text-2xl md:text-3xl font-bold text-gradient">{s.value}</p>
                <p className="text-xs text-white/70 mt-1">{t(s.label)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-white/50" />
        </div>
      </section>

      {/* ── Facilities ── */}
      <section id="facilities" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[hsl(var(--primary))] text-sm font-semibold uppercase tracking-widest mb-3">{t("section.facilities.label")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("section.facilities.title1")}<br /><span className="text-gradient">{t("section.facilities.title2")}</span>
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">{t("section.facilities.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FAC_KEYS.map(({ icon: Icon, labelKey, descKey }) => (
              <div key={labelKey} className="group p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary)/0.5)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-[hsl(var(--foreground))] mb-2">{t(labelKey)}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">{t(descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Room Types ── */}
      <section id="rooms" className="py-24 px-6 bg-[hsl(var(--card)/0.4)]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[hsl(var(--accent))] text-sm font-semibold uppercase tracking-widest mb-3">{t("section.rooms.label")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("section.rooms.title1")}<br /><span className="text-gradient">{t("section.rooms.title2")}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROOM_CONFIGS.map(room => (
              <div key={room.typeKey} className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className={`h-2 bg-gradient-to-r ${room.color}`} />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <BedDouble className="h-5 w-5 text-[hsl(var(--primary))]" />
                    <h3 className="font-bold text-[hsl(var(--foreground))]">{t(room.typeKey)}</h3>
                  </div>
                  <p className="text-2xl font-bold text-gradient mb-1">{room.rateEn}</p>
                  <div className="flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))] mb-5">
                    <Users className="h-3.5 w-3.5" />
                    {room.capacity} {t(room.capacity === 1 ? "room.person" : "room.persons")}
                  </div>
                  <ul className="space-y-2">
                    {room.featKeys.map(fk => (
                      <li key={fk} className="text-sm text-[hsl(var(--muted-foreground))] flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))] flex-shrink-0" />
                        {t(fk)}
                      </li>
                    ))}
                  </ul>
                  <Link href="/login" className="block mt-6">
                    <Button variant="outline" className="w-full" size="sm">{t("room.apply")}</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Rules ── */}
      <section id="rules" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[hsl(38_92%_60%)] text-sm font-semibold uppercase tracking-widest mb-3">{t("section.rules.label")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("section.rules.title1")}<br /><span className="text-gradient">{t("section.rules.title2")}</span>
            </h2>
            <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">{t("section.rules.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RULE_KEYS.map((key, i) => (
              <div key={key} className="flex items-start gap-4 p-5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary)/0.3)] transition-colors">
                <span className="flex-shrink-0 h-7 w-7 rounded-full bg-[hsl(var(--primary)/0.15)] border border-[hsl(var(--primary)/0.3)] text-[hsl(var(--primary))] text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-[hsl(var(--foreground))] leading-relaxed">{t(key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-24 px-6 bg-[hsl(var(--card)/0.4)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[hsl(142_70%_55%)] text-sm font-semibold uppercase tracking-widest mb-3">{t("section.contact.label")}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
              {t("section.contact.title1")}<br /><span className="text-gradient">{t("section.contact.title2")}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Phone, labelKey: "contact.phone.label", value: "+880-2-8837538", subKey: "contact.phone.sub" },
              { icon: Mail, labelKey: "contact.email.label", value: "hostel@uiu.ac.bd", subKey: "contact.email.sub" },
              { icon: MapPin, labelKey: "contact.address.label", valueKey: "contact.address.value", subKey: "contact.address.sub" },
            ].map(item => (
              <div key={item.labelKey} className="flex flex-col items-center text-center p-8 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary)/0.4)] hover:shadow-lg transition-all">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-5 shadow-lg">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-widest mb-2">{t(item.labelKey)}</p>
                <p className="font-semibold text-[hsl(var(--foreground))] mb-1">{"value" in item ? item.value : t(item.valueKey!)}</p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{t(item.subKey)}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 relative overflow-hidden rounded-2xl gradient-primary p-10 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(0_0%_100%/0.15),_transparent_60%)]" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-3">{t("cta.title")}</h3>
              <p className="text-white/80 mb-6">{t("cta.subtitle")}</p>
              <Link href="/login">
                <Button size="lg" className="bg-white text-[hsl(213_85%_35%)] hover:bg-white/90 font-bold shadow-xl">
                  {t("cta.button")} <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--sidebar-bg))] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Building2 className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-[hsl(var(--foreground))]">HMS Portal</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">{t("nav.subtitle")}</p>
            </div>
          </div>
          <p className="text-xs text-[hsl(var(--muted-foreground))] text-center">{t("footer.copy")}</p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-xs text-[hsl(var(--primary))] hover:underline">{t("footer.login")}</Link>
            <span className="text-[hsl(var(--border))]">·</span>
            <a href="#contact" className="text-xs text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{t("footer.contact")}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
