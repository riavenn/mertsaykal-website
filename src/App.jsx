import { useEffect, useRef, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Header from "./components/Header/Header";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import TimeLine from "./components/TimeLine/TimeLine";
import Contact from "./components/Contact/Contact";
import styles from "./App.module.css";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills & Technologies" },
  { id: "timeline", label: "Education & Experience" },
  { id: "projects", label: "Featured Projects" },
  { id: "contact", label: "Get in Touch" },
];

const SECTION_IDS = SECTIONS.map((section) => section.id);

function getSectionFromLocation() {
  const hash = window.location.hash.replace(/^#/, "");
  return SECTION_IDS.includes(hash) ? hash : SECTION_IDS[0];
}

function App() {
  const [activeSection, setActiveSection] = useState(getSectionFromLocation);
  const activeTabRef = useRef(null);

  // URL hash'i değişirse (geri/ileri tuşu, manuel düzenleme) sekmeyi güncelle.
  useEffect(() => {
    const handleLocationChange = () =>
      setActiveSection(getSectionFromLocation());

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  // Navigasyon tek satıra sığmıyorsa (mobil) aktif sekmeyi görünür alana ortala.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    activeTabRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeSection]);

  const selectSection = (sectionId) => {
    setActiveSection(sectionId);

    // URL'de tut ki sayfa yenilendiğinde aynı sekme açık kalsın.
    // pushState kullanılıyor; böylece hash anchor'a scroll tetiklemez.
    const nextUrl = `#${sectionId}`;
    if (window.location.hash !== nextUrl) {
      window.history.pushState({ section: sectionId }, "", nextUrl);
    }
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#0D0D0D]">
      <section
        key={activeSection}
        id={`panel-${activeSection}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeSection}`}
        className={`min-h-0 flex-1 overflow-y-auto ${styles.section}`}>
        {activeSection === "about" && <Header />}
        {activeSection === "skills" && <Skills />}
        {activeSection === "timeline" && <TimeLine />}
        {activeSection === "projects" && <Projects />}
        {activeSection === "contact" && <Contact />}
      </section>

      <nav className="shrink-0 bg-[#0D0D0D]">
        <div className="no-scrollbar overflow-x-auto px-4 md:px-6 lg:px-10">
          <div
            role="tablist"
            aria-label="Sections"
            className="mx-auto flex w-max flex-nowrap items-stretch gap-1 md:gap-2">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  ref={isActive ? activeTabRef : undefined}
                  type="button"
                  role="tab"
                  id={`tab-${section.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${section.id}`}
                  onClick={() => selectSection(section.id)}
                  className={`border-b-2 px-3 py-3 text-sm tracking-[1px] transition-colors duration-300 md:text-base ${
                    isActive
                      ? "border-cyan-400 text-cyan-400"
                      : "border-white/15 text-gray-400 hover:border-white/40 hover:text-white"
                  }`}>
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <Analytics />
    </div>
  );
}

export default App;
