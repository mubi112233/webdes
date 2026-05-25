"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Navbar } from "@/components/Navbar";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Users,
  Briefcase,
  MessageSquare,
  Loader2,
  Star,
  Clock,
  Shield,
  Copy,
  Sparkles,
  ArrowRight,
  Zap,
  Globe,
  Calendar,
} from "lucide-react";

type FormValues = {
  email: string;
  phone: string;
  companyName: string;
  contactName: string;
  projectType: string;
  projectTypeOther?: string;
  budgetRange: string;
  industry: string;
  timeline: string;
  designRequirements: string;
  otherInfo: string;
};

const translations: Record<string, Record<string, string>> = {
  en: {
    badge: "Grow Your Social Media",
    title: "Scale Your Social Media Presence",
    subtitle: "Tell us about your brand and social media goals. We'll create a customized strategy to grow your audience across Instagram, TikTok & LinkedIn. Get a free consultation within 24 hours.",
    email: "Email Address",
    phone: "Phone Number",
    companyName: "Company Name",
    contactName: "Your Name",
    projectTypeLabel: "Primary Platform",
    projectTypePlaceholder: "Select platform",
    projectTypeOtherLabel: "Other platforms",
    projectTypeOtherPlaceholder: "Any additional platforms you need help with?",
    budgetRangeLabel: "Monthly Budget (EUR)",
    budgetRangePlaceholder: "e.g. 500 - 1000",
    industryLabel: "Industry/Niche",
    timelineLabel: "When Do You Want to Start?",
    timelinePlaceholder: "Select timeline",
    designRequirementsLabel: "Current Social Media Status",
    designRequirementsPlaceholder: "Describe your current follower counts, engagement levels, and main challenges...",
    otherInfoLabel: "Additional Goals",
    otherInfoPlaceholder: "What specific results are you looking for? (e.g., lead generation, brand awareness, sales)...",
    submit: "Schedule Free Strategy Call",
    submitSending: "Sending...",
    emailRequired: "Email is required",
    emailInvalid: "Enter a valid email",
    phoneRequired: "Phone is required",
    phoneInvalid: "Enter a valid phone number",
    companyNameRequired: "Company name is required",
    contactNameRequired: "Your name is required",
    projectTypeRequired: "Please select a platform",
    industryRequired: "Please select your industry",
    sideTitle: "Why Choose LuxVA?",
    stat1Value: "200+",
    stat1Label: "Brands Managed",
    stat2Value: "4.9/5",
    stat2Label: "Average Rating",
    stat3Value: "68%",
    stat3Label: "Avg. Cost Savings",
    feature1: "Expert social media managers & creators",
    feature2: "Full content creation & scheduling",
    feature3: "Daily community management & engagement",
    feature4: "Transparent analytics & monthly reports",
    responseTime: "We respond within 2 hours during business hours",
    contactDirect: "Contact Directly",
    copied: "Copied!",
    formStep1: "Your Details",
    formStep2: "Social Media Info",
    formStep3: "Goals & Expectations",
    formHeaderTitle: "Start Growing Today",
    formHeaderSubtitle: "Fill out the form below and we'll create a personalized growth plan for your brand.",
  },
  ge: {
    badge: "Social Media wachsen",
    title: "Skalieren Sie Ihre Social Media Präsenz",
    subtitle: "Erzählen Sie uns von Ihrer Marke und Social-Media-Zielen. Wir erstellen eine maßgeschneiderte Strategie, um Ihr Publikum auf Instagram, TikTok und LinkedIn zu vergrößern. Kostenlose Beratung innerhalb von 24 Stunden.",
    email: "E-Mail-Adresse",
    phone: "Telefonnummer",
    companyName: "Firmenname",
    contactName: "Ihr Name",
    projectTypeLabel: "Primäre Plattform",
    projectTypePlaceholder: "Plattform wählen",
    projectTypeOtherLabel: "Weitere Plattformen",
    projectTypeOtherPlaceholder: "Welche anderen Plattformen benötigen Sie?",
    budgetRangeLabel: "Monatliches Budget (EUR)",
    budgetRangePlaceholder: "z.B. 500 - 1000",
    industryLabel: "Branche/Nische",
    timelineLabel: "Wann möchten Sie starten?",
    timelinePlaceholder: "Zeitraum wählen",
    designRequirementsLabel: "Aktueller Social-Media-Status",
    designRequirementsPlaceholder: "Beschreiben Sie Ihre aktuellen Follower, Engagement-Raten und Herausforderungen...",
    otherInfoLabel: "Zusätzliche Ziele",
    otherInfoPlaceholder: "Welche Ergebnisse wünschen Sie sich? (z.B. Lead-Generierung, Markenbekanntheit, Verkäufe)...",
    submit: "Kostenloses Beratungsgespräch vereinbaren",
    submitSending: "Wird gesendet...",
    emailRequired: "E-Mail ist erforderlich",
    emailInvalid: "Gültige E-Mail eingeben",
    phoneRequired: "Telefon ist erforderlich",
    phoneInvalid: "Gültige Telefonnummer eingeben",
    companyNameRequired: "Firmenname ist erforderlich",
    contactNameRequired: "Ihr Name ist erforderlich",
    projectTypeRequired: "Bitte wählen Sie eine Plattform",
    industryRequired: "Bitte wählen Sie Ihre Branche",
    sideTitle: "Warum LuxVA wählen?",
    stat1Value: "200+",
    stat1Label: "Verwaltete Marken",
    stat2Value: "4.9/5",
    stat2Label: "Durchschnittliche Bewertung",
    stat3Value: "68%",
    stat3Label: "Durchschn. Kostenersparnis",
    feature1: "Expert Social Media Manager & Creator",
    feature2: "Komplette Content-Erstellung & Planung",
    feature3: "Tägliche Community Management & Engagement",
    feature4: "Transparente Analysen & Monatsberichte",
    responseTime: "Wir antworten innerhalb von 2 Stunden während der Geschäftszeiten",
    contactDirect: "Direkt kontaktieren",
    copied: "Kopiert!",
    formStep1: "Ihre Details",
    formStep2: "Social Media Info",
    formStep3: "Ziele & Erwartungen",
    formHeaderTitle: "Starten Sie heute zu wachsen",
    formHeaderSubtitle: "Füllen Sie das Formular aus und wir erstellen einen personalisierten Wachstumsplan für Ihre Marke.",
  },
};

const projectTypeOptions = [
  { value: "instagram", label: "Instagram" },
  { value: "tiktok", label: "TikTok" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "facebook", label: "Facebook" },
  { value: "twitter", label: "X (Twitter)" },
  { value: "youtube", label: "YouTube" },
  { value: "multiple", label: "Multiple Platforms" },
  { value: "other", label: "Other" },
];

const industryOptions = [
  { value: "ecommerce", label: "E-Commerce / Retail" },
  { value: "saas", label: "SaaS / Software" },
  { value: "coaching", label: "Coaching / Consulting" },
  { value: "beauty", label: "Beauty / Wellness" },
  { value: "fitness", label: "Fitness / Health" },
  { value: "hospitality", label: "Hospitality / F&B" },
  { value: "fashion", label: "Fashion / Apparel" },
  { value: "nonprofit", label: "Non-Profit / Community" },
  { value: "agency", label: "Agency / Marketing" },
  { value: "other", label: "Other" },
];

const budgetRangeOptions = [
  { value: "under500", label: "Under €500/month" },
  { value: "500to1000", label: "€500 - €1,000/month" },
  { value: "1000to2000", label: "€1,000 - €2,000/month" },
  { value: "2000to5000", label: "€2,000 - €5,000/month" },
  { value: "5000plus", label: "€5,000+/month" },
  { value: "flexible", label: "Flexible / Discuss" },
];

const timelineOptions = [
  { value: "immediate", label: "Immediately / Next Week" },
  { value: "2weeks", label: "Within 2-3 weeks" },
  { value: "1month", label: "Within 1 month" },
  { value: "2months", label: "Within 2 months" },
  { value: "planning", label: "Still in planning phase" },
  { value: "flexible", label: "Flexible" },
];

function FormSection({ step, icon: Icon, title, children }: { step: number; icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3 pb-3 border-b border-border/50">
        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-[10px] font-bold text-black">{step}</span>
          <span className="text-sm font-semibold text-foreground">{title}</span>
        </div>
      </div>
      {children}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  return message ? <p className="text-xs font-medium text-destructive mt-1">{message}</p> : null;
}

function ContactCard({ icon: Icon, label, value, href }: { icon: React.ElementType; label: string; value: string; href?: string }) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    toast({ title: "Copied!", description: `${value} copied to clipboard.` });
  };

  const content = (
    <div className="flex items-center gap-3 p-4 bg-card/50 border border-border/40 rounded-xl hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group">
      <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-semibold text-foreground truncate">{value}</div>
      </div>
      <button
        type="button"
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleCopy(); }}
        className="p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
        title="Copy"
      >
        <Copy className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }

  return content;
}

export default function ContactClient({ lang }: { lang: string }) {
  const c = translations[lang] ?? translations.en;
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      email: "", phone: "", companyName: "", contactName: "",
      projectType: "", projectTypeOther: "", budgetRange: "",
      industry: "", timeline: "",
      designRequirements: "", otherInfo: "",
    },
    mode: "onBlur",
  });

  const projectTypeValue = useWatch({ control, name: "projectType" });

  const emailPattern = useMemo(() => /[^\s@]+@[^\s@]+\.[^\s@]+/, []);
  const phonePattern = useMemo(() => /^[0-9+\-()\s]{7,20}$/i, []);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    const formData = new FormData();
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "8aff1902-6795-4608-ad79-be6702aa7f3a");
    formData.append("to", "contact@luxva.com");
    formData.append("subject", "New Social Media Growth Inquiry - LuxVA");
    formData.append("companyName", data.companyName);
    formData.append("contactName", data.contactName);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("platform", data.projectType);
    if (data.projectType === "other" && data.projectTypeOther?.trim())
      formData.append("otherPlatforms", data.projectTypeOther.trim());
    formData.append("monthlyBudget", data.budgetRange);
    formData.append("industry", data.industry);
    formData.append("startTimeline", data.timeline);
    if (data.designRequirements.trim()) formData.append("currentStatus", data.designRequirements.trim());
    if (data.otherInfo.trim()) formData.append("goals", data.otherInfo.trim());

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const json = await res.json();
      if (json.success) {
        toast({ title: "Success!", description: "Your message has been sent." });
        reset();
      } else {
        toast({ title: "Error", description: json.message || "Please try again." });
      }
    } catch {
      toast({ title: "Network error", description: "Please try again later." });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.02] rounded-full blur-[200px] pointer-events-none" />

      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 pt-28 pb-20">
        {/* Page Header */}
        <motion.div
          className="text-left mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold rounded-full mb-4 tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            {c.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {c.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {c.subtitle}
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

          {/* Left — Info Panel */}
          <motion.div
            className="lg:col-span-2 lg:sticky lg:top-28 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: c.stat1Value, label: c.stat1Label, icon: Users },
                { value: c.stat2Value, label: c.stat2Label, icon: Clock },
                { value: c.stat3Value, label: c.stat3Label, icon: Star },
              ].map(({ value, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  className="text-center p-4 bg-card border border-border/50 rounded-xl hover:border-primary/40 hover:shadow-primary/20 hover:shadow-lg transition-all duration-300 group cursor-default"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                >
                  <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                {c.contactDirect}
              </h3>
              <ContactCard icon={Mail} label="Email" value="contact@luxva.com" href="mailto:contact@luxva.com" />
              <ContactCard icon={Phone} label="Phone" value="+1 (234) 567-890" href="tel:+1234567890" />
              <ContactCard icon={Calendar} label="Book a Call" value="Schedule on Calendly" href="https://calendly.com/luxva" />
              <ContactCard icon={MapPin} label="Service Area" value="Worldwide (Remote)" />
            </div>

            {/* Features */}
            <div className="p-6 bg-card border border-border/50 rounded-xl space-y-4 hover:border-primary/20 transition-colors duration-300">
              <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                {c.sideTitle}
              </h3>
              <ul className="space-y-3">
                {[c.feature1, c.feature2, c.feature3, c.feature4].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Response time */}
            <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-xl">
              <div className="relative flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
              </div>
              <p className="text-sm text-muted-foreground">{c.responseTime}</p>
            </div>

            {/* Testimonial */}
            <div className="p-5 bg-gradient-to-br from-card to-muted/30 border border-border/50 rounded-xl space-y-4 hover:border-primary/20 transition-colors duration-300">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic leading-relaxed">
                &ldquo;Our Instagram grew from 2K to 47K followers in 6 months. The content strategy LuxVA built is pure gold—engagement is through the roof.&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-border/30">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 border border-primary/30 flex items-center justify-center">
                  <span className="text-primary font-bold text-xs">ER</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Emma Rodriguez</div>
                  <div className="text-xs text-muted-foreground">Founder, Luxe Beauty Co.</div>
                </div>
                <ArrowRight className="w-4 h-4 text-primary/50 ml-auto" />
              </div>
            </div>

            {/* Security note */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground p-3 bg-muted/30 rounded-lg">
              <Shield className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Your information is 100% secure and never shared with third parties.</span>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-card border border-border/50 rounded-2xl shadow-xl shadow-black/5 overflow-hidden hover:shadow-2xl hover:shadow-black/10 transition-shadow duration-500">
              {/* Form header bar */}
              <div className="px-6 sm:px-8 py-6 border-b border-border/50 bg-gradient-to-r from-primary/5 via-primary/[0.02] to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground text-lg">{c.formHeaderTitle}</h2>
                    <p className="text-sm text-muted-foreground">{c.formHeaderSubtitle}</p>
                  </div>
                </div>
              </div>

              <form className="px-6 sm:px-8 py-8 space-y-10" onSubmit={handleSubmit(onSubmit)}>

                {/* Contact Info */}
                <FormSection step={1} icon={Mail} title={c.formStep1}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="contactName" className="text-sm font-medium">{c.contactName} <span className="text-primary">*</span></Label>
                      <Input
                        id="contactName"
                        type="text"
                        placeholder="John Smith"
                        className="border-border/60 focus:border-primary/60 focus:ring-primary/20 transition-all"
                        {...register("contactName", { required: c.contactNameRequired })}
                      />
                      <FieldError message={errors.contactName?.message} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-sm font-medium">{c.email} <span className="text-primary">*</span></Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className="border-border/60 focus:border-primary/60 focus:ring-primary/20 transition-all"
                        {...register("email", {
                          required: c.emailRequired,
                          pattern: { value: emailPattern, message: c.emailInvalid },
                        })}
                      />
                      <FieldError message={errors.email?.message} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label htmlFor="companyName" className="text-sm font-medium">{c.companyName} <span className="text-primary">*</span></Label>
                      <Input
                        id="companyName"
                        type="text"
                        placeholder="Your Company GmbH"
                        className="border-border/60 focus:border-primary/60 focus:ring-primary/20 transition-all"
                        {...register("companyName", { required: c.companyNameRequired })}
                      />
                      <FieldError message={errors.companyName?.message} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-sm font-medium">{c.phone} <span className="text-primary">*</span></Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+49 123 456 789"
                        className="border-border/60 focus:border-primary/60 focus:ring-primary/20 transition-all"
                        {...register("phone", {
                          required: c.phoneRequired,
                          pattern: { value: phonePattern, message: c.phoneInvalid },
                        })}
                      />
                      <FieldError message={errors.phone?.message} />
                    </div>
                  </div>
                </FormSection>

                {/* Project Details */}
                <FormSection step={2} icon={Briefcase} title={c.formStep2}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">{c.projectTypeLabel} <span className="text-primary">*</span></Label>
                      <Select onValueChange={(v) => setValue("projectType", v, { shouldValidate: true })}>
                        <SelectTrigger className="border-border/60 focus:border-primary/60 focus:ring-primary/20">
                          <SelectValue placeholder={c.projectTypePlaceholder} />
                        </SelectTrigger>
                        <SelectContent>
                          {projectTypeOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <input type="hidden" {...register("projectType", { required: c.projectTypeRequired })} />
                      <FieldError message={errors.projectType?.message} />
                      <AnimatePresence>
                        {projectTypeValue === "other" && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-1.5 mt-3"
                          >
                            <Label htmlFor="projectTypeOther" className="text-sm font-medium">{c.projectTypeOtherLabel}</Label>
                            <Textarea
                              id="projectTypeOther"
                              rows={2}
                              placeholder={c.projectTypeOtherPlaceholder}
                              className="border-border/60 focus:border-primary/60 focus:ring-primary/20 resize-none"
                              {...register("projectTypeOther")}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">{c.budgetRangeLabel}</Label>
                      <Select onValueChange={(v) => setValue("budgetRange", v)}>
                        <SelectTrigger className="border-border/60 focus:border-primary/60 focus:ring-primary/20">
                          <SelectValue placeholder={c.budgetRangePlaceholder} />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRangeOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <input type="hidden" {...register("budgetRange")} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">{c.industryLabel} <span className="text-primary">*</span></Label>
                      <Select onValueChange={(v) => setValue("industry", v, { shouldValidate: true })}>
                        <SelectTrigger className="border-border/60 focus:border-primary/60 focus:ring-primary/20">
                          <SelectValue placeholder={c.industryLabel} />
                        </SelectTrigger>
                        <SelectContent>
                          {industryOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <input type="hidden" {...register("industry", { required: c.industryRequired })} />
                      <FieldError message={errors.industry?.message} />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-sm font-medium">{c.timelineLabel}</Label>
                      <Select onValueChange={(v) => setValue("timeline", v)}>
                        <SelectTrigger className="border-border/60 focus:border-primary/60 focus:ring-primary/20">
                          <SelectValue placeholder={c.timelinePlaceholder} />
                        </SelectTrigger>
                        <SelectContent>
                          {timelineOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <input type="hidden" {...register("timeline")} />
                    </div>
                  </div>
                </FormSection>

                {/* Design Requirements */}
                <FormSection step={3} icon={Users} title={c.formStep3}>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="designRequirements" className="text-sm font-medium">{c.designRequirementsLabel}</Label>
                      <Textarea
                        id="designRequirements"
                        rows={6}
                        placeholder={c.designRequirementsPlaceholder}
                        className="border-border/60 focus:border-primary/60 focus:ring-primary/20 resize-none"
                        {...register("designRequirements")}
                      />
                    </div>
                  </div>
                </FormSection>

                {/* Additional Notes */}
                <FormSection step={3} icon={MessageSquare} title={c.otherInfoLabel}>
                  <div className="space-y-1.5">
                    <Textarea
                      id="otherInfo"
                      rows={4}
                      placeholder={c.otherInfoPlaceholder}
                      className="border-border/60 focus:border-primary/60 focus:ring-primary/20 resize-none"
                      {...register("otherInfo")}
                    />
                  </div>
                </FormSection>

                {/* Submit */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-3 h-auto bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 text-base"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {c.submitSending}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        {c.submit}
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
