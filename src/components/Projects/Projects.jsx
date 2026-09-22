import { useRef, useState } from "react";
import aübt from "../../assets/aübt.jpg?format=webp&w=800";
import nisaPortfolyo from "../../assets/nisaPortfolyo.jpg?format=webp&w=1200";
import sephironOtel from "../../assets/sephironOtel.jpg?format=webp&w=1200";
import nismedKlinik from "../../assets/nismedKlinik.jpg?format=webp&w=1200";
import adaletHukuk from "../../assets/adaletHukuk.jpg?format=webp&w=1200";
import bellaVista from "../../assets/bellaVista.jpg?format=webp&w=1200";
import styles from "./Projects.module.css";

function Projects() {
  const sliderRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const dragRef = useRef({
    pointerId: null,
    startX: 0,
    startScroll: 0,
    moved: false,
  });

  // Fareyle basılı tutup sürükleme: slider duraklarken kartlar arasında gezin.
  // Dokunmatikte bu gerekmiyor; tarayıcının yatay kaydırması (swipe) çalışıyor.
  const handlePointerDown = (e) => {
    setIsInteracting(true);
    if (e.pointerType === "touch" || e.button !== 0) return;
    const el = sliderRef.current;
    if (!el) return;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Yakalama başarısızsa sürükleme yine de scroll ile çalışır
    }
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    const el = sliderRef.current;
    if (!el || d.pointerId === null || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 4) d.moved = true;
    if (d.moved) el.scrollLeft = d.startScroll - dx;
  };

  const endInteraction = () => {
    const d = dragRef.current;
    const el = sliderRef.current;
    if (el && d.pointerId !== null && el.hasPointerCapture(d.pointerId)) {
      el.releasePointerCapture(d.pointerId);
    }
    // `moved` bilinçli olarak korunur: pointerup sonrası gelen click'i
    // engellemek için gerekiyor (aşağıdaki handleClickCapture siliyor).
    dragRef.current = { ...d, pointerId: null };
    setIsInteracting(false);
  };

  // Sürükleyerek "View Demo" linkine yanlışlıkla basılmasın.
  const handleClickCapture = (e) => {
    if (!dragRef.current.moved) return;
    e.preventDefault();
    e.stopPropagation();
    dragRef.current.moved = false;
  };

  const projects = [
    {
      image: aübt,
      title: "BTAKDENIZUNI",
      description:
        "Community Website Project for Akdeniz University Computer Society A web platform featuring community information, event updates, and promotional content for the Akdeniz University Computer Society.",
      demoUrl: "https://bt-website-navy.vercel.app/",
    },
    {
      image: sephironOtel,
      title: "SEPHIRON OTEL",
      description:
        "A high-end digital experience crafted for a premium hotel. It combines sophisticated aesthetics with a seamless UI, featuring immersive visuals and an elegant booking journey designed for the luxury traveler.",
      demoUrl: "https://sephiron-hotel.vercel.app/",
    },
    {
      image: nisaPortfolyo,
      title: "PORTFOLIO",
      description:
        "A modern, high-performance portfolio website developed for a creative professional in the digital marketing and design industry. Built with a focus on visual storytelling and seamless user experience.",
      demoUrl: "https://nisa-portfolyo.vercel.app/",
    },
    {
      image: nismedKlinik,
      title: "NISMED CLINIC",
      description:
        "A clean, modern healthcare website designed to prioritize patient trust and accessibility. Features a mobile-first interface, intuitive service navigation, and a streamlined appointment request system.",
      demoUrl: "https://healt-web.vercel.app/",
    },
    {
      image: adaletHukuk,
      title: "ADALET LAW",
      description:
        "A sophisticated and authoritative web platform designed for legal services. It focuses on clarity, professional branding, and easy access to legal expertise through a minimalist, high-trust interface.",
      demoUrl: "https://law-web-seven.vercel.app/",
    },
    {
      image: bellaVista,
      title: "BELLA VISTA",
      description:
        "A visually-driven website designed to showcase culinary excellence. Features high-quality imagery, a mobile-optimized digital menu, and an intuitive reservation system to enhance the dining experience.",
      demoUrl: "https://bellavista-restaurant.vercel.app/",
    },
  ];

  return (
    <div className="flex min-h-full flex-col justify-center p-4 md:p-6 lg:px-10">
      <div
        ref={sliderRef}
        className={`no-scrollbar ${styles.slider} ${
          isInteracting ? styles.sliderActive : ""
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endInteraction}
        onPointerCancel={endInteraction}
        onClickCapture={handleClickCapture}>
        <div className={styles.track}>
          {[...projects, ...projects].map((project, index) => (
            <div key={index} className={styles.slide}>
              <div
                className={`flex flex-col rounded-xl bg-[var(--card-background-color)] p-1 text-white shadow-md shadow-cyan-400 ${styles.cardLift}`}>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full rounded-xl object-cover p-2"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-col gap-1 px-4 pb-4 pt-3">
                  <div className="w-fit tracking-[2px] text-white">
                    {project.title}
                  </div>
                  <div className="text-sm text-gray-400">
                    {project.description}
                  </div>
                  <div className="flex flex-col">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-40 items-center rounded-lg transition-colors duration-300 hover:text-cyan-400">
                      View Demo
                    </a>
                    <div className="h-[1px] w-30 bg-gray-400"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
