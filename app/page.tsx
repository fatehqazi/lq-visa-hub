"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  ClipboardCheck,
  FileCheck2,
  FileSearch,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Send,
  ShieldCheck,
  Sparkles,
  Stamp,
  Star,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { businessData } from "@/lib/business-data";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Countries", href: "#countries" },
  { label: "AI Assistant", href: "#assistant" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const serviceIcons: Record<string, LucideIcon> = {
  stamp: Stamp,
  plane: Plane,
  users: Users,
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  fileCheck: FileCheck2,
  message: MessageCircle,
  fileSearch: FileSearch,
};

const faqs = [
  {
    question: "Do you guarantee visa approval?",
    answer:
      "No. LQ VISA HUB provides professional guidance and documentation support, but visa approval is solely decided by the relevant embassy or immigration authority.",
  },
  {
    question: "What documents are required?",
    answer:
      "Requirements depend on the destination, purpose of travel, employment or business profile, travel history, finances, and family ties. We prepare a tailored checklist after assessment.",
  },
  {
    question: "Do you provide visit visa filing?",
    answer:
      "Yes. We assist with visit visa documentation, form guidance, cover letters, file review, and submission guidance for popular destinations.",
  },
  {
    question: "Do you help with refusal cases?",
    answer:
      "Yes. We can review the refusal letter, identify possible weaknesses, and guide you on a stronger future application where appropriate.",
  },
  {
    question: "How can I book consultation?",
    answer:
      `Use the WhatsApp button, call ${businessData.phoneDisplay}, email ${businessData.email}, or submit the lead form to send a formatted inquiry.`,
  },
];

const starterQuestions = [
  "What documents do I need for a UK visit visa?",
  "Can you review my refusal case?",
  "How much bank statement is usually required?",
];

type LeadFormData = {
  name: string;
  phone: string;
  destination: string;
  visaType: string;
  message: string;
};

const emptyLeadForm: LeadFormData = {
  name: "",
  phone: "",
  destination: "",
  visaType: "",
  message: "",
};

function buildInquiryMessage(form: LeadFormData) {
  return [
    "Assalam-o-Alaikum LQ VISA HUB,",
    "",
    "I want to book a visa consultation.",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Destination: ${form.destination}`,
    `Visa Type: ${form.visaType}`,
    `Message: ${form.message || "Please guide me about my case."}`,
    "",
    "Please contact me with the next steps.",
    "",
    "I understand visa approval is not guaranteed and final decision depends on the relevant embassy or immigration authority.",
  ].join("\n");
}

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${businessData.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getEmailUrl(message: string) {
  return `mailto:${businessData.email}?subject=${encodeURIComponent("Visa Consultation Inquiry")}&body=${encodeURIComponent(message)}`;
}

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.65, delay, ease: "easeOut" },
  } as const;
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07152f]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label={`${businessData.name} home`}>
          <span className="grid h-11 w-11 place-items-center rounded-md bg-white text-[#07152f] shadow-lg shadow-black/20">
            <Plane className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black tracking-[0.18em] text-white">{businessData.name}</span>
            <span className="block text-xs font-medium text-[#dbe4ef]">Visa Consultancy Pakistan</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#dbe4ef] transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-[#07152f] transition hover:bg-[#dbe4ef] lg:flex"
        >
          Book Consultation <ArrowRight className="h-4 w-4" />
        </a>

        <button
          className="grid h-11 w-11 place-items-center rounded-md border border-white/[0.15] text-white lg:hidden"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-[#07152f] px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm font-semibold text-[#dbe4ef] hover:bg-white/[0.08] hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-bold text-[#07152f]"
              onClick={() => setOpen(false)}
            >
              Book Consultation <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function FloatingWhatsApp() {
  const message = "Assalam-o-Alaikum LQ VISA HUB, I want to book a visa consultation.";

  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with LQ VISA HUB on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#07152f] text-white shadow-2xl shadow-[#07152f]/30 transition hover:-translate-y-1 hover:bg-[#0d2347] sm:h-16 sm:w-16"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

function TravelVisual() {
  return (
    <motion.div
      className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/[0.15] bg-[#0d2347] p-5 navy-glow sm:min-h-[520px] sm:p-7"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="absolute inset-0 soft-grid opacity-80" />
      <div className="absolute inset-0 map-lines opacity-90" />

      <motion.div
        className="absolute right-8 top-10 rounded-full bg-white/10 p-4 text-white"
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Plane className="h-9 w-9" />
      </motion.div>

      <div className="relative z-10 ml-auto mt-24 w-[78%] max-w-[360px] rounded-lg border border-white/[0.15] bg-white p-5 shadow-2xl shadow-black/25 sm:mt-32">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#53657d]">Passport</p>
            <p className="mt-1 text-lg font-black text-[#07152f]">Pakistan</p>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-md bg-[#07152f] text-white">
            <Stamp className="h-6 w-6" />
          </div>
        </div>
        <div className="grid gap-3">
          <div className="h-3 rounded-full bg-[#dbe4ef]" />
          <div className="h-3 w-4/5 rounded-full bg-[#dbe4ef]" />
          <div className="h-16 rounded-md border border-[#dbe4ef] bg-[#f6f9fc]" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {["UK", "USA", "UAE"].map((item) => (
            <span key={item} className="rounded-md bg-[#07152f] px-3 py-2 text-center text-xs font-bold text-white">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-7 left-5 right-5 z-10 rounded-lg border border-white/[0.15] bg-white/10 p-4 text-white backdrop-blur-md sm:left-7 sm:right-auto sm:w-72">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-white text-[#07152f]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold">Documentation-led filing</p>
            <p className="text-xs text-[#dbe4ef]">Transparent guidance for Pakistani applicants.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Assalam-o-Alaikum. I can guide you generally about visit visa documents, refusal cases, travel purpose, and profile strength. Which country are you planning to visit?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(content?: string) {
    const text = (content || input).trim();
    if (!text || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-10) }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Unable to reach the AI assistant.");
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            data.reply ||
            "Please contact LQ VISA HUB for personalized guidance. Final decisions are always made by the embassy or immigration authority.",
        },
      ]);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#dbe4ef] bg-white shadow-2xl shadow-[#07152f]/10">
      <div className="border-b border-[#dbe4ef] bg-[#07152f] p-5 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-white text-[#07152f]">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-lg font-black">AI Visa Assistant</h3>
            <p className="text-sm text-[#dbe4ef]">Realtime guidance powered by Groq</p>
          </div>
        </div>
      </div>

      <div className="h-[430px] space-y-4 overflow-y-auto bg-[#f6f9fc] p-4 sm:p-5">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-6 ${
                message.role === "user"
                  ? "bg-[#07152f] text-white"
                  : "border border-[#dbe4ef] bg-white text-[#24344d]"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {loading ? (
          <div className="flex justify-start">
            <div className="rounded-lg border border-[#dbe4ef] bg-white px-4 py-3 text-sm font-semibold text-[#53657d]">
              Preparing guidance...
            </div>
          </div>
        ) : null}
        {error ? <p className="rounded-md bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
      </div>

      <div className="border-t border-[#dbe4ef] p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {starterQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => void sendMessage(question)}
              className="rounded-md border border-[#dbe4ef] px-3 py-2 text-left text-xs font-bold text-[#24344d] transition hover:border-[#07152f] hover:text-[#07152f]"
            >
              {question}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about your visa case..."
            className="min-w-0 flex-1 rounded-md border border-[#dbe4ef] px-4 py-3 text-sm outline-none transition focus:border-[#07152f] focus:ring-4 focus:ring-[#dbe4ef]"
          />
          <button
            type="submit"
            disabled={loading}
            className="grid h-12 w-12 place-items-center rounded-md bg-[#07152f] text-white transition hover:bg-[#0d2347] disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Send message"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}

function LeadCaptureForm() {
  const [form, setForm] = useState<LeadFormData>(emptyLeadForm);
  const inquiryMessage = buildInquiryMessage(form);
  const emailUrl = getEmailUrl(inquiryMessage);

  function updateField(field: keyof LeadFormData, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(getWhatsAppUrl(buildInquiryMessage(form)), "_blank", "noopener,noreferrer");
  }

  return (
    <motion.form
      {...fadeUp(0.1)}
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-5 text-[#07152f] shadow-2xl shadow-black/20 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">
          Full Name
          <input
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="rounded-md border border-[#dbe4ef] px-4 py-3 outline-none focus:border-[#07152f] focus:ring-4 focus:ring-[#dbe4ef]"
            placeholder="Muhammad Ali"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Phone / WhatsApp
          <input
            required
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="rounded-md border border-[#dbe4ef] px-4 py-3 outline-none focus:border-[#07152f] focus:ring-4 focus:ring-[#dbe4ef]"
            placeholder="+92 300 1234567"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">
          Destination Country
          <select
            required
            value={form.destination}
            onChange={(event) => updateField("destination", event.target.value)}
            className="rounded-md border border-[#dbe4ef] bg-white px-4 py-3 outline-none focus:border-[#07152f] focus:ring-4 focus:ring-[#dbe4ef]"
          >
            <option value="">Select country</option>
            {businessData.countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Visa Type
          <select
            required
            value={form.visaType}
            onChange={(event) => updateField("visaType", event.target.value)}
            className="rounded-md border border-[#dbe4ef] bg-white px-4 py-3 outline-none focus:border-[#07152f] focus:ring-4 focus:ring-[#dbe4ef]"
          >
            <option value="">Select visa type</option>
            {businessData.visaTypes.map((visaType) => (
              <option key={visaType} value={visaType}>
                {visaType}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 grid gap-2 text-sm font-bold">
        Message
        <textarea
          rows={5}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="resize-none rounded-md border border-[#dbe4ef] px-4 py-3 outline-none focus:border-[#07152f] focus:ring-4 focus:ring-[#dbe4ef]"
          placeholder="Tell us about your travel plan, job/business, bank statement, travel history, or refusal case."
        />
      </label>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07152f] px-6 py-4 text-sm font-black text-white transition hover:bg-[#0d2347]"
        >
          Send on WhatsApp <MessageCircle className="h-4 w-4" />
        </button>
        <a
          href={emailUrl}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#dbe4ef] px-6 py-4 text-sm font-black text-[#07152f] transition hover:bg-[#f6f9fc]"
        >
          Email Fallback <Mail className="h-4 w-4" />
        </a>
      </div>

      <p className="mt-4 text-xs leading-6 text-[#53657d]">{businessData.disclaimer}</p>
    </motion.form>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <motion.div {...fadeUp()} className="mx-auto max-w-3xl text-center">
      <p className={`text-sm font-black uppercase tracking-[0.24em] ${light ? "text-[#dbe4ef]" : "text-[#53657d]"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl ${light ? "text-white" : "text-[#07152f]"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-8 ${light ? "text-[#dbe4ef]" : "text-[#53657d]"}`}>{description}</p>
    </motion.div>
  );
}

export default function Home() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main id="home" className="overflow-hidden">
      <Navbar />
      <FloatingWhatsApp />

      <section className="relative bg-[#07152f] pt-28 text-white sm:pt-32 lg:min-h-screen">
        <div className="absolute inset-0 soft-grid opacity-40" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:pb-24">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-white/[0.15] bg-white/[0.08] px-4 py-2 text-sm font-bold text-[#dbe4ef]">
              <BadgeCheck className="h-4 w-4" />
              Pakistan-based visa consultancy
            </div>
            <h1 className="font-display text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              {businessData.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#dbe4ef] sm:text-xl">
              {businessData.subtitle}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#b8c7dc]">
              {businessData.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-black text-[#07152f] transition hover:bg-[#dbe4ef]"
              >
                Apply Now <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#assistant"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-6 py-4 text-sm font-black text-white transition hover:bg-white/10"
              >
                Chat With AI Assistant <MessageCircle className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                [`${businessData.countries.length}+`, "Popular destinations"],
                ["100%", "Transparent guidance"],
                ["24/7", "AI first response"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.08] p-4">
                  <p className="text-2xl font-black">{value}</p>
                  <p className="mt-1 text-sm text-[#dbe4ef]">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <TravelVisual />
        </div>
      </section>

      <section id="services" className="bg-[#f6f9fc] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Services"
            title="Complete Visa Support Under One Roof"
            description="From the first profile discussion to final file review, every service is designed to help Pakistani applicants submit clearer, stronger documentation."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessData.services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || FileCheck2;
              return (
                <motion.article
                  key={service.title}
                  {...fadeUp(index * 0.04)}
                  className="rounded-lg border border-[#dbe4ef] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#07152f]/10"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-[#07152f] text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-black text-[#07152f]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#53657d]">{service.description}</p>
                  <p className="mt-4 inline-flex rounded-md bg-[#f6f9fc] px-3 py-2 text-xs font-black text-[#07152f]">
                    {service.fee}
                  </p>
                </motion.article>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07152f] px-6 py-4 text-sm font-black text-white transition hover:bg-[#0d2347]"
            >
              Get Service Quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="countries" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Destinations"
            title="Popular Countries We Guide For"
            description="Destination-specific guidance for common visa categories, documentation standards, and applicant profile requirements."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {businessData.countries.map((country, index) => (
              <motion.div
                key={country}
                {...fadeUp(index * 0.04)}
                className="group flex items-center justify-between rounded-lg border border-[#dbe4ef] bg-[#f6f9fc] p-5 transition hover:border-[#07152f] hover:bg-white hover:shadow-lg hover:shadow-[#07152f]/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-md bg-white text-[#07152f] shadow-sm group-hover:bg-[#07152f] group-hover:text-white">
                    <Landmark className="h-5 w-5" />
                  </span>
                  <span className="text-lg font-black text-[#07152f]">{country}</span>
                </div>
                <ArrowRight className="h-5 w-5 text-[#53657d]" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07152f] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <motion.div {...fadeUp()}>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#dbe4ef]">Why Choose Us</p>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl">
              Premium guidance with a practical Pakistan-first approach.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#dbe4ef]">
              We focus on clear documentation, honest assessment, and applicant-specific strategy so your file tells the right story.
            </p>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {businessData.reasons.map((reason, index) => (
              <motion.div key={reason} {...fadeUp(index * 0.05)} className="flex gap-4 rounded-lg border border-white/[0.12] bg-white/[0.08] p-5">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#dbe4ef]" />
                <div>
                  <h3 className="font-black">{reason}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#b8c7dc]">Clear communication and careful document handling at every step.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="assistant" className="bg-[#f6f9fc] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <motion.div {...fadeUp()}>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#53657d]">AI Assistance</p>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-[#07152f] sm:text-5xl">
              Ask first. Then book expert review.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#53657d]">
              The AI assistant can help you understand basic visa requirements, likely document gaps, and useful next questions before you speak with our team.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                ["Profile questions", "Destination, purpose, travel history, finances, employment, business, and family ties."],
                ["General guidance only", "No approval guarantee. Final decisions are made by embassies and immigration authorities."],
                ["Consultation focused", "For personal advice, book a document review with LQ VISA HUB."],
              ].map(([title, text]) => (
                <div key={title} className="flex gap-4 rounded-lg border border-[#dbe4ef] bg-white p-5">
                  <CircleHelp className="mt-1 h-5 w-5 shrink-0 text-[#07152f]" />
                  <div>
                    <h3 className="font-black text-[#07152f]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#53657d]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp(0.1)}>
            <Chatbot />
          </motion.div>
        </div>
      </section>

      <section id="process" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Process"
            title="A Clear Path From Discussion To Filing"
            description="A structured process keeps your case organized, your documents traceable, and your expectations realistic."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {businessData.processSteps.map((step, index) => (
              <motion.div key={step} {...fadeUp(index * 0.05)} className="rounded-lg border border-[#dbe4ef] bg-[#f6f9fc] p-6">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-[#07152f] text-lg font-black text-white">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-black text-[#07152f]">{step}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#53657d]">
                  We explain the requirement, collect the right evidence, and guide you through the next action with clarity.
                </p>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#07152f] px-6 py-4 text-sm font-black text-white transition hover:bg-[#0d2347]"
            >
              Book File Assessment <ClipboardCheck className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f9fc] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Testimonials"
            title="Trusted By Applicants Across Pakistan"
            description="Realistic sample feedback you can replace with verified client reviews after launch."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {businessData.testimonials.map((testimonial, index) => (
              <motion.article key={testimonial.name} {...fadeUp(index * 0.06)} className="rounded-lg border border-[#dbe4ef] bg-white p-6 shadow-sm">
                <div className="mb-5 flex gap-1 text-[#07152f]">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-7 text-[#24344d]">{testimonial.quote}</p>
                <div className="mt-6 border-t border-[#dbe4ef] pt-5">
                  <p className="font-black text-[#07152f]">{testimonial.name}</p>
                  <p className="text-sm text-[#53657d]">{testimonial.city}, Pakistan</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions Clients Ask Most"
            description="Straight answers before you book a consultation."
          />
          <div className="mt-10 divide-y divide-[#dbe4ef] rounded-lg border border-[#dbe4ef] bg-white">
            {faqs.map((faq) => (
              <details key={faq.question} className="group p-5 open:bg-[#f6f9fc]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-black text-[#07152f]">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-sm leading-7 text-[#53657d]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#07152f] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1fr] lg:items-start">
          <motion.div {...fadeUp()}>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#dbe4ef]">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight sm:text-5xl">
              Ready to prepare your visa file?
            </h2>
            <p className="mt-5 text-base leading-8 text-[#dbe4ef]">
              Share your basic profile and our team will guide you about the next practical step for your destination and visa category.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                [Phone, businessData.phoneDisplay, "Call for appointment"],
                [MessageCircle, businessData.whatsappDisplay, "WhatsApp consultation"],
                [Mail, businessData.email, "Email support"],
                [MapPin, businessData.address, businessData.workingHours],
              ].map(([Icon, title, text]) => {
                const ContactIcon = Icon as typeof Phone;
                return (
                  <div key={String(title)} className="flex gap-4 rounded-lg border border-white/[0.12] bg-white/[0.08] p-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-white text-[#07152f]">
                      <ContactIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-black">{String(title)}</p>
                      <p className="mt-1 text-sm text-[#b8c7dc]">{String(text)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <a
              href={getWhatsAppUrl("Assalam-o-Alaikum LQ VISA HUB, I want to book a visa consultation.")}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 text-sm font-black text-[#07152f] transition hover:bg-[#dbe4ef]"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Now
            </a>
          </motion.div>

          <LeadCaptureForm />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#07152f] px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-[#dbe4ef] md:flex-row md:items-center md:justify-between">
          <p className="font-bold text-white">{businessData.name}</p>
          <p>Copyright {currentYear} {businessData.name}. Professional visa guidance in Pakistan.</p>
          <div className="flex gap-4">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#assistant" className="hover:text-white">AI Assistant</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
