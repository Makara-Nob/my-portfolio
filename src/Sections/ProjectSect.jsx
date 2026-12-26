import { useState, useEffect } from 'react';
import flutterIcon from '../assets/skills/flutter.svg';
import nodejsIcon from '../assets/skills/nodejs.svg';
import nextjsIcon from '../assets/skills/nextjs.svg';
import rbacIcon from '../assets/skills/rbac.svg';
import pythonIcon from '../assets/skills/python.svg';
import ragIcon from '../assets/skills/rag.svg';
import vectorDbIcon from '../assets/skills/vector-db.svg';
import llmIcon from '../assets/skills/llm.svg';
import javaIcon from '../assets/skills/java.svg';
import springBootIcon from '../assets/skills/spring-boot.svg';
import springSecurityIcon from '../assets/skills/spring-security.svg';
import postgresIcon from '../assets/skills/postgresql.svg';
import csharpIcon from '../assets/skills/csharp.svg';
import dotnetIcon from '../assets/skills/dotnet.svg';
import telegramIcon from '../assets/skills/telegram.svg';
import vetmsDashboard from '../assets/projects/vetms/dashboard.jpg';
import vetmsPatients from '../assets/projects/vetms/patients.jpg';
import vetmsProfile from '../assets/projects/vetms/patient-profile.jpg';
import vetmsNewPatient from '../assets/projects/vetms/new-patient.jpg';
import vetmsLogin from '../assets/projects/vetms/login.png';

const PROJECTS = [
  {
    title: 'NAGA Shopping App',
    subtitle: 'Full-Stack E-Commerce | Flutter, Node.js, Next.js',
    description:
      'Developed an e-commerce platform spanning a Flutter mobile app, Node.js backend, and Next.js admin dashboard, including product management, order tracking, and role-based access control.',
    tags: [
      { name: 'Flutter', icon: flutterIcon },
      { name: 'Node.js', icon: nodejsIcon },
      { name: 'Next.js', icon: nextjsIcon },
      { name: 'RBAC', icon: rbacIcon },
    ],
    links: [
      { label: 'Frontend (GitHub)', url: 'https://github.com/Makara-Nob/E-commerce_Frontend' },
      { label: 'Backend (GitHub)', url: 'https://github.com/Makara-Nob/E-commerce_backend' },
    ],
  },
  {
    title: 'Smart Parking AI Assistant',
    subtitle: 'Python AI/ML Microservice',
    description:
      'Built a Python microservice using open-source LLMs and a Retrieval-Augmented Generation (RAG) document pipeline backed by a vector database to answer domain-specific customer queries.',
    tags: [
      { name: 'Python', icon: pythonIcon },
      { name: 'RAG', icon: ragIcon },
      { name: 'Vector DB', icon: vectorDbIcon },
      { name: 'LLMs', icon: llmIcon },
    ],
    links: [
      { label: 'github.com/Makara-Nob/parking_mobile_llm', url: 'https://github.com/Makara-Nob/parking_mobile_llm' },
    ],
  },
  {
    title: 'E-Commerce & Retail Backend Systems',
    subtitle: 'Shopping Cart / Phone Shop',
    description:
      'Built Java Spring Boot backend applications with REST APIs, Spring Security, JWT authentication, permission-based access control, PostgreSQL, validation, pagination, reporting, and bulk product import.',
    tags: [
      { name: 'Java', icon: javaIcon },
      { name: 'Spring Boot', icon: springBootIcon },
      { name: 'Spring Security', icon: springSecurityIcon },
      { name: 'PostgreSQL', icon: postgresIcon },
    ],
    links: [
      { label: 'Shopping Cart Backend (GitHub)', url: 'https://github.com/Makara-Nob/Shopping_Cart_Backend' },
    ],
  },
  {
    title: 'VetMS — Veterinary Clinic Management System',
    subtitle: 'Live Production Desktop App | C#, .NET 8, Blazor Hybrid, PostgreSQL',
    description:
      'Built and deployed a live Windows desktop clinic management application for a veterinary business using .NET 8 Blazor Hybrid (WinForms + WebView) and PostgreSQL. Includes customer and pet profiles, appointments, medical & CBC records, medication tracking, QuestPDF document generation, Telegram alerts, and an installer with auto-update support.',
    tags: [
      { name: 'C#', icon: csharpIcon },
      { name: '.NET', icon: dotnetIcon },
      { name: 'PostgreSQL', icon: postgresIcon },
      { name: 'Telegram Bot API', icon: telegramIcon },
    ],
    links: [
      { label: 'github.com/Makara-Nob/vet-ms', url: 'https://github.com/Makara-Nob/vet-ms' },
      { label: 'Post (Facebook)', url: 'https://www.facebook.com/share/p/1AJoQ5ChcF/' },
    ],
    screenshots: [
      { src: vetmsDashboard, label: 'Dashboard' },
      { src: vetmsPatients, label: 'Patients List' },
      { src: vetmsProfile, label: 'Patient Profile' },
      { src: vetmsNewPatient, label: 'New Patient Form' },
      { src: vetmsLogin, label: 'Login Screen' },
    ],
  },
];

function ProjectGallery({ screenshots, projectTitle, onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screenshots[activeIndex];

  return (
    <div className="flex flex-col gap-2 pt-1">
      <button
        type="button"
        onClick={() => onOpenLightbox(screenshots, activeIndex)}
        className="group relative w-full overflow-hidden rounded-lg border border-white/15 bg-black/40 text-left focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <img
          src={current.src}
          alt={`${projectTitle} — ${current.label}`}
          className="w-full h-56 sm:h-72 object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
        />
        <span className="absolute bottom-2 right-2 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-medium text-gray-200 backdrop-blur-sm border border-white/10">
          {current.label} &middot; Click to zoom
        </span>
      </button>

      <div className="grid grid-cols-5 gap-2">
        {screenshots.map((shot, idx) => (
          <button
            key={shot.label}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className={`relative overflow-hidden rounded-md border transition-all ${
              idx === activeIndex
                ? 'border-blue-400 ring-1 ring-blue-400 opacity-100'
                : 'border-white/15 opacity-65 hover:opacity-100'
            }`}
            title={shot.label}
          >
            <img
              src={shot.src}
              alt={`${projectTitle} — ${shot.label} thumbnail`}
              className="w-full h-12 sm:h-14 object-cover object-top"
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
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="PROJECT" className="container max-w-3xl mx-auto px-4 text-left">
      <h2 className="text-2xl font-bold text-center text-textPrimary mb-6">
        Technical Projects
      </h2>

      <div className="flex flex-col gap-4">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="rounded-xl border border-white/15 bg-black/20 backdrop-blur-sm p-5 flex flex-col gap-3"
          >
            <div>
              <h3 className="text-base font-semibold text-white">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-gray-300 mt-0.5">
                {project.subtitle}
              </p>
            </div>

            <p className="text-sm text-gray-200 leading-relaxed">
              {project.description}
            </p>

            {project.screenshots && project.screenshots.length > 0 && (
              <ProjectGallery
                screenshots={project.screenshots}
                projectTitle={project.title}
                onOpenLightbox={(items, index) => setLightbox({ items, index })}
              />
            )}

            <div className="flex flex-wrap gap-2">
              {project.tags.map(({ name, icon }) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-200 bg-white/10 border border-white/15 px-2.5 py-1 rounded-full"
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
              <div className="flex flex-wrap gap-4">
                {project.links.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-blue-300 hover:underline w-fit"
                  >
                    {item.label} &rarr;
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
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
                {lightbox.items[lightbox.index].label} ({lightbox.index + 1} / {lightbox.items.length})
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
                    index: (prev.index - 1 + prev.items.length) % prev.items.length,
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
