import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";
import {
  PHOTOS,
  heroImg,
  aboutImg,
  contactImg,
  artisticImg,
  cpcLogo,
  skillJobsLogo,
  type Category,
  type Photo,
} from "./photos";
import { BrandIcon, BRAND_COLORS, ToolIcon, type EditingTool, type Platform } from "./icons";
import gearBody from "./assets/gear/canon-250d.jpg";
import gear50 from "./assets/gear/canon-50mm.jpg";
import gearZoom from "./assets/gear/canon-18-135.jpg";
import gearFlash from "./assets/gear/flash.jpg";
import { CountUp, Magnetic, Reveal, prefersReducedMotion, useTypewriter } from "./interactive";

const FB_PROFILE = "https://www.facebook.com/muzahid905";
const TELEGRAM = "https://t.me/muzahid905";
const LINKEDIN = "https://www.linkedin.com/in/muzahid905";
const WHATSAPP = "https://wa.me/8801788069388";
const EMAIL = "abusalehmuzahid75@gmail.com";

// Booking email notification: every Book Me submit also emails the full
// details to Muzahid via FormSubmit's free AJAX endpoint, so a booking is
// never lost even if the visitor doesn't send the WhatsApp message.
// (One-time: FormSubmit sends Muzahid an activation email to confirm.)
function sendBookingEmail(b: {
  name: string; contact: string; eventType: string;
  eventDate: string; location: string; details: string;
}) {
  try {
    void fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New booking request: ${b.eventType} — ${b.name}`,
        _template: "table",
        Name: b.name,
        "Phone / WhatsApp": b.contact,
        "Shoot type": b.eventType,
        "Event date": b.eventDate || "Not set",
        Location: b.location || "Not set",
        Details: b.details || "-",
        Source: "Muzahid Photography Portfolio — Book Me form",
      }),
      keepalive: true,
    }).catch(() => {});
  } catch { /* email is a backup channel; never block the booking */ }
}

const MUST_WHATSAPP =
  "To confirm your booking, you must send the WhatsApp message. After submitting, WhatsApp will open — please press Send, otherwise your booking will not be confirmed.";

const SOCIALS: Array<{ platform: Platform; label: string; value: string; href: string }> = [
  { platform: "facebook", label: "Facebook", value: "facebook.com/muzahid905", href: FB_PROFILE },
  { platform: "telegram", label: "Telegram", value: "@muzahid905", href: TELEGRAM },
  { platform: "linkedin", label: "LinkedIn", value: "in/muzahid905", href: LINKEDIN },
  { platform: "whatsapp", label: "WhatsApp", value: "01788-069388", href: WHATSAPP },
  { platform: "email", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
];

function SocialRow({ size = 30 }: { size?: number }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Muzahid on social media">
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${s.label}: ${s.value}`}
          title={`${s.label} — ${s.value}`}
          className="social-btn grid place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2"
          style={{ "--brand": BRAND_COLORS[s.platform] } as CSSProperties}
        >
          <BrandIcon platform={s.platform} size={size} />
        </a>
      ))}
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Muzahid on WhatsApp"
      title="Chat on WhatsApp"
      className="wa-float bottom-safe-offset-5 fixed right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
    >
      <BrandIcon platform="whatsapp" size={34} />
    </a>
  );
}

const CATEGORIES: Array<"All" | Category> = [
  "All",
  "Portrait",
  "Wedding",
  "Event/Seminar",
  "Campus Life",
  "Street/Life",
];

const EVENT_TYPES = [
  "Portrait / Couple Shoot",
  "Wedding / Holud",
  "Event / Seminar Coverage",
  "Campus / Convocation",
  "Birthday / Family",
  "Other",
];


function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function App() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [bookingType, setBookingType] = useState(EVENT_TYPES[0] ?? "Portrait / Couple Shoot");

  const visible = useMemo(
    () => (filter === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === filter)),
    [filter],
  );
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of PHOTOS) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, []);

  const pickCategory = (cat: "All" | Category) => {
    setFilter(cat);
    scrollToId("work");
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Nav />
      <Hero onBook={() => scrollToId("book")} onWork={() => scrollToId("work")} />
      <Marquee />
      <Gallery
        filter={filter}
        setFilter={setFilter}
        visible={visible}
        counts={counts}
        open={(i) => setLightbox(i)}
      />
      <Segments counts={counts} pick={pickCategory} />
      <Services onBook={() => scrollToId("book")} />
      <About />
      <Experience />
      <Gear />
      <BookMe eventType={bookingType} setEventType={setBookingType} />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      {lightbox !== null && visible[lightbox] && (
        <Lightbox
          photos={visible}
          index={lightbox}
          setIndex={setLightbox}
          close={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

function Nav() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const id of ["work", "services", "about", "experience", "gear", "contact"]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(5,8,10,0.88)] backdrop-blur pt-safe transition-shadow ${
        scrolled ? "shadow-[0_10px_36px_rgba(0,0,0,0.55)]" : ""
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[var(--accent)] to-[#34d399]"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-3 px-5 sm:px-8 xl:px-12 py-3">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 text-left"
          aria-label="Muzahid Photography — back to top"
        >
          <span className="mono grid h-9 w-9 place-items-center rounded-lg border border-[var(--accent)] text-sm font-bold text-[var(--accent)]">
            &lt;/&gt;
          </span>
          <span className="leading-none">
            <span className="block text-base font-black tracking-wide">
              MUZAHID<span className="text-[var(--accent)]">.</span>
            </span>
            <span className="mono block text-[10px] tracking-[0.28em] text-[var(--dim)]">
              PHOTOGRAPHY.CS
            </span>
          </span>
        </button>
        <nav className="mono hidden items-center gap-4 text-[13px] text-[var(--dim)] lg:flex" aria-label="Sections">
          {[
            ["work", "01. Work"],
            ["services", "02. Editing"],
            ["about", "03. About"],
            ["experience", "04. Experience"],
            ["gear", "05. Gear"],
            ["contact", "06. Contact"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToId(id ?? "")}
              className={`nav-link hover:text-[var(--accent)] ${active === id ? "nav-active" : ""}`}
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => scrollToId("book")}
          className="btn-pop mono rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] shadow-[0_6px_22px_rgba(34,211,238,0.35)]"
        >
          {"{ Book Me }"}
        </button>
      </div>
    </header>
  );
}

const ROLES = [
  "Professional Event & Corporate Photographer",
  "DIU CPC Core Committee member 2026 (Photographer)",
  "Skill Jobs Media Team Photographer",
  "Photo Editor & Color Grader",
  "100+ Programmes Covered",
  "Portrait & Couple Photographer",
  "Wedding Storyteller",
];

function Hero({ onBook, onWork }: { onBook: () => void; onWork: () => void }) {
  const role = useTypewriter(ROLES);
  const tiltRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const onHeroMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const section = e.currentTarget as HTMLElement;
    const r = section.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(520px circle at ${px * 100}% ${py * 100}%, rgba(34,211,238,0.13), transparent 65%)`;
    }
    if (tiltRef.current) {
      tiltRef.current.style.transform = `perspective(900px) rotateY(${((px - 0.5) * 7).toFixed(2)}deg) rotateX(${((0.5 - py) * 7).toFixed(2)}deg)`;
    }
  };
  const onHeroLeave = () => {
    if (tiltRef.current) tiltRef.current.style.transform = "";
    if (glowRef.current) glowRef.current.style.background = "";
  };

  return (
    <section className="code-bg relative overflow-hidden" onMouseMove={onHeroMove} onMouseLeave={onHeroLeave}>
      <div ref={glowRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="mono pointer-events-none absolute left-3 top-6 hidden text-[11px] leading-5 text-[rgba(138,163,176,0.55)] lg:block" aria-hidden="true">
        <p><span className="text-[#f472b6]">const</span> photographer = <span className="text-[var(--accent)]">new</span> Camera();</p>
        <p><span className="text-[#f472b6]">import</span> {"{ light }"} <span className="text-[#f472b6]">from</span> <span className="text-[#a3e635]">'life'</span>;</p>
        <p><span className="text-[#f472b6]">while</span>(alive){"{"}</p>
        <p className="pl-4">shoot(); edit(); repeat();</p>
        <p>{"}"}</p>
        <p><span className="text-[#f472b6]">return</span> moments;</p>
      </div>
      <div className="mx-auto grid max-w-[1480px] gap-x-10 xl:gap-x-16 px-5 pb-16 pt-8 sm:px-8 xl:px-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        {/* Mobile order: headline/roles, hero photo, terminal, intro.
            Desktop (lg): terminal + headline + intro left, photo right. */}
        <div className="fade-up lg:col-start-1 lg:row-start-2">
          <p className="mono text-xs tracking-[0.22em] text-[var(--accent)] sm:text-sm">
            {"// HELLO WORLD, I FRAME MOMENTS"}
          </p>
          <h1 className="mt-2 whitespace-nowrap text-[15vw] font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl xl:text-9xl">
            MUZA<span className="outline-text">HID</span>
            <span className="text-[var(--accent)]">.</span>
          </h1>
          <p className="mt-4 min-h-14 text-base font-semibold sm:min-h-7 sm:text-lg" aria-label="Professional event and corporate photographer, DIU CPC Core Committee member 2026 (Photographer), Skill Jobs Media Team Photographer, photo editor and color grader, 100+ programmes covered, portrait, couple and wedding photography">
            <span className="text-[var(--accent)]">&gt;</span> {role}
            <span className="cursor-blink ml-0.5 inline-block h-5 w-2 translate-y-1 bg-[var(--accent)]" aria-hidden="true" />
          </p>
          <p className="mono mt-1.5 max-w-xl text-[12px] leading-6 text-[var(--dim)]">
            DIU CPC Core Committee member 2026 (Photographer) <span className="text-[var(--accent)]">|</span> Skill Jobs Media Team
          </p>
        </div>

        <figure ref={tiltRef} className="hero-tilt fade-up relative mx-auto mt-7 w-full max-w-[520px] xl:max-w-[640px] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center">
          <span className="hero-blush" aria-hidden="true" />
          <span className="absolute -left-2 -top-2 z-20 h-8 w-8 border-l-[3px] border-t-[3px] border-[var(--accent)]" aria-hidden="true" />
          <span className="absolute -bottom-2 -right-2 z-20 h-8 w-8 border-b-[3px] border-r-[3px] border-[var(--accent)]" aria-hidden="true" />
          <div className="hero-photo relative overflow-hidden rounded-2xl">
            <img
              src={heroImg}
              alt="Muzahid holding his camera, the code print on his green t-shirt reflected in the lens"
              className="hero-photo-img block h-auto w-full"
              loading="eager"
            />
            <span className="hero-grade" aria-hidden="true" />
            <span className="hero-vignette" aria-hidden="true" />
            <figcaption className="hero-poster">
              <span className="poster-eyebrow mono">{"// status: ready_to_capture"}</span>
              <span className="poster-script">Muzahid is</span>
              <span className="poster-display">
                READY TO <span className="poster-capture">CAPTURE</span>
                <span className="text-[var(--accent)]">.</span>
              </span>
              <span className="poster-sub mono">BOOKINGS OPEN · DIU, SAVAR, DHAKA</span>
            </figcaption>
          </div>
          <span className="mono absolute right-3 top-3 z-20 rounded-full bg-[rgba(5,8,10,0.82)] px-3 py-1.5 text-[11px] backdrop-blur">
            <span className="rec-dot text-[#f87171]">●</span> REC
          </span>
        </figure>

        <div className="fade-up mt-9 lg:col-start-1 lg:row-start-1 lg:mb-7 lg:mt-0">
          <div className="mono max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[rgba(8,14,19,0.92)] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-2 border-b border-[var(--border)] px-5 py-3.5 text-[12px] text-[var(--dim)]">
              <span className="h-3 w-3 rounded-full bg-[#f87171]" />
              <span className="h-3 w-3 rounded-full bg-[#fbbf24]" />
              <span className="h-3 w-3 rounded-full bg-[#34d399]" />
              <span className="ml-3">muzahid@portfolio: ~/</span>
            </div>
            <div className="px-5 py-4 text-[13px] leading-8 sm:text-sm">
              {[
                <>
                  <span className="text-[var(--accent)]">&gt;</span> who_am_i
                  <span className="cursor-blink ml-1.5 inline-block h-4 w-2 translate-y-0.5 bg-[var(--accent)]" aria-hidden="true" />
                </>,
                <>
                  MUZAHID <span className="text-[var(--dim)]">{"//"}</span>{" "}
                  <span className="text-[var(--accent)]">photographer.cs</span>
                </>,
                <span className="text-[var(--dim)]">{"// location: DIU, Savar, Dhaka"}</span>,
                <span className="text-[var(--dim)]">
                  {"// status: "}
                  <span className="rec-dot text-[#34d399]">●</span> open_for_shoots
                </span>,
                <>
                  <span className="text-[var(--accent)]">&gt;</span> ./book_me --now
                  <span className="cursor-blink ml-1.5 inline-block h-4 w-2 translate-y-0.5 bg-[var(--accent)]" aria-hidden="true" />
                </>,
              ].map((line, i) => (
                <p key={i} className="term-line whitespace-pre" style={{ animationDelay: `${150 + i * 220}ms` }}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="fade-up lg:col-start-1 lg:row-start-3">
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-[var(--dim)]">
            Professional coverage for corporate events, seminars and programmes —
            plus weddings, portraits and campus life, framed with passion
            on a Canon EOS 250D.{" "}
            <strong className="font-bold text-[var(--text)]">
              I also edit &amp; color grade photos
            </strong>{" "}
            — when you book me, the photographer and the editor come together,
            so every frame is finished by the same hands that shot it.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <button
                type="button"
                onClick={onBook}
                className="btn-pop rounded-xl bg-[var(--accent)] px-6 py-3.5 font-bold text-[var(--on-accent)] shadow-[0_8px_30px_rgba(34,211,238,0.35)]"
              >
                Book Me →
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={onWork}
                className="btn-pop mono rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 font-semibold hover:border-[var(--accent)]"
              >
                View Portfolio &lt;/&gt;
              </button>
            </Magnetic>
          </div>
          <div className="mt-6">
            <p className="mono mb-2.5 text-[10px] tracking-[0.24em] text-[var(--dim)]">{"// FIND ME HERE — TAP TO OPEN"}</p>
            <SocialRow size={26} />
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-4 gap-y-7 border-t border-[var(--border)] pt-7 sm:grid-cols-4">
            {[
              { to: 100, suffix: "+", label: "PROGRAMMES COVERED" },
              { to: 2, suffix: "+", label: "YEARS EXPERIENCE" },
              { to: PHOTOS.length, suffix: "", label: "FRAMES SHOWN" },
              { to: 5, suffix: "", label: "SEGMENTS" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label.toLowerCase()}</dt>
                <dd className="text-3xl font-black tracking-tight sm:text-4xl">
                  <CountUp to={stat.to} />
                  <span className="text-[var(--accent)]">{stat.suffix}</span>
                </dd>
                <dd className="mono mt-1.5 text-[10px] leading-4 tracking-[0.18em] text-[var(--dim)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["EVENT / SEMINAR", "CORPORATE", "COLOR GRADING", "PHOTO EDITING", "RETOUCHING", "DIU CPC", "SKILL JOBS", "WEDDING", "PORTRAIT", "COUPLE", "CAMPUS LIFE"];
  const row = [...words, ...words];
  return (
    <div className="marquee-wrap overflow-hidden border-y border-[var(--border)] bg-[var(--surface)] py-3" aria-hidden="true">
      <div className="marquee-track flex w-max gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex gap-8">
            {row.map((w, i) => (
              <span key={`${half}-${i}`} className="mono whitespace-nowrap text-sm font-bold tracking-[0.2em] text-[var(--dim)]">
                {w} <span className="text-[var(--accent)]">{"//"}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ code, title, sub }: { code: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-10">
      <div className="flex items-center gap-4">
        <p className="mono shrink-0 text-[11px] font-bold tracking-[0.28em] text-[var(--accent)]">{code}</p>
        <span className="h-px flex-1 bg-gradient-to-r from-[rgba(34,211,238,0.45)] to-transparent" aria-hidden="true" />
      </div>
      <h2 className="mt-3 text-balance text-3xl font-black tracking-tight sm:text-[2.6rem] sm:leading-[1.05]">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[var(--dim)]">{sub}</p>}
    </Reveal>
  );
}

function Gallery({
  filter,
  setFilter,
  visible,
  counts,
  open,
}: {
  filter: "All" | Category;
  setFilter: (c: "All" | Category) => void;
  visible: Photo[];
  counts: Map<string, number>;
  open: (index: number) => void;
}) {
  // Masonry columns filled round-robin (1,2 across the top, then 3,4…)
  // so Muzahid's chosen sequence reads left-to-right at the top of the
  // gallery instead of running down one CSS column first.
  const [columnCount, setColumnCount] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1280px)").matches
        ? 4
        : window.matchMedia("(min-width: 768px)").matches
          ? 3
          : 2
      : 2,
  );
  useEffect(() => {
    const mqMd = window.matchMedia("(min-width: 768px)");
    const mqXl = window.matchMedia("(min-width: 1280px)");
    const onChange = () => setColumnCount(mqXl.matches ? 4 : mqMd.matches ? 3 : 2);
    onChange();
    mqMd.addEventListener("change", onChange);
    mqXl.addEventListener("change", onChange);
    return () => {
      mqMd.removeEventListener("change", onChange);
      mqXl.removeEventListener("change", onChange);
    };
  }, []);
  const columns = useMemo(() => {
    const cols: Array<Array<{ photo: Photo; index: number }>> = Array.from(
      { length: columnCount },
      () => [],
    );
    visible.forEach((photo, index) => {
      cols[index % columnCount]?.push({ photo, index });
    });
    return cols;
  }, [visible, columnCount]);
  return (
    <section id="work" className="mx-auto max-w-[1480px] scroll-mt-24 px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
      <SectionHead
        code="// SELECTED_WORK"
        title="Latest Frames"
        sub="A curated collection of moments — people, emotions & stories. Tap any frame to see it big."
      />
      <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Filter photos by segment">
        {CATEGORIES.map((cat) => {
          const active = filter === cat;
          const n = cat === "All" ? PHOTOS.length : (counts.get(cat) ?? 0);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={active}
              className={`pill mono rounded-full px-4 py-2 text-[13px] font-semibold ${
                active
                  ? "scale-105 bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_6px_22px_rgba(34,211,238,0.4)]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--dim)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--text)]"
              }`}
            >
              {cat} <span className={active ? "" : "text-[var(--accent)]"}>{n}</span>
            </button>
          );
        })}
      </div>
      <div key={filter} className="flex items-start gap-3 md:gap-4">
        {columns.map((column, colIndex) => (
          <div key={colIndex} className="min-w-0 flex-1">
            {column.map(({ photo, index: i }) => {
              // Wide frames are short cards: the usual caption block would
              // cover most of the picture, so landscape cards get a compact
              // bottom-left caption (extra-wide ones even smaller, one-line
              // title) and the gradient stays tight to the bottom edge.
              // Portrait/square cards keep the original caption untouched.
              const wide = photo.w > photo.h;
              const xwide = photo.w / photo.h >= 1.7;
              // Long titles on wide (short) cards wrap to two lines and
              // cover the photo (e.g. "Nuri Sir, Head of CSE Department"), so
              // they get an even more compact caption: smaller type,
              // tighter gradient, photo stays highlighted.
              const longTitle = wide && !xwide && photo.title.length >= 19;
              return (
              <button
                key={photo.id}
                type="button"
                onClick={() => open(i)}
                aria-label={`Open photo: ${photo.title} (${photo.category})`}
                style={{ animationDelay: `${Math.min(i, 14) * 45}ms` }}
                className="photo-card card-in group relative mb-3 block w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left shadow-[0_10px_30px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:mb-4"
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} — ${photo.category} photography by Muzahid`}
                  width={photo.w}
                  height={photo.h}
                  loading="lazy"
                  className="h-auto w-full"
                />
                <span className="shine" aria-hidden="true" />
                <span
                  className={`card-chip absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent ${
                    xwide
                      ? "from-[rgba(3,6,8,0.88)] via-[rgba(3,6,8,0.3)] px-3 pb-2 pt-5 [text-shadow:0_1px_8px_rgba(0,0,0,0.85)] md:pb-2.5 md:pt-6 lg:px-4 lg:pb-3.5 lg:pt-12"
                      : longTitle
                        ? "from-[rgba(3,6,8,0.88)] via-[rgba(3,6,8,0.28)] px-2.5 pb-2 pt-4 [text-shadow:0_1px_8px_rgba(0,0,0,0.85)] md:px-3 md:pt-5 lg:px-4 lg:pb-3 lg:pt-10"
                        : wide
                        ? "from-[rgba(3,6,8,0.88)] via-[rgba(3,6,8,0.32)] px-3 pb-2.5 pt-7 [text-shadow:0_1px_8px_rgba(0,0,0,0.85)] lg:px-4 lg:pb-3.5 lg:pt-12"
                        : "from-[rgba(3,6,8,0.9)] via-[rgba(3,6,8,0.38)] px-4 pb-3.5 pt-12"
                  }`}
                >
                  <span
                    className={`mono block text-[var(--accent)] ${
                      xwide || longTitle
                        ? "text-[8px] leading-tight tracking-[0.14em] md:text-[9px] lg:text-[10px] lg:tracking-[0.2em]"
                        : wide
                          ? "text-[9px] leading-tight tracking-[0.16em] lg:text-[10px] lg:tracking-[0.2em]"
                          : "text-[10px] tracking-[0.2em]"
                    }`}
                  >
                    {photo.category.toUpperCase()}
                  </span>
                  <span
                    className={`block font-bold ${
                      xwide
                        ? "truncate text-[12px] leading-tight md:text-[13px] lg:overflow-visible lg:whitespace-normal lg:text-[15px] lg:leading-snug"
                        : longTitle
                          ? "text-[11px] leading-[1.15] md:text-[12px] lg:text-[14px] lg:leading-snug"
                          : wide
                          ? "text-[13px] leading-tight lg:text-[15px] lg:leading-snug"
                          : "text-[15px] leading-snug"
                    }`}
                  >
                    {photo.title}
                  </span>
                </span>
              </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="mono mt-4 text-center text-xs text-[var(--dim)]">
        {"// showing "}{visible.length}{" of "}{PHOTOS.length}{" frames — shot & color graded by Muzahid"}
      </p>
    </section>
  );
}

function Segments({
  counts,
  pick,
}: {
  counts: Map<string, number>;
  pick: (c: "All" | Category) => void;
}) {
  const items: Array<{ cat: Category; blurb: string; tag: string }> = [
    { cat: "Portrait", blurb: "Single & couple shoots — the eye-catchy frames people stop scrolling for.", tag: "portrait.cs" },
    { cat: "Wedding", blurb: "Bride, groom, holud colors and the kabin signing — the day, kept forever.", tag: "wedding.cs" },
    { cat: "Event/Seminar", blurb: "Seminars, CPC programmes and stage moments, covered end to end.", tag: "event.cs" },
    { cat: "Campus Life", blurb: "Convocation caps, friends between classes, DIU in its everyday glory.", tag: "campus.cs" },
    { cat: "Street/Life", blurb: "Fishing at dusk, kashful sunsets, a white cat with attitude.", tag: "street.cs" },
  ];
  return (
    <section className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1480px] px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
        <SectionHead code="// SEGMENTS" title="What I Shoot" sub="Pick a segment to jump straight into those frames." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((item, i) => (
            <Reveal key={item.cat} delay={i * 70}>
              <button
                type="button"
                onClick={() => pick(item.cat)}
                aria-label={`View ${item.cat} photos`}
                className="lift-card group h-full w-full rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left"
              >
                <span className="mono text-[11px] text-[var(--accent)]">{item.tag}</span>
                <span className="mt-1.5 flex items-baseline justify-between gap-2">
                  <span className="text-xl font-black">{item.cat}</span>
                  <span className="mono whitespace-nowrap text-sm text-[var(--dim)]">
                    {counts.get(item.cat) ?? 0} frames <span className="card-arrow text-[var(--accent)]">→</span>
                  </span>
                </span>
                <span className="mt-2 block text-sm leading-6 text-[var(--dim)]">{item.blurb}</span>
              </button>
            </Reveal>
          ))}
          <Reveal delay={items.length * 70}>
            <button
              type="button"
              onClick={() => scrollToId("book")}
              aria-label="Book Muzahid for a shoot"
              className="lift-card h-full w-full rounded-3xl bg-[var(--accent)] p-6 text-left text-[var(--on-accent)] shadow-[0_14px_36px_rgba(34,211,238,0.3)]"
            >
              <span className="mono text-[11px] font-bold">book_me.cs</span>
              <span className="mt-1.5 block text-xl font-black">Your moment next?</span>
              <span className="mt-2 block text-sm font-medium leading-6">
                Tell me the date and the story — I&apos;ll bring the camera
                and the grade. <span className="card-arrow">→</span>
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ kind }: { kind: "grade" | "retouch" | "edit" | "both" }) {
  const paths: Record<typeof kind, React.ReactNode> = {
    grade: (
      <>
        <path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" />
        <circle cx="15" cy="7" r="2" />
        <circle cx="9" cy="12" r="2" />
        <circle cx="17" cy="17" r="2" />
      </>
    ),
    retouch: (
      <>
        <path d="M12 3l1.7 4.6L18 9.2l-4.3 1.6L12 15.4l-1.7-4.6L6 9.2l4.3-1.6L12 3Z" />
        <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
      </>
    ),
    edit: (
      <>
        <path d="M6 3v14a2 2 0 0 0 2 2h13" />
        <path d="M3 8h14a2 2 0 0 1 2 2v11" />
      </>
    ),
    both: (
      <>
        <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
        <circle cx="12" cy="14" r="3.5" />
      </>
    ),
  };
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[kind]}
    </svg>
  );
}

function GradeCompare() {
  const [pos, setPos] = useState(50);
  const demo = PHOTOS.find((p) => p.id === "w-bride-closeup") ?? PHOTOS[0];
  if (!demo) return null;
  return (
    <figure>
      <div className="grade-wrap relative overflow-hidden rounded-3xl border border-[rgba(34,211,238,0.4)] shadow-[0_24px_60px_rgba(0,0,0,0.55),0_0_36px_rgba(34,211,238,0.12)]">
        <img
          src={demo.src}
          alt={`${demo.title} with Muzahid's color grade applied`}
          width={demo.w}
          height={demo.h}
          loading="lazy"
          draggable={false}
          className="block h-auto w-full select-none [filter:saturate(1.18)_contrast(1.06)]"
        />
        <img
          src={demo.src}
          alt=""
          aria-hidden="true"
          width={demo.w}
          height={demo.h}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 block h-full w-full select-none object-cover [filter:saturate(0.32)_contrast(0.8)_brightness(1.1)]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <span className="mono absolute left-3 top-3 rounded-full bg-[rgba(3,6,8,0.78)] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-[#cbd5e1] backdrop-blur">
          FLAT FRAME
        </span>
        <span className="mono absolute right-3 top-3 rounded-full bg-[var(--accent)] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-[var(--on-accent)]">
          COLOR GRADED
        </span>
        <span
          className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-[var(--accent)] shadow-[0_0_18px_rgba(34,211,238,0.9)]"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        />
        <span
          className="mono pointer-events-none absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[var(--accent)] bg-[rgba(5,8,10,0.88)] text-sm font-black text-[var(--accent)] shadow-[0_10px_28px_rgba(0,0,0,0.6)] backdrop-blur"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          {"<>"}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare a flat frame with Muzahid's color graded finish"
          className="grade-range absolute inset-0 h-full w-full cursor-ew-resize"
        />
      </div>
      <figcaption className="mono mt-3 text-[11px] leading-5 text-[var(--dim)]">
        {"// live grade preview — drag the handle. flat in, feeling out: that is what grading does."}
      </figcaption>
    </figure>
  );
}

function Services({ onBook }: { onBook: () => void }) {
  const services: Array<{
    kind: "grade" | "edit";
    tag: string;
    title: string;
    blurb: string;
    chips: string[];
  }> = [
    {
      kind: "grade",
      tag: "color_grading.cs",
      title: "Color Grading",
      blurb:
        "Cinematic tones, rich color and skin tones that still look like skin — graded frame by frame in Lightroom, never one filter slapped on everything.",
      chips: ["Cinematic tones", "Skin-tone safe", "Consistent series"],
    },
    {
      kind: "edit",
      tag: "full_edit.cs",
      title: "Full Editing & Retouching",
      blurb:
        "Light, crop, cleanup and natural retouching — blemishes softened, distractions removed, details sharpened. You on your best day, ready to post or print.",
      chips: ["Natural retouch", "Cleanup", "Ready to post"],
    },
  ];
  const tools: Array<{ name: string; tool: EditingTool }> = [
    { name: "Adobe Lightroom", tool: "lightroom" },
    { name: "Adobe Photoshop", tool: "photoshop" },
    { name: "Snapseed", tool: "snapseed" },
    { name: "Picsart", tool: "picsart" },
  ];
  return (
    <section id="services" className="code-bg scroll-mt-24">
      <div className="mx-auto max-w-[1480px] px-5 py-12 sm:px-8 xl:px-12 sm:py-16">
        <SectionHead
          code="// EDITING_&_COLOR_GRADING"
          title="I Don't Just Shoot. I Edit Too."
          sub="Every frame above was shot and graded by Muzahid — photographer and editor in one person, from the first click to the final frame."
        />
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Reveal>
            <GradeCompare />
          </Reveal>
          <div className="grid gap-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <article className="lift-card rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[rgba(34,211,238,0.4)] bg-[rgba(34,211,238,0.1)] text-[var(--accent)]">
                      <ServiceIcon kind={s.kind} />
                    </span>
                    <div className="min-w-0">
                      <p className="mono text-[10px] tracking-[0.2em] text-[var(--accent)]">{s.tag}</p>
                      <h3 className="mt-1 text-lg font-black leading-snug tracking-tight">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-[var(--dim)]">{s.blurb}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${s.title} includes`}>
                        {s.chips.map((chip) => (
                          <li
                            key={chip}
                            className="mono rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[10px] font-semibold text-[var(--dim)]"
                          >
                            {chip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={160}>
              <div className="rounded-3xl border border-[rgba(34,211,238,0.45)] bg-[linear-gradient(135deg,rgba(34,211,238,0.14),rgba(20,184,166,0.06)_55%,transparent)] p-5 sm:p-6">
                <p className="mono text-[11px] font-bold tracking-[0.22em] text-[var(--accent)]">
                  {"// EDITING_TOOLS"}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Editing apps Muzahid works with">
                  {tools.map(({ name, tool }) => (
                    <li
                      key={tool}
                      className="contact-card flex items-center gap-2.5 rounded-2xl border border-[rgba(34,211,238,0.5)] bg-[rgba(34,211,238,0.1)] py-2 pl-2 pr-4"
                    >
                      <ToolIcon tool={tool} size={30} className="brand-icon shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]" />
                      <span className="mono text-xs font-bold text-[var(--text)]">{name}</span>
                    </li>
                  ))}
                  <li className="mono flex items-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--dim)]">
                    + more editing apps as needed
                  </li>
                </ul>
                <p className="mt-4 flex items-start gap-2.5 text-sm leading-6">
                  <span aria-hidden="true" className="mono mt-0.5 font-black text-[var(--accent)]">
                    {"//"}
                  </span>
                  <span>
                    <strong className="font-black text-[var(--text)]">
                      Want editing included with your shoot?
                    </strong>{" "}
                    <span className="text-[var(--dim)]">
                      Just mention it in your booking details.
                    </span>
                  </span>
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={onBook}
                      className="btn-pop rounded-xl bg-[var(--accent)] px-6 py-3 font-black text-[var(--on-accent)] shadow-[0_8px_30px_rgba(34,211,238,0.4)]"
                    >
                      Book Me →
                    </button>
                  </Magnetic>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Ask Muzahid about photo editing on WhatsApp"
                    className="btn-pop inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 font-bold hover:border-[#25D366]"
                  >
                    <BrandIcon platform="whatsapp" size={22} />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const rows: Array<[string, string]> = [
    ["name", '"Muzahid"'],
    ["university", '"Daffodil International University"'],
    ["department", '"CSE — Batch 69"'],
    ["section", '"CSE 69_M (CR)"'],
    ["roles", '["DIU CPC Core Committee member 2026 (Photographer)", "Skill Jobs Media Team"]'],
    ["editing", '"color grading & retouching — Lightroom, Photoshop, Snapseed, Picsart"'],
    ["camera", '"Canon EOS 250D"'],
    ["base", '"DIU, Savar, Dhaka"'],
  ];
  return (
    <section id="about" className="mx-auto max-w-[1480px] scroll-mt-24 px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
      <SectionHead code="// ABOUT_ME" title="Behind the Lens" />
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative mx-auto w-full max-w-[430px] xl:max-w-[500px]">
            <div className="hero-blush about-blush" aria-hidden="true" />
            <div className="about-photo hero-photo relative overflow-hidden rounded-2xl">
              <img
                src={aboutImg}
                alt="Muzahid at work holding a Ronin gimbal camera rig at an event"
                className="hero-photo-img block aspect-[4/5] w-full object-cover"
                style={{ objectPosition: "50% 82%" }}
                loading="lazy"
              />
              <div className="hero-grade" aria-hidden="true" />
              <div className="hero-vignette" aria-hidden="true" />
              <div className="about-poster" aria-hidden="true">
                <p className="poster-eyebrow mono">{"// mode: event_coverage"}</p>
                <p className="poster-script">On Duty</p>
                <p className="poster-sub mono">RONIN · DIU, SAVAR, DHAKA</p>
              </div>
            </div>
            <img
              src={artisticImg}
              alt="Artistic grainy close-up of Muzahid's Canon camera lens under neon light"
              className="absolute -bottom-5 -right-3 z-10 hidden w-32 rotate-3 rounded-xl border-2 border-[var(--accent)] object-cover shadow-2xl transition-transform duration-300 hover:rotate-0 hover:scale-105 sm:block"
              loading="lazy"
            />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="text-lg font-semibold leading-8">
            I&apos;m Muzahid — a CSE student at Daffodil International University who
            frames moments between classes, code and campus programmes.
          </p>
          <p className="mt-3 leading-7 text-[var(--dim)]">
            Not a beginner, and not claiming to be a veteran either — I&apos;m the
            photographer who keeps showing up: CPC seminars, Skill Jobs events,
            section programmes, weddings and portrait shoots around DIU, Savar, Dhaka. And
            the work doesn&apos;t end at the shutter — I color grade and edit every
            frame myself — when you book me, the photographer and the editor
            come together. If it matters to you, I&apos;ll make sure it&apos;s remembered beautifully.
          </p>
          <div className="mono mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[13px] leading-7">
            <p>
              <span className="text-[#f472b6]">const</span>{" "}
              <span className="text-[var(--accent)]">muzahid</span> = {"{"}
            </p>
            {rows.map(([key, value]) => (
              <p key={key} className="code-row break-words px-2 pl-5">
                <span className="text-[#93c5fd]">{key}</span>
                <span className="text-[var(--dim)]">: </span>
                <span className="text-[#a3e635]">{value}</span>
                <span className="text-[var(--dim)]">,</span>
              </p>
            ))}
            <p>{"};"}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-y border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-[1480px] scroll-mt-24 px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
        <SectionHead
          code="// EXPERIENCE"
          title="Where I Shoot"
          sub="Real teams, real programmes — this is where the frames above come from."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <Reveal>
          <article className="lift-card h-full rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7">
            <div className="flex h-24 items-center justify-center rounded-2xl bg-white px-5 py-4 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
              <img
                src={cpcLogo}
                alt="DIU CPC — Computer & Programming Club official logo"
                className="max-h-[4.5rem] w-auto max-w-full object-contain"
                loading="lazy"
              />
            </div>
            <h3 className="mt-5 text-balance text-lg font-black leading-snug tracking-tight">
              DIU CPC Core Committee member 2026 (Photographer)
            </h3>
            <p className="mono mt-1 text-[11px] tracking-[0.16em] text-[var(--accent)]">
              COMPUTER &amp; PROGRAMMING CLUB · DEPT. OF CSE
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--dim)]">
              Covering CPC seminars and programmes — from Hacker Mindset sessions
              to Ekushey tributes — as part of the core committee.
            </p>
          </article>
          </Reveal>

          <Reveal delay={110}>
          <article className="lift-card h-full rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7">
            <div className="flex h-24 items-center justify-center rounded-2xl bg-white px-5 py-4 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
              <img
                src={skillJobsLogo}
                alt="Skill.Jobs official logo"
                className="max-h-14 w-auto max-w-full object-contain"
                loading="lazy"
              />
            </div>
            <h3 className="mt-5 text-balance text-lg font-black leading-snug tracking-tight">Skill Jobs Media Team</h3>
            <p className="mono mt-1 text-[11px] tracking-[0.16em] text-[var(--accent)]">
              MEDIA TEAM · EVENT COVERAGE
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--dim)]">
              Shooting Skill Jobs seminars and sessions — speakers, stage and the
              audience moments in between.
            </p>
          </article>
          </Reveal>

          <Reveal delay={220}>
          <article className="lift-card h-full rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-7">
            <div className="code-bg flex h-24 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
              <span className="mono text-3xl font-black tracking-tight">
                CSE <span className="text-[var(--accent)]">69_M</span>
              </span>
            </div>
            <h3 className="mt-5 text-balance text-lg font-black leading-snug tracking-tight">
              CSE 69_M — Class Representative
            </h3>
            <p className="mono mt-1 text-[11px] tracking-[0.16em] text-[var(--accent)]">
              DAFFODIL INTERNATIONAL UNIVERSITY
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--dim)]">
              CR of section CSE 69_M and the person behind the camera at section
              events, picnics and campus programmes.
            </p>
          </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Gear() {
  const items = [
    {
      img: gearBody,
      alt: "Canon EOS 250D camera body",
      tag: "body.cs",
      name: "Canon EOS 250D",
      role: "Main camera body",
      blurb: "The body behind every frame on this page — light, fast and always in the bag.",
    },
    {
      img: gear50,
      alt: "Canon 50mm prime lens",
      tag: "prime.cs",
      name: "50mm Prime Lens",
      role: "Portraits & couples",
      blurb: "For the eye-catchy portrait and couple frames — creamy background, sharp subject.",
    },
    {
      img: gearZoom,
      alt: "Canon 18-135mm USM zoom lens",
      tag: "zoom.cs",
      name: "18-135mm USM Zoom",
      role: "Events & seminars",
      blurb: "Wide stage to tight speaker close-up without changing lenses mid-programme.",
    },
    {
      img: gearFlash,
      alt: "External speedlite flash",
      tag: "flash.cs",
      name: "External Flash",
      role: "Low light & weddings",
      blurb: "Clean light after dark — holud, wedding and indoor event coverage.",
    },
  ];
  return (
    <section id="gear" className="mx-auto max-w-[1480px] scroll-mt-24 px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
      <SectionHead
        code="// MY_GEAR"
        title="Inside the Camera Bag"
        sub="A small, honest kit — mastered deeply instead of collected endlessly."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.name} delay={i * 80}>
            <article className="lift-card group h-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex h-36 items-center justify-center bg-white p-4 sm:h-44 sm:p-5">
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  className="max-h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-4 sm:p-5">
                <p className="mono text-[10px] tracking-[0.2em] text-[var(--accent)]">{item.tag}</p>
                <h3 className="mt-1.5 text-base font-black leading-snug tracking-tight sm:text-lg">{item.name}</h3>
                <p className="mono mt-1 text-[10px] uppercase tracking-[0.16em] text-[var(--dim)]">{item.role}</p>
                <p className="mt-2.5 hidden text-sm leading-6 text-[var(--dim)] sm:block">{item.blurb}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BookMe({
  eventType,
  setEventType,
}: {
  eventType: string;
  setEventType: (t: string) => void;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please tell Muzahid your name.");
    if (contact.trim().length < 5) return setError("Please add a phone or WhatsApp number so Muzahid can reach you.");
    setError("");
    const lines = [
      `Assalamu alaikum Muzahid! I'm ${name.trim()}.`,
      `I want to book you for: ${eventType}`,
      eventDate ? `Date: ${eventDate}` : "",
      location.trim() ? `Location: ${location.trim()}` : "",
      `My number: ${contact.trim()}`,
      details.trim() ? `Details: ${details.trim()}` : "",
    ].filter(Boolean);
    sendBookingEmail({
      name: name.trim(), contact: contact.trim(), eventType,
      eventDate, location: location.trim(), details: details.trim(),
    });
    window.open(`${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noreferrer");
    setDone(true);
  };

  const waText = encodeURIComponent(
    `Assalamu alaikum Muzahid! I'm ${name || "..."}. I want to book you for ${eventType}${eventDate ? ` on ${eventDate}` : ""}${location ? ` at ${location}` : ""}.`,
  );

  return (
    <section id="book" className="code-bg scroll-mt-24">
      <div className="mx-auto max-w-[1480px] px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
        <SectionHead
          code="// BOOK_ME"
          title="Book a Shoot"
          sub="Portrait, couple, wedding, event — and every shoot comes with Muzahid's own color grading & editing, because the photographer and the editor are the same person. Drop the details and Muzahid will get back to you. Prefer chatting? WhatsApp is one tap away."
        />
        <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {done ? (
            <div className="rounded-2xl border border-[var(--accent)] bg-[var(--surface)] p-7" role="status">
              <p className="mono text-sm text-[var(--accent)]">{"// request_sent ✓"}</p>
              <h3 className="mt-2 text-2xl font-black">Thank you, {name.split(" ")[0]}!</h3>
              <p className="mt-2 leading-7 text-[var(--dim)]">
                Your booking request for <strong className="text-[var(--text)]">{eventType}</strong>
                {eventDate ? <> on <strong className="text-[var(--text)]">{eventDate}</strong></> : null} is
                ready in WhatsApp, and the details have also been emailed to Muzahid — so your booking won't be lost.
                Muzahid will reply to you at <strong className="text-[var(--text)]">{contact}</strong> soon.
              </p>
              <p role="alert" className="mt-4 rounded-lg border border-[#f59e0b] bg-[rgba(245,158,11,0.12)] px-4 py-3 font-semibold leading-7 text-[#fcd34d]">
                ⚠ Final step: To confirm your booking, you must send the WhatsApp message. Please press <strong>Send</strong> in WhatsApp — otherwise your booking will not be confirmed.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`${WHATSAPP}?text=${waText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-pop inline-flex items-center gap-2.5 rounded-xl bg-[#22c55e] px-5 py-3 font-bold text-[#04150a]"
                >
                  <BrandIcon platform="whatsapp" size={24} />
                  Send on WhatsApp to Confirm →
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false);
                    setDetails("");
                  }}
                  className="rounded-xl border border-[var(--border)] px-5 py-3 font-semibold"
                >
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-7" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="bk-name" className="mono mb-1.5 block text-[11px] tracking-[0.16em] text-[var(--dim)]">
                    YOUR NAME *
                  </label>
                  <input
                    id="bk-name"
                    maxLength={120} required
                    className="field"
                    placeholder="e.g. Rahim Uddin"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="bk-contact" className="mono mb-1.5 block text-[11px] tracking-[0.16em] text-[var(--dim)]">
                    PHONE / WHATSAPP *
                  </label>
                  <input
                    id="bk-contact"
                    maxLength={60} required
                    className="field"
                    placeholder="01XXXXXXXXX"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </div>
                <div className="sm:col-span-2">
                  <span id="bk-type-label" className="mono mb-1.5 block text-[11px] tracking-[0.16em] text-[var(--dim)]">
                    SHOOT TYPE
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-labelledby="bk-type-label">
                    {EVENT_TYPES.map((t) => {
                      const active = eventType === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setEventType(t)}
                          aria-pressed={active}
                          className={`pill rounded-full px-3.5 py-2 text-[13px] font-semibold ${
                            active
                              ? "scale-105 bg-[var(--accent)] text-[var(--on-accent)] shadow-[0_6px_20px_rgba(34,211,238,0.4)]"
                              : "border border-[var(--border)] bg-[var(--bg)] text-[var(--dim)] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--text)]"
                          }`}
                        >
                          {active ? "✓ " : ""}{t}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label htmlFor="bk-date" className="mono mb-1.5 block text-[11px] tracking-[0.16em] text-[var(--dim)]">
                    EVENT DATE
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    className="field"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bk-location" className="mono mb-1.5 block text-[11px] tracking-[0.16em] text-[var(--dim)]">
                    LOCATION
                  </label>
                  <input
                    id="bk-location"
                    maxLength={160}
                    className="field"
                    placeholder="e.g. DIU Campus, Dhanmondi, Savar…"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bk-details" className="mono mb-1.5 block text-[11px] tracking-[0.16em] text-[var(--dim)]">
                    DETAILS
                  </label>
                  <textarea
                    id="bk-details"
                    maxLength={1200}
                    className="field min-h-24 resize-y"
                    placeholder="Tell Muzahid about your plan — the people, the vibe, and the look you want for the final grade…"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>
              </div>
              {error && (
                <p role="alert" className="mt-4 rounded-lg border border-[#f87171] bg-[rgba(248,113,113,0.1)] px-4 py-3 text-sm text-[#fca5a5]">
                  {error}
                </p>
              )}
              <p role="note" className="mt-4 rounded-lg border border-[#f59e0b] bg-[rgba(245,158,11,0.1)] px-4 py-3 text-sm font-semibold leading-6 text-[#fcd34d]">
                ⚠ {MUST_WHATSAPP}
              </p>
              <button
                type="submit"
                className="btn-pop mt-5 w-full rounded-xl bg-[var(--accent)] px-6 py-3.5 font-black text-[var(--on-accent)] shadow-[0_10px_30px_rgba(34,211,238,0.35)] sm:w-auto"
              >
                Send Booking Request on WhatsApp →
              </button>
              <p className="mono mt-3 text-[11px] text-[var(--dim)]">
                {"// booking details are emailed to Muzahid instantly + WhatsApp opens ready to send"}
              </p>
            </form>
          )}

          <aside className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-7">
            <p className="mono text-[11px] tracking-[0.2em] text-[var(--accent)]">{"// FASTEST_REPLY"}</p>
            <h3 className="mt-2 text-xl font-black">Chat directly</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--dim)]">
              Booking a date, asking about packages, or just saying salam —
              WhatsApp and Telegram are where Muzahid replies fastest.
            </p>
            <div className="mt-5 grid gap-2.5">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp: 01788-069388" className="btn-pop flex items-center justify-center gap-2.5 rounded-xl bg-[#22c55e] px-5 py-3 font-black text-[#04150a]">
                <BrandIcon platform="whatsapp" size={28} />
                WhatsApp · 01788-069388
              </a>
              <a href={TELEGRAM} target="_blank" rel="noreferrer" aria-label="Telegram: @muzahid905" className="btn-pop flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border)] px-5 py-2.5 font-semibold hover:border-[#229ED9]">
                <BrandIcon platform="telegram" size={28} />
                Telegram · @muzahid905
              </a>
              <a href={`mailto:${EMAIL}`} aria-label={`Email: ${EMAIL}`} className="btn-pop mono flex items-center justify-center gap-2.5 break-all rounded-xl border border-[var(--border)] px-5 py-2.5 text-center text-[13px] font-semibold hover:border-[#EA4335]">
                <BrandIcon platform="email" size={28} />
                {EMAIL}
              </a>
            </div>
            <p className="mono mt-5 text-[11px] leading-5 text-[var(--dim)]">
              {"// status: "}<span className="text-[#34d399]">●</span> open_for_shoots
              <br />
              {"// base: DIU, Savar, Dhaka — shoots on campus & in the city"}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="contact" className="mx-auto max-w-[1480px] scroll-mt-24 px-5 py-16 sm:px-8 xl:px-12 sm:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="relative mx-auto w-full max-w-sm xl:max-w-md">
        <figure className="relative">
          <img
            src={contactImg}
            alt="Muzahid in a red check shirt holding his Canon camera"
            className="h-auto w-full rounded-2xl border border-[var(--border)]"
            loading="lazy"
          />
          <figcaption className="mono absolute bottom-3 left-3 rounded-lg bg-[rgba(5,8,10,0.82)] px-3 py-2 text-[11px] text-[var(--accent)] backdrop-blur">
            {"// that's me — say salam"}
          </figcaption>
        </figure>
        </Reveal>
        <div>
          <SectionHead
            code="// CONTACT"
            title="Let's Frame Your Story"
            sub="Follow the work, or reach out to book a shoot — every door below leads to Muzahid."
          />
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {SOCIALS.map((link, i) => (
              <li key={link.label} className={link.platform === "email" ? "sm:col-span-2" : ""}>
                <Reveal delay={i * 60}>
                  <div
                    className="contact-card group flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5"
                    style={{ "--brand": BRAND_COLORS[link.platform] } as CSSProperties}
                  >
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${link.label}: ${link.value} (opens directly)`}
                      className="flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <span className="brand-icon shrink-0">
                        <BrandIcon platform={link.platform} size={42} />
                      </span>
                      <span className="min-w-0">
                        <span className="mono block text-[10px] tracking-[0.2em] text-[var(--dim)]">
                          {link.label.toUpperCase()}
                        </span>
                        <span className="block break-all text-sm font-bold">{link.value}</span>
                      </span>
                      <span className="ml-auto shrink-0 text-[var(--dim)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--text)]" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                    {link.platform === "email" && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                        className="pill mono shrink-0 rounded-lg border border-[var(--border)] px-3 py-2 text-[11px] font-bold hover:border-[#EA4335]"
                      >
                        {copied ? "Copied ✓" : "Copy"}
                      </button>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mono mt-4 text-[11px] text-[var(--dim)]" role="status" aria-live="polite">
            {copied ? "// email copied to clipboard ✓" : "// tap any logo — it opens Muzahid directly"}
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] pb-safe">
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 xl:px-12 pb-24 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-lg font-black">
              MUZAHID<span className="text-[var(--accent)]">.</span>
            </p>
            <p className="mono mt-1 text-[11px] text-[var(--dim)]">{"{ code. capture. grade. create. }"}</p>
          </div>
          <SocialRow size={24} />
        </div>
        <div className="mono mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5 text-[11px] text-[var(--dim)]">
          <span>© {new Date().getFullYear()} MUZAHID — ALL FRAMES RESERVED</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="pill rounded-full border border-[var(--border)] px-3.5 py-1.5 font-bold text-[var(--accent)] hover:border-[var(--accent)]"
            aria-label="Back to top"
          >
            ↑ back to top
          </button>
          <span>SHOT ON CANON EOS 250D · DIU, SAVAR, DHAKA</span>
        </div>
      </div>
    </footer>
  );
}

function Lightbox({
  photos,
  index,
  setIndex,
  close,
}: {
  photos: Photo[];
  index: number;
  setIndex: (i: number) => void;
  close: () => void;
}) {
  const photo = photos[index];
  const touchX = useRef<number | null>(null);
  const next = () => setIndex((index + 1) % photos.length);
  const prev = () => setIndex((index - 1 + photos.length) % photos.length);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setIndex((index + 1) % photos.length);
      if (e.key === "ArrowLeft") setIndex((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, photos.length, close, setIndex]);

  if (!photo) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[rgba(2,4,6,0.96)] backdrop-blur"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.title}`}
      onClick={close}
    >
      <div className="flex items-center justify-between px-4 py-3 pt-safe">
        <p className="mono text-xs text-[var(--dim)]">
          {index + 1} / {photos.length} ·{" "}
          <span className="text-[var(--accent)]">{photo.category.toUpperCase()}</span>
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Close photo viewer"
          className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-lg"
        >
          ✕
        </button>
      </div>
      <div
        className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          const end = e.changedTouches[0]?.clientX;
          touchX.current = null;
          if (start === null || end === undefined) return;
          if (start - end > 48) next();
          else if (end - start > 48) prev();
        }}
      >
        <img
          key={photo.id}
          src={photo.src}
          alt={`${photo.title} — ${photo.category} photography by Muzahid`}
          width={photo.w}
          height={photo.h}
          className="lightbox-img h-auto max-h-full w-auto max-w-full rounded-lg object-contain"
          draggable={false}
        />
        <button
          type="button"
          aria-label="Previous photo"
          onClick={prev}
          className="btn-pop absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[rgba(11,17,22,0.85)] text-xl hover:border-[var(--accent)]"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={next}
          className="btn-pop absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-[rgba(11,17,22,0.85)] text-xl hover:border-[var(--accent)]"
        >
          ›
        </button>
      </div>
      <div className="mx-auto h-1 w-40 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
          style={{ width: `${((index + 1) / photos.length) * 100}%` }}
        />
      </div>
      <div className="px-4 pb-5 pb-safe pt-3 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="text-lg font-black">{photo.title}</p>
        <p className="mono mt-1 text-[11px] text-[var(--dim)]">
          {"// by Muzahid · Canon EOS 250D · swipe or use ‹ ›"}
        </p>
      </div>
    </div>
  );
}
