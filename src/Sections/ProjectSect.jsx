import { useState, useEffect } from "react";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaYoutube,
  FaDesktop,
  FaShoppingBag,
  FaRobot,
  FaServer,
} from "react-icons/fa";
import flutterIcon from "../assets/skills/flutter.svg";
import nodejsIcon from "../assets/skills/nodejs.svg";
import nextjsIcon from "../assets/skills/nextjs.svg";
import rbacIcon from "../assets/skills/rbac.svg";
import pythonIcon from "../assets/skills/python.svg";
import ragIcon from "../assets/skills/rag.svg";
import vectorDbIcon from "../assets/skills/vector-db.svg";
import llmIcon from "../assets/skills/llm.svg";
import javaIcon from "../assets/skills/java.svg";
import springBootIcon from "../assets/skills/spring-boot.svg";
import springSecurityIcon from "../assets/skills/spring-security.svg";
import postgresIcon from "../assets/skills/postgresql.svg";
import csharpIcon from "../assets/skills/csharp.svg";
import dotnetIcon from "../assets/skills/dotnet.svg";
import telegramIcon from "../assets/skills/telegram.svg";
import vetmsDashboard from "../assets/projects/vetms/dashboard.webp";
import vetmsDashboardThumb from "../assets/projects/vetms/dashboard-thumb.webp";
import vetmsPatients from "../assets/projects/vetms/patients.webp";
import vetmsPatientsThumb from "../assets/projects/vetms/patients-thumb.webp";
import vetmsProfile from "../assets/projects/vetms/patient-profile.webp";
import vetmsProfileThumb from "../assets/projects/vetms/patient-profile-thumb.webp";
import vetmsNewPatient from "../assets/projects/vetms/new-patient.webp";
import vetmsNewPatientThumb from "../assets/projects/vetms/new-patient-thumb.webp";
import vetmsLogin from "../assets/projects/vetms/login.webp";
import vetmsLoginThumb from "../assets/projects/vetms/login-thumb.webp";
import nagaHome from "../assets/projects/naga/home.webp";
import nagaHomeThumb from "../assets/projects/naga/home-thumb.webp";
import nagaProduct from "../assets/projects/naga/product-detail.webp";
import nagaProductThumb from "../assets/projects/naga/product-detail-thumb.webp";
import nagaPromo from "../assets/projects/naga/promo-popup.webp";
import nagaPromoThumb from "../assets/projects/naga/promo-popup-thumb.webp";
import nagaLogin from "../assets/projects/naga/login.webp";
import nagaLoginThumb from "../assets/projects/naga/login-thumb.webp";

const PROJECTS = [
  {
    title: "VetMS — Veterinary Clinic Management System",
    subtitle: "Live Production Desktop App",
    badge: "Live in Production",
    badgeColor: "text-emerald-200 bg-emerald-500/15 border-emerald-400/30",
    icon: FaDesktop,
    iconBg: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
    featured: true,
    description:
      "Built a Windows desktop app used by a veterinary clinic to manage patients, appointments and medical records, with PDF exports and Telegram alerts.",
    tags: [
      { name: "C#", icon: csharpIcon },
      { name: ".NET", icon: dotnetIcon },
      { name: "PostgreSQL", icon: postgresIcon },
      { name: "Telegram Bot API", icon: telegramIcon },
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Makara-Nob/vet-ms",
        type: "github",
      },
      {
        label: "Post (Facebook)",
        url: "https://www.facebook.com/share/p/1AJoQ5ChcF/",
        type: "external",
      },
    ],
    screenshots: [
      { src: vetmsDashboard, thumb: vetmsDashboardThumb, label: "Dashboard" },
      { src: vetmsPatients, thumb: vetmsPatientsThumb, label: "Patients List" },
      { src: vetmsProfile, thumb: vetmsProfileThumb, label: "Patient Profile" },
      {
        src: vetmsNewPatient,
        thumb: vetmsNewPatientThumb,
        label: "New Patient Form",
      },
      { src: vetmsLogin, thumb: vetmsLoginThumb, label: "Login Screen" },
    ],
  },
  {
    title: "NAGA Shopping App",
    subtitle: "Full-Stack E-Commerce Platform",
    badge: "Mobile + Web",
    badgeColor: "text-blue-200 bg-blue-500/15 border-blue-400/30",
    icon: FaShoppingBag,
    iconBg: "bg-blue-500/15 border-blue-400/30 text-blue-300",
    featured: true,
    galleryMode: "mobile",
    description:
      "Developed an e-commerce platform spanning a Flutter mobile app, Node.js backend, and Next.js admin dashboard, including product management, order tracking, and role-based access control.",
    tags: [
      { name: "Flutter", icon: flutterIcon },
      { name: "Node.js", icon: nodejsIcon },
      { name: "Next.js", icon: nextjsIcon },
      { name: "RBAC", icon: rbacIcon },
    ],
    links: [
      {
        label: "Mobile App",
        url: "https://github.com/Makara-Nob/E-commerce_Frontend",
        type: "github",
      },
      {
        label: "Admin Web",
        url: "https://github.com/Makara-Nob/E_commerce_management_web",
        type: "github",
      },
      {
        label: "Backend",
        url: "https://github.com/Makara-Nob/E-commerce_backend",
        type: "github",
      },
      {
        label: "Demo Video",
        url: "https://youtu.be/gvbg4fSEmw8",
        type: "youtube",
      },
    ],
    screenshots: [
      { src: nagaHome, thumb: nagaHomeThumb, label: "Home & Categories" },
      { src: nagaProduct, thumb: nagaProductThumb, label: "Product Detail" },
      { src: nagaPromo, thumb: nagaPromoThumb, label: "Promotion Popup" },
      { src: nagaLogin, thumb: nagaLoginThumb, label: "Login Screen" },
    ],
  },
  {
    title: "Smart Parking AI Assistant",
    subtitle: "Python AI/ML Microservice",
    badge: "RAG & LLMs",
    badgeColor: "text-purple-200 bg-purple-500/15 border-purple-400/30",
    icon: FaRobot,
    iconBg: "bg-purple-500/15 border-purple-400/30 text-purple-300",
    description:
      "Built a Python microservice using open-source LLMs and a Retrieval-Augmented Generation (RAG) document pipeline backed by a vector database to answer domain-specific customer queries.",
    tags: [
      { name: "Python", icon: pythonIcon },
      { name: "RAG", icon: ragIcon },
      { name: "Vector DB", icon: vectorDbIcon },
      { name: "LLMs", icon: llmIcon },
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Makara-Nob/parking_mobile_llm",
        type: "github",
      },
    ],
  },
  {
    title: "E-Commerce & Retail Backend Systems",
    subtitle: "Shopping Cart / Phone Shop APIs",
    badge: "Backend & Security",
    badgeColor: "text-amber-200 bg-amber-500/15 border-amber-400/30",
    icon: FaServer,
    iconBg: "bg-amber-500/15 border-amber-400/30 text-amber-300",
    description:
      "Built Java Spring Boot backend applications with REST APIs, Spring Security, JWT authentication, permission-based access control, PostgreSQL, validation, pagination, reporting, and bulk product import.",
    tags: [
      { name: "Java", icon: javaIcon },
      { name: "Spring Boot", icon: springBootIcon },
      { name: "Spring Security", icon: springSecurityIcon },
      { name: "PostgreSQL", icon: postgresIcon },
    ],
    links: [
      {
        label: "Shopping Cart Backend",
        url: "https://github.com/Makara-Nob/Shopping_Cart_Backend",
        type: "github",
      },
    ],
  },
];

function ProjectGallery({
  screenshots,
  projectTitle,
  galleryMode,
  onOpenLightbox,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screenshots[activeIndex];
  const isMobile = galleryMode === "mobile";

  return (
    <div className="flex flex-col gap-2 pt-1">
      <button
        type="button"
        onClick={() => onOpenLightbox(screenshots, activeIndex)}
        className="group relative w-full overflow-hidden rounded-lg border border-white/15 bg-black/40 text-left focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <img
          src={current.src}
          loading="lazy"
          decoding="async"
          alt={`${projectTitle} — ${current.label}`}
          className={`w-full transition-transform duration-300 group-hover:scale-[1.01] ${
            isMobile
              ? "h-72 sm:h-80 object-contain py-2"
              : "h-56 sm:h-72 object-cover object-top"
          }`}
        />
        <span className="absolute bottom-2 right-2 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-medium text-gray-200 sm:backdrop-blur-sm border border-white/10">
          {current.label} &middot; Click to zoom
        </span>
      </button>

      <div
        className={`grid gap-2 ${
          screenshots.length === 4 ? "grid-cols-4" : "grid-cols-5"
        }`}
      >
        {screenshots.map((shot, idx) => (
          <button
            key={shot.label}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`relative overflow-hidden rounded-md border bg-black/30 transition-opacity ${
              idx === activeIndex
                ? "border-blue-400 ring-1 ring-blue-400 opacity-100"
                : "border-white/15 opacity-65 hover:opacity-100"
            }`}
            title={shot.label}
          >
            <img
              src={shot.thumb}
              loading="lazy"
              decoding="async"
              alt={`${projectTitle} — ${shot.label} thumbnail`}
              className={`w-full h-12 sm:h-14 ${
                isMobile ? "object-contain py-0.5" : "object-cover object-top"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectSect() {
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null,
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <section
      id="PROJECT"
      className="container max-w-4xl mx-auto px-4 text-left"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-center text-textPrimary mb-4 sm:mb-6">
        Technical Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROJECTS.map((project) => {
          const Icon = project.icon;
          return (
            <article
              key={project.title}
              className={`rounded-xl border border-white/15 bg-black/40 sm:bg-black/25 sm:backdrop-blur-sm p-4 sm:p-5 flex flex-col gap-3.5 hover:border-white/25 transition-colors ${
                project.featured ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-2.5 border-b border-white/10">
                <div className="flex items-start gap-3">
                  <span
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${project.iconBg}`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-gray-300 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                <span
                  className={`w-fit text-[11px] font-medium border px-2.5 py-0.5 rounded-full shrink-0 ${project.badgeColor}`}
                >
                  {project.badge}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                {project.description}
              </p>

              {project.screenshots && project.screenshots.length > 0 && (
                <ProjectGallery
                  screenshots={project.screenshots}
                  projectTitle={project.title}
                  galleryMode={project.galleryMode}
                  onOpenLightbox={(items, index) =>
                    setLightbox({ items, index })
                  }
                />
              )}

              <div className="flex flex-wrap gap-2 mt-auto pt-1">
                {project.tags.map(({ name, icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-200 bg-white/[0.07] border border-white/15 px-2.5 py-1 rounded-lg"
                  >
                    <img
                      src={icon}
                      alt={`${name} logo`}
                      className="w-3.5 h-3.5 object-contain shrink-0"
                    />
                    {name}
                  </span>
                ))}
              </div>

              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1 border-t border-white/10">
                  {project.links.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                        item.type === "youtube"
                          ? "text-red-200 bg-red-500/15 hover:bg-red-500/25 border-red-400/30"
                          : "text-blue-200 bg-blue-500/10 hover:bg-blue-500/20 border-blue-400/25"
                      }`}
                    >
                      {item.type === "github" ? (
                        <FaGithub className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : item.type === "youtube" ? (
                        <FaYoutube className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <FaExternalLinkAlt
                          className="w-3 h-3"
                          aria-hidden="true"
                        />
                      )}
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-xs text-gray-200">
              <span>
                {lightbox.items[lightbox.index].label} ({lightbox.index + 1} /{" "}
                {lightbox.items.length})
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-md bg-white/10 hover:bg-white/20 px-2.5 py-1 text-white"
              >
                Close (Esc)
              </button>
            </div>

            <img
              src={lightbox.items[lightbox.index].src}
              alt={lightbox.items[lightbox.index].label}
              className="max-h-[80vh] w-auto rounded-lg border border-white/15 shadow-2xl object-contain"
            />

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) => ({
                    ...prev,
                    index:
                      (prev.index - 1 + prev.items.length) % prev.items.length,
                  }))
                }
                className="rounded-md bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs text-white"
              >
                &larr; Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) => ({
                    ...prev,
                    index: (prev.index + 1) % prev.items.length,
                  }))
                }
                className="rounded-md bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs text-white"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectSect;
