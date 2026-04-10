"use client";

import { useMemo, useState } from "react";

const personalizationItems = [
  { label: "Meet New People", icon: "🤝", description: "Connect with nearby families & students" },
  { label: "Find Travel Buddies", icon: "🛣️", description: "Share rides and split costs" },
  { label: "Volunteer & Help", icon: "🤲", description: "Serve with vetted groups" },
  { label: "Learn & Share Skills", icon: "🎓", description: "Study circles & skill swaps" },
  { label: "Islamic Community", icon: "🕌", description: "Faith-based gatherings" },
  { label: "Get Help", icon: "🆘", description: "Ask for urgent support" },
];

const categories = [
  { name: "All", icon: "✨" },
  { name: "Ride", icon: "🚗" },
  { name: "Volunteer", icon: "🤲" },
  { name: "Help", icon: "🆘" },
  { name: "Social", icon: "🤝" },
  { name: "Learn", icon: "📚" },
  { name: "Islamic", icon: "🕌" },
];

const meetups = [
  {
    title: "Quran Study Circle",
    category: "Learn",
    meta: "8 people joining",
    time: "Today • 7:30 PM",
    distance: "1.2 km away",
    seats: "+5",
    vibe: "Deep dive into Surah Al-Baqarah",
  },
  {
    title: "Community Clean Up",
    category: "Volunteer",
    meta: "12 people joining",
    time: "Tomorrow • 9:00 AM",
    distance: "2.5 km away",
    seats: "+7",
    vibe: "Neighborhood park refresh",
  },
  {
    title: "Ride to Lahore",
    category: "Ride",
    meta: "3 seats left",
    time: "Tonight • 10:00 PM",
    distance: "5.3 km away",
    seats: "+2",
    vibe: "Shared convoy with travel buddies",
  },
  {
    title: "Hadith Reflections",
    category: "Islamic",
    meta: "11 people joining",
    time: "Saturday • 6:00 PM",
    distance: "3.8 km away",
    seats: "+4",
    vibe: "Guided talk with breakout tables",
  },
  {
    title: "Neighborhood Help Desk",
    category: "Help",
    meta: "5 volunteers needed",
    time: "Sunday • 4:00 PM",
    distance: "1.8 km away",
    seats: "+3",
    vibe: "Assist elders with errands",
  },
];

const highlightStats = [
  { label: "Active Circles", value: "42", sublabel: "Live this week" },
  { label: "Helpers Nearby", value: "96", sublabel: "Ready to respond" },
  { label: "Volunteer Hours", value: "1.4k", sublabel: "Logged by the community" },
];

const quickActions = [
  { label: "Share invite", meta: "Send to five friends today" },
  { label: "Add a ride", meta: "Need 2 more passengers" },
  { label: "Set alerts", meta: "Priority updates for you" },
];

const communityPulse = [
  "Samira posted a help request • 12m ago",
  "Bilal shared a new meetup • 27m ago",
  "Masjid Al Noor needs 3 volunteers • 42m ago",
];

const groupMessages = [
  { name: "Bilal Ahmed", text: "Assalamu Alaikum everyone! 👋 Looking forward to our circle tonight.", time: "6:45 PM", mine: false, accent: "text-emerald-700" },
  { name: "You", text: "Wa Alaikum Assalam! Me too. The topic looks really deep.", time: "6:47 PM", mine: true, accent: "text-slate-900" },
  { name: "Ayesha Khan", text: "Anyone bringing a notebook?", time: "6:48 PM", mine: false, accent: "text-violet-700" },
  { name: "Usman Tariq", text: "Yes, I’ll bring some extras.", time: "6:49 PM", mine: false, accent: "text-blue-700" },
  { name: "Fatima Noor", text: "JazakAllah! See you all there.", time: "6:50 PM", mine: false, accent: "text-amber-700" },
  { name: "Hamza Ali", text: "Assalamualaikum! Happy to join 😊", time: "6:51 PM", mine: false, accent: "text-green-700" },
];

const profileSections = [
  {
    title: "Account",
    items: ["Personal information", "Location & privacy", "Language preferences", "Notification settings"],
  },
  {
    title: "Safety & Trust",
    items: ["Verification status", "Blocked users", "Report history", "Emergency contacts"],
  },
  {
    title: "Community",
    items: ["My activities", "Saved groups", "Volunteer badges", "Learning progress"],
  },
];

type View = "welcome" | "home" | "chat" | "profile";

const bottomTabs: Array<{ id: View; label: string; icon: string }> = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "welcome", label: "Explore", icon: "🔎" },
  { id: "welcome", label: "Create", icon: "＋" },
  { id: "chat", label: "Messages", icon: "💬" },
  { id: "profile", label: "Profile", icon: "👤" },
];

type WelcomeScreenProps = {
  onNavigate: (view: View) => void;
};

function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([personalizationItems[0].label]);

  const toggleInterest = (label: string) => {
    setSelectedInterests((prev) => {
      const alreadySelected = prev.includes(label);
      if (alreadySelected) {
        return prev.filter((item) => item !== label);
      }
      const next = [...prev, label];
      return next.length > 3 ? next.slice(next.length - 3) : next;
    });
  };

  const summary = selectedInterests.length
    ? `Selected: ${selectedInterests.join(", ")}`
    : "Pick a few interests to tailor your feed";

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-2">
      <div className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-gradient-to-br from-sky-950 via-slate-900 to-emerald-600 p-8 text-white shadow-[0_35px_80px_rgba(15,23,42,0.45)]">
        <div className="space-y-5">
          <p className="text-6xl leading-none">🌙</p>
          <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
            <span className="block text-emerald-300">Bring People</span>
            <span className="block text-white">Closer</span>
          </h1>
          <p className="text-lg text-slate-100">
            Discover local rides, study circles, volunteering, and support that matches your energy tonight.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="rounded-2xl bg-white px-4 py-3 text-base font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Browse meetups
            </button>
            <button
              type="button"
              onClick={() => onNavigate("chat")}
              className="rounded-2xl border border-white/70 px-4 py-3 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Message the community
            </button>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {highlightStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/10 p-3 text-left backdrop-blur">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-slate-200">{stat.label}</p>
                <p className="text-xs text-slate-100/80">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">Welcome</p>
            <h2 className="text-3xl font-semibold text-slate-900">Let’s personalize your feed</h2>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">3 selections max</span>
        </div>
        <p className="mt-2 text-sm text-slate-500">Tap the topics that matter most to you right now.</p>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {personalizationItems.map((item) => {
            const isSelected = selectedInterests.includes(item.label);
            return (
              <button
                type="button"
                key={item.label}
                onClick={() => toggleInterest(item.label)}
                aria-pressed={isSelected}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-50 text-xl">{item.icon}</span>
                <div>
                  <p>{item.label}</p>
                  <p className="text-xs font-normal text-slate-500">{item.description}</p>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-5 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{summary}</div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex-1 rounded-2xl bg-emerald-700 px-4 py-3 text-center text-base font-semibold text-white transition hover:bg-emerald-600"
          >
            Create your first meetup
          </button>
          <button
            type="button"
            onClick={() => onNavigate("chat")}
            className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-base font-semibold text-slate-800 transition hover:border-slate-300"
          >
            Need guidance? Chat now
          </button>
        </div>
      </div>
    </section>
  );
}

type HomeScreenProps = {
  onNavigate: (view: View) => void;
};

function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0].name);
  const [selectedMeetup, setSelectedMeetup] = useState(meetups[0].title);

  const filteredMeetups = useMemo(
    () => (activeCategory === "All" ? meetups : meetups.filter((meetup) => meetup.category === activeCategory)),
    [activeCategory]
  );

  const featuredMeetup =
    filteredMeetups.find((meetup) => meetup.title === selectedMeetup) ??
    filteredMeetups[0] ??
    meetups[0];

  return (
    <section className="mx-auto w-full max-w-7xl rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Karachi • Pakistan</p>
          <h1 className="text-3xl font-bold text-slate-900">Good evening, Ahmed!</h1>
          <p className="text-sm text-slate-500">Here’s what’s active around you</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-slate-50 text-2xl text-slate-600">📍</span>
          <span className="rounded-full bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">Updated 3m ago</span>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {highlightStats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
            <p className="text-sm text-slate-500">{stat.sublabel}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Explore by category</h2>
          <span className="text-sm font-semibold text-slate-500">{filteredMeetups.length} live suggestions</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {categories.map((category) => {
            const isActive = category.name === activeCategory;
            return (
              <button
                type="button"
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition ${
                  isActive
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-inner"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.8fr,1fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_20px_40px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-slate-900">Nearby meetups</h3>
            <button
              type="button"
              onClick={() => onNavigate("chat")}
              className="rounded-full border border-emerald-200 px-3 py-1 text-sm font-semibold text-emerald-700"
            >
              See all
            </button>
          </div>
          <div className="mt-4 space-y-4">
            {filteredMeetups.map((meetup) => {
              const isSelected = meetup.title === featuredMeetup.title;
              return (
                <article
                  key={meetup.title}
                  onClick={() => setSelectedMeetup(meetup.title)}
                  className={`group cursor-pointer rounded-2xl border px-4 py-4 transition hover:border-emerald-300 ${
                    isSelected ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-lg font-semibold text-slate-900">{meetup.title}</h4>
                      <p className="text-sm text-slate-500">{meetup.vibe}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{meetup.seats}</span>
                  </div>
                  <div className="mt-3 grid gap-2 text-sm text-slate-500 sm:grid-cols-3">
                    <p>🕒 {meetup.time}</p>
                    <p>📍 {meetup.distance}</p>
                    <p>{meetup.meta}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-slate-400">Category: {meetup.category}</span>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedMeetup(meetup.title);
                        onNavigate("chat");
                      }}
                      className="rounded-2xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
                    >
                      Join the group
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <aside className="space-y-5">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-4">
            <h4 className="text-lg font-semibold text-slate-900">In focus</h4>
            <p className="mt-1 text-sm text-slate-600">{featuredMeetup.title}</p>
            <p className="mt-1 text-sm text-slate-500">{featuredMeetup.vibe}</p>
            <p className="mt-3 text-sm text-slate-500">
              {featuredMeetup.time} • {featuredMeetup.distance}
            </p>
            <button
              type="button"
              onClick={() => onNavigate("chat")}
              className="mt-4 w-full rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
            >
              Send a message to join
            </button>
          </div>
          <div className="rounded-[28px] border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-slate-900">Community pulse</h4>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Live</span>
            </div>
            <div className="mt-3 space-y-2 text-sm text-slate-600">
              {communityPulse.map((item) => (
                <p key={item} className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2">
                  {item}
                </p>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => onNavigate("profile")}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-left text-sm font-semibold text-slate-700 transition hover:border-slate-300"
                >
                  <p>{action.label}</p>
                  <p className="text-xs font-normal text-slate-500">{action.meta}</p>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ChatScreen() {
  return (
    <section className="mx-auto w-full max-w-5xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-semibold text-slate-900">9:41</span>
          <span>•••</span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button type="button" className="text-2xl text-slate-700">←</button>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-xl">🕌</span>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Quran Study Circle</h2>
              <p className="text-sm text-slate-500">12 members</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xl text-emerald-700">
            <button type="button">📷</button>
            <button type="button" className="text-slate-700">⊕</button>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
          <p>🕒 Today, May 22 • 7:30 PM</p>
          <p className="mt-2">📍 Masjid Al Noor, Block 3, Karachi</p>
          <button type="button" className="mt-3 rounded-full bg-emerald-100 px-4 py-1.5 font-semibold text-emerald-800">View Details</button>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
          <p>📌 Pinned: Please arrive 10 minutes early.</p>
          <button type="button">✕</button>
        </div>
      </header>

      <div className="max-h-[560px] space-y-4 overflow-y-auto bg-slate-50 px-4 py-5 sm:px-6">
        {groupMessages.map((message, idx) => (
          <div key={`${message.name}-${idx}`} className={`flex gap-2 ${message.mine ? "justify-end" : "justify-start"}`}>
            {!message.mine && <span className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-white text-sm">🧑</span>}
            <div className={`max-w-[80%] rounded-2xl border border-slate-200 p-3 ${message.mine ? "bg-emerald-100" : "bg-white"}`}>
              {!message.mine && <p className={`text-sm font-semibold ${message.accent}`}>{message.name}</p>}
              <p className="text-base text-slate-900">{message.text}</p>
              <p className="mt-1 text-right text-xs text-slate-500">{message.time}</p>
            </div>
          </div>
        ))}

        <div className="mx-auto w-fit rounded-xl bg-blue-100 px-3 py-1.5 text-sm text-blue-800">➕ Hamza Ali joined the group • 6:50 PM</div>
      </div>

      <footer className="flex items-center gap-2 border-t border-slate-200 bg-white px-3 py-3 sm:px-5">
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-2xl text-slate-600">＋</button>
        <input className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-base outline-none" placeholder="Type a message..." />
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-xl text-slate-500">😊</button>
        <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-emerald-700 text-xl text-white">🎤</button>
      </footer>
    </section>
  );
}

function ProfileScreen() {
  return (
    <section className="mx-auto w-full max-w-7xl rounded-[32px] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-emerald-600 bg-slate-100 text-2xl">🧑</span>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Ahmed Khan</h2>
            <p className="text-sm text-slate-500">Karachi, Pakistan • Community verified</p>
            <div className="mt-1 flex gap-2 text-xs">
              <span className="rounded-full bg-emerald-100 px-2 py-1 font-semibold text-emerald-800">Verified</span>
              <span className="rounded-full bg-blue-100 px-2 py-1 font-semibold text-blue-800">Top Helper</span>
            </div>
          </div>
        </div>
        <button type="button" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">Edit profile</button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">26</p>
          <p className="text-sm text-slate-500">Activities joined</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">4.9</p>
          <p className="text-sm text-slate-500">Trust rating</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
          <p className="text-2xl font-bold text-slate-900">14</p>
          <p className="text-sm text-slate-500">Helpful sessions</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {profileSections.map((section) => (
          <div key={section.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-base font-semibold text-slate-900">{section.title}</h3>
            <ul className="mt-3 space-y-2">
              {section.items.map((item) => (
                <li key={item} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                  <span>{item}</span>
                  <span>›</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="button" className="rounded-2xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white">Safety Center</button>
        <button type="button" className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700">Sign out</button>
      </div>
    </section>
  );
}

type BottomBarProps = {
  active: View;
  onChange: (view: View) => void;
};

function BottomBar({ active, onChange }: BottomBarProps) {
  return (
    <nav className="fixed bottom-4 left-1/2 z-40 w-[min(920px,calc(100%-1.5rem))] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur">
      <div className="grid grid-cols-5 items-center gap-1">
        {bottomTabs.map((tab) => {
          const isActive = active === tab.id;
          const isCreate = tab.label === "Create";

          return (
            <button
              key={`${tab.label}-${tab.id}`}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`flex flex-col items-center justify-center rounded-xl px-2 py-1.5 text-xs font-semibold transition ${
                isActive ? "text-emerald-700" : "text-slate-500 hover:text-slate-700"
              } ${isCreate ? "-mt-4" : ""}`}
            >
              {isCreate ? (
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-700 text-2xl text-white shadow-md">{tab.icon}</span>
              ) : (
                <span className="text-xl leading-none">{tab.icon}</span>
              )}
              <span className={`${isCreate ? "mt-1" : "mt-0.5"}`}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default function Home() {
  const [preview, setPreview] = useState<View>("home");

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 pb-28 text-slate-900 sm:px-6 lg:px-8">

      {preview === "welcome" && <WelcomeScreen onNavigate={setPreview} />}
      {preview === "home" && <HomeScreen onNavigate={setPreview} />}
      {preview === "chat" && <ChatScreen />}
      {preview === "profile" && <ProfileScreen />}

      <BottomBar active={preview} onChange={setPreview} />
    </div>
  );
}
