"use client";

import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Flower2,
  HeartPulse,
  Leaf,
  Menu,
  Moon,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Sunrise,
  Target,
  X
} from "lucide-react";
import { useMemo, useState } from "react";

const weeks = [
  {
    title: "Foundation & Breath",
    mood: "Begin gently, learn the basics, and make the mat feel familiar.",
    theme: "Breath, posture, mobility",
    days: [
      ["Welcome Flow", "Breath, posture, gentle movement", "15 min", "Easy"],
      ["Neck & Shoulder Release", "Upper body mobility and tension relief", "18 min", "Easy"],
      ["Beginner Sun Flow", "Simple rhythm and standing poses", "20 min", "Easy"],
      ["Hip Opening Basics", "Lower body flexibility", "18 min", "Easy"],
      ["Balance Foundations", "Stability, focus, and confidence", "20 min", "Easy"],
      ["Gentle Core Activation", "Posture support and light strength", "22 min", "Easy"],
      ["Restorative Reset", "Relaxation and breathwork", "15 min", "Rest"]
    ]
  },
  {
    title: "Flexibility & Balance",
    mood: "Create space through hips, spine, and hamstrings while building steadiness.",
    theme: "Flexibility, stability, alignment",
    days: [
      ["Hamstring Ease", "Forward folds and supported lengthening", "20 min", "Easy"],
      ["Low Lunge Lab", "Hip flexors and gentle strength", "22 min", "Easy"],
      ["Chair to Tree", "Balance transitions and leg stamina", "24 min", "Medium"],
      ["Spine Unwind", "Twists, cat-cow, and back mobility", "19 min", "Easy"],
      ["Slow Flow Basics", "Linking breath with simple poses", "24 min", "Medium"],
      ["Grounded Balance", "Ankles, feet, and calm attention", "21 min", "Easy"],
      ["Quiet Recovery", "Supported stretches and long exhale", "16 min", "Rest"]
    ]
  },
  {
    title: "Strength & Flow",
    mood: "Add gentle heat with beginner-safe strength and more connected movement.",
    theme: "Core, arms, stamina",
    days: [
      ["Strong Mat Start", "Plank options and shoulder stability", "24 min", "Medium"],
      ["Core Without Crunches", "Deep support and steady breathing", "22 min", "Medium"],
      ["Warrior Confidence", "Standing strength and alignment", "25 min", "Medium"],
      ["Back Body Wakeup", "Glutes, spine, and posture", "23 min", "Medium"],
      ["Flow Foundations", "Smooth transitions at a friendly pace", "26 min", "Medium"],
      ["Full Body Glow", "Strength, balance, and mobility", "27 min", "Medium"],
      ["Moon Stretch", "Soft hips, hamstrings, and shoulders", "18 min", "Rest"]
    ]
  },
  {
    title: "Confidence & Mindful Practice",
    mood: "Bring the pieces together and leave with a routine you can keep.",
    theme: "Integration, confidence, calm",
    days: [
      ["Morning Confidence", "A repeatable energizing sequence", "25 min", "Medium"],
      ["Deep Hip Flow", "Pigeon options and supported release", "24 min", "Medium"],
      ["Balance & Breath", "Focus drills and calm control", "23 min", "Medium"],
      ["Gentle Power Flow", "Accessible heat and mindful pacing", "28 min", "Medium"],
      ["Stress Melt Session", "Nervous system reset and longer holds", "20 min", "Easy"],
      ["28-Day Signature Flow", "Your complete beginner practice", "30 min", "Medium"],
      ["Celebration Reset", "Reflection, gratitude, and recovery", "18 min", "Rest"]
    ]
  }
];

const features = [
  ["Daily Guided Plan", "Follow a clear session every day, with no guessing what comes next.", CalendarDays],
  ["Beginner-Safe Poses", "Every movement includes accessible options and gentle progressions.", ShieldCheck],
  ["Breathwork Built In", "Short breathing practices help lower stress and improve focus.", Flower2],
  ["Flexible Schedule", "Most sessions are 15 to 30 minutes, designed for real life.", Clock3],
  ["Weekly Progression", "Each week adds one new layer of flexibility, balance, or strength.", Target],
  ["Recovery Days", "Restorative sessions protect consistency without burning you out.", Moon]
];

const benefits = [
  ["28", "structured days"],
  ["20", "average minutes"],
  ["4", "weekly phases"],
  ["0", "experience needed"]
];

const testimonials = [
  {
    name: "Maya R.",
    role: "Complete beginner",
    quote: "The daily cards made it feel simple. I stopped overthinking and just showed up."
  },
  {
    name: "Leah S.",
    role: "Desk worker",
    quote: "My shoulders and hips felt different by the second week. Short sessions were the reason I stayed with it."
  },
  {
    name: "Nora V.",
    role: "Returning to movement",
    quote: "It felt kind, not intimidating. By day 28 I had a routine I actually wanted to keep."
  }
];

const faqs = [
  ["Is this suitable for complete beginners?", "Yes. The challenge starts with foundational poses, slow pacing, and simple instructions. No previous yoga experience is required."],
  ["How long are the daily sessions?", "Most sessions run between 15 and 30 minutes, so the plan is easy to fit before work, after work, or during a quiet evening reset."],
  ["Do I need equipment?", "A yoga mat is helpful, but you can start with a comfortable non-slip surface. Blocks, straps, and cushions are optional."],
  ["What if I miss a day?", "You can continue with the next session or repeat the missed day. The goal is consistency, not perfection."],
  ["Can I do this at home?", "Absolutely. The full program is designed for home practice with minimal space and beginner-friendly pacing."]
];

function getDayNumber(weekIndex, dayIndex) {
  return weekIndex * 7 + dayIndex + 1;
}

export default function App() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [selectedDay, setSelectedDay] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const flatDays = useMemo(
    () =>
      weeks.flatMap((week, weekIndex) =>
        week.days.map((day, dayIndex) => ({
          number: getDayNumber(weekIndex, dayIndex),
          week: week.title,
          title: day[0],
          focus: day[1],
          duration: day[2],
          level: day[3]
        }))
      ),
    []
  );

  const currentDay = flatDays[selectedDay];

  return (
    <main className="site-shell">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <CourseOverview />
      <Curriculum
        activeWeek={activeWeek}
        setActiveWeek={setActiveWeek}
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}
        currentDay={currentDay}
        flatDays={flatDays}
      />
      <Benefits />
      <Audience />
      <Included />
      <Instructor />
      <Testimonials />
      <Pricing />
      <FAQ openFaq={openFaq} setOpenFaq={setOpenFaq} />
      <FinalCta />
    </main>
  );
}

function Header({ menuOpen, setMenuOpen }) {
  const links = ["Overview", "Plan", "Benefits", "FAQ"];

  return (
    <header className="nav-wrap">
      <nav className="nav-bar" aria-label="Primary navigation">
        <a href="#top" className="brand-mark">
          <span><Leaf size={20} /></span>
          Total Fit
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={menuOpen ? "nav-links is-open" : "nav-links"}>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
          <a className="nav-cta" href="#pricing" onClick={() => setMenuOpen(false)}>
            Join now
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><Sparkles size={16} /> 28-day beginner yoga challenge</p>
        <h1>Transform your body and mind in 28 calm, doable days.</h1>
        <p className="hero-lede">
          A beautifully structured at-home yoga course for beginners who want more flexibility, better posture, less stress,
          and a routine that finally sticks.
        </p>
        <div className="hero-actions">
          <a className="primary-btn" href="#pricing">
            Start the challenge <ArrowRight size={18} />
          </a>
          <a className="secondary-btn" href="#plan">
            View 28-day plan
          </a>
        </div>
        <div className="trust-row">
          {["Beginner friendly", "No experience needed", "At-home practice"].map((item) => (
            <span key={item}><Check size={16} /> {item}</span>
          ))}
        </div>
      </div>
      <div className="hero-visual" aria-label="Course progress preview">
        <div className="orbital-card">
          <div className="progress-ring">
            <span>28</span>
            <small>days</small>
          </div>
          <div className="mini-session">
            <button aria-label="Play preview"><Play size={20} fill="currentColor" /></button>
            <div>
              <strong>Day 1 preview</strong>
              <p>Welcome Flow - 15 min</p>
            </div>
          </div>
        </div>
        <div className="pose-card">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=85"
            alt="Person practicing yoga in a bright studio"
          />
        </div>
        <div className="floating-note note-one"><Sunrise size={18} /> Morning or evening</div>
        <div className="floating-note note-two"><HeartPulse size={18} /> Calm strength</div>
      </div>
    </section>
  );
}

function CourseOverview() {
  return (
    <section id="overview" className="section-pad">
      <div className="section-heading">
        <p className="eyebrow">What the course includes</p>
        <h2>Everything is sequenced so you never wonder what to practice next.</h2>
      </div>
      <div className="feature-grid">
        {features.map(([title, text, Icon]) => (
          <article className="feature-card" key={title}>
            <Icon size={25} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Curriculum({ activeWeek, setActiveWeek, selectedDay, setSelectedDay, currentDay, flatDays }) {
  return (
    <section id="plan" className="curriculum-section">
      <div className="section-heading">
        <p className="eyebrow">Interactive 4-week curriculum</p>
        <h2>Four progressive weeks, twenty-eight clear daily practices.</h2>
      </div>
      <div className="curriculum-layout">
        <div className="week-panel">
          <div className="week-tabs">
            {weeks.map((week, index) => (
              <button
                key={week.title}
                className={activeWeek === index ? "is-active" : ""}
                onClick={() => {
                  setActiveWeek(index);
                  setSelectedDay(index * 7);
                }}
              >
                <span>Week {index + 1}</span>
                {week.title}
              </button>
            ))}
          </div>
          <div className="week-detail">
            <p>{weeks[activeWeek].theme}</p>
            <h3>{weeks[activeWeek].title}</h3>
            <span>{weeks[activeWeek].mood}</span>
          </div>
          <div className="day-card-grid">
            {weeks[activeWeek].days.map((day, dayIndex) => {
              const dayNumber = getDayNumber(activeWeek, dayIndex);
              return (
                <button
                  key={dayNumber}
                  className={selectedDay === dayNumber - 1 ? "day-card is-selected" : "day-card"}
                  onMouseEnter={() => setSelectedDay(dayNumber - 1)}
                  onClick={() => setSelectedDay(dayNumber - 1)}
                >
                  <span>Day {dayNumber}</span>
                  <strong>{day[0]}</strong>
                  <small>{day[2]} - {day[3]}</small>
                </button>
              );
            })}
          </div>
        </div>
        <aside className="calendar-panel">
          <p className="eyebrow">Progress preview</p>
          <h3>{currentDay.title}</h3>
          <p>{currentDay.focus}</p>
          <div className="selected-meta">
            <span><Clock3 size={16} /> {currentDay.duration}</span>
            <span><Target size={16} /> {currentDay.level}</span>
          </div>
          <div className="calendar-grid">
            {flatDays.map((day, index) => (
              <button
                key={day.number}
                className={index === selectedDay ? "is-picked" : ""}
                onClick={() => {
                  setSelectedDay(index);
                  setActiveWeek(Math.floor(index / 7));
                }}
                aria-label={`Select day ${day.number}: ${day.title}`}
              >
                {day.number}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

function Benefits() {
  const bodyBenefits = ["Improve flexibility", "Reduce stress", "Build daily discipline", "Support better posture", "Increase body awareness", "Build strength gently"];

  return (
    <section id="benefits" className="benefits-section">
      <div className="stats-row">
        {benefits.map(([number, label]) => (
          <div className="stat-card" key={label}>
            <strong>{number}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="benefit-copy">
        <p className="eyebrow">What changes</p>
        <h2>A softer way to build real momentum.</h2>
        <p>
          The challenge avoids aggressive fitness language and focuses on repeatable progress: calm breath, supported
          movement, and the satisfaction of finishing what you started.
        </p>
        <div className="pill-list">
          {bodyBenefits.map((item) => (
            <span key={item}><Check size={15} /> {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="split-section">
      <div>
        <p className="eyebrow">Who this is for</p>
        <h2>Made for beginners, busy schedules, and bodies that need patience.</h2>
      </div>
      <div className="audience-grid">
        {["Complete beginners", "Busy professionals", "People returning to movement", "Low-impact fitness seekers"].map((item) => (
          <article key={item}>
            <Star size={18} fill="currentColor" />
            <h3>{item}</h3>
            <p>Clear guidance, short practices, and options that keep the experience approachable.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Included() {
  const includes = ["28-day structured plan", "Daily video-style class layout", "Weekly progression", "Breathwork practices", "Recovery sessions", "Beginner pose guidance", "Mobile-friendly access", "Printable progress tracker"];

  return (
    <section className="included-section">
      <div className="included-card">
        <p className="eyebrow">What you get</p>
        <h2>Your complete beginner yoga toolkit.</h2>
        <div className="included-list">
          {includes.map((item) => (
            <span key={item}><Check size={17} /> {item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Instructor() {
  return (
    <section className="instructor-section">
      <img
        src="https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=900&q=85"
        alt="Yoga instructor sitting calmly in a studio"
      />
      <div>
        <p className="eyebrow">Your guide</p>
        <h2>Warm, safe, beginner-focused instruction.</h2>
        <p>
          The teaching style is calm and specific, with cues for breath, alignment, and modifications. You will know what
          to do, how it should feel, and when to soften.
        </p>
        <div className="credential-row">
          <span><ShieldCheck size={17} /> Gentle teaching style</span>
          <span><Sparkles size={17} /> Progressive structure</span>
          <span><Leaf size={17} /> Wellness-focused approach</span>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonial-section">
      <div className="section-heading">
        <p className="eyebrow">Student stories</p>
        <h2>Small daily sessions. Noticeable beginner wins.</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name}>
            <Quote size={28} />
            <p>{testimonial.quote}</p>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.role}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-card">
        <div>
          <p className="eyebrow">Enrollment</p>
          <h2>28-Day Beginner Yoga Challenge</h2>
          <p>Start today with the full plan, all daily sessions, progress tools, and beginner-friendly support.</p>
        </div>
        <div className="price-box">
          <span>Launch access</span>
          <strong>$49</strong>
          <small>One-time payment</small>
          <a className="primary-btn" href="#top">
            Join the challenge <ArrowRight size={18} />
          </a>
          <p><ShieldCheck size={16} /> Beginner-friendly satisfaction promise</p>
        </div>
      </div>
    </section>
  );
}

function FAQ({ openFaq, setOpenFaq }) {
  return (
    <section id="faq" className="faq-section">
      <div className="section-heading">
        <p className="eyebrow">FAQ</p>
        <h2>Clear answers before you begin.</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer], index) => (
          <article className={openFaq === index ? "is-open" : ""} key={question}>
            <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
              {question}
              <ChevronDown size={20} />
            </button>
            <p>{answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta">
      <p className="eyebrow">Begin where you are</p>
      <h2>Start your 28-day journey toward strength, calm, and consistency.</h2>
      <a className="primary-btn" href="#pricing">
        Join the challenge <ArrowRight size={18} />
      </a>
    </section>
  );
}
