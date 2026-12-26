import { usePortalForm } from "@/hooks/use-portal-form";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/trabaja-con-nosotros.css?raw";

export const Route = createFileRoute("/trabaja-con-nosotros")({
  head: () => ({
    meta: [
      { title: "Trabaja con nosotros | IMPULSA Suite" },
      { name: "description", content: "Trabaja con nosotros | IMPULSA Suite" },
      { property: "og:title", content: "Trabaja con nosotros | IMPULSA Suite" },
      {
        property: "og:description",
        content: "Trabaja con nosotros | IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: {
        className: "suite-home suite-careers",
        "data-site-import-popup-incomplete": "limit",
      },
    },
  },
  component: Index,
});

function Index() {
  const portalForm = usePortalForm("/trabaja-con-nosotros");
  useEffect(() => {
    document.body.setAttribute(
      "data-import-hydrated",
      window.location.pathname,
    );
    return () => document.body.removeAttribute("data-import-hydrated");
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeMobileMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeMobileMenu);
    return () => document.removeEventListener("keydown", closeMobileMenu);
  }, [mobileMenuOpen]);
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const menuRoot2 = useRef<Element | null>(null);
  const menuRoot3 = useRef<Element | null>(null);
  const [activeSlide5, setActiveSlide5] = useState(0);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![
          menuRoot0.current,
          menuRoot1.current,
          menuRoot2.current,
          menuRoot3.current,
        ].some((root) => root?.contains(event.target as Node))
      )
        setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu0(null);
    };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openMenu0]);
  useImportedLayout();
  const carouselContent0 = (
    <>
      {activeSlide5 === 0 && (
        <Fragment key={0}>
          <h2 id="jobsTitle">Vacantes y bolsa de talento</h2>
          <div
            className="careers-filters"
            role="group"
            aria-label="Filtrar por área"
          >
            <button
              className="careers-filter"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setActiveSlide5((index) => (index + -1 + 2) % 2);
              }}
              type="button"
              aria-controls="jobGrid"
              aria-pressed="true"
            >
              Todos
            </button>
            <button
              className="careers-filter"
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Ventas
            </button>
            <button
              className="careers-filter"
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Postventa
            </button>
            <button
              className="careers-filter"
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Marketing
            </button>
            <button
              className="careers-filter"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setActiveSlide5((index) => (index + 1 + 2) % 2);
              }}
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              TI
            </button>
          </div>
          <p
            className="careers-visually-hidden"
            id="filterStatus"
            role="status"
          >
            13 cargos visibles
          </p>
          <div className="careers-list" id="jobGrid">
            <article className="careers-job">
              <div>
                <h3>Ejecutivo Comercial (AE)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">Ventas</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Acompañar a potenciales clientes durante el proceso comercial.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en ventas consultivas y seguimiento de
                  oportunidades.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                aria-expanded={openMenu0 === "observed-2"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-2" ? null : "observed-2",
                  );
                }}
                type="button"
                aria-haspopup="dialog"
                aria-controls="applicationDialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo Comercial (AE)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Desarrollador de Negocios (SDR)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">Ventas</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Identificar y calificar oportunidades para el equipo
                  comercial.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en prospección y comunicación con clientes
                  potenciales.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                aria-expanded={openMenu0 === "observed-3"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-3" ? null : "observed-3",
                  );
                }}
                type="button"
                aria-haspopup="dialog"
                aria-controls="applicationDialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Desarrollador de Negocios (SDR)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Ejecutivo de Onboarding (COS)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Postventa
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Guiar a nuevos clientes durante sus primeros pasos con la
                  plataforma.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en implementación, capacitación o
                  acompañamiento de clientes.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo de Onboarding (COS)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Ejecutivo de Soporte (CSS)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Postventa
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Atender consultas y dar seguimiento a solicitudes de soporte.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en atención al cliente y resolución de
                  incidencias.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo de Soporte (CSS)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Ejecutivo de Experiencia (CXS)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Postventa
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Acompañar a los clientes en la adopción de la plataforma y
                  recoger sus comentarios.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en seguimiento de clientes o gestión de su
                  experiencia.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo de Experiencia (CXS)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Marketing de Contenidos</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Planificar y crear contenidos para los canales de marketing.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en redacción, edición y planificación
                  editorial.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Marketing de Contenidos
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Paid Media Specialist</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Gestionar campañas publicitarias y analizar su rendimiento.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en publicidad digital, medición y
                  optimización de campañas.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Paid Media Specialist
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Coordinador de Marketing</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Planificar el calendario de campañas y coordinar entregables
                  con Contenidos, Paid Media y Ventas.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en coordinación de proyectos de marketing,
                  gestión de campañas y seguimiento de resultados.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Coordinador de Marketing
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Especialista en Marketing</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Definir cómo presentar las soluciones de IMPULSA a empresas y
                  preparar casos de uso, materiales para demos y mensajes de
                  lanzamiento.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en marketing de producto B2B, posicionamiento
                  y creación de materiales para Ventas.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Especialista en Marketing
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Desarrollador de Software</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>Desarrollar y mantener funcionalidades de la plataforma.</p>
                <p className="careers-job-detail">
                  Experiencia afín en desarrollo de software, pruebas y
                  colaboración técnica.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Desarrollador de Software
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>SDET</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Diseñar y automatizar pruebas para detectar regresiones en el
                  producto.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en pruebas de software y automatización.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular<span className="careers-visually-hidden"> a SDET</span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Ingeniero/a DevOps</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Automatizar despliegues y mejorar la disponibilidad, el
                  monitoreo y la recuperación de la plataforma.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en operación en la nube, CI/CD y respuesta a
                  incidentes.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ingeniero/a DevOps
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Analista QA</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Validar los flujos de CRM y SAC, reproducir errores y
                  comprobar sus correcciones.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en pruebas funcionales y exploratorias, y
                  documentación de defectos.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden"> a Analista QA</span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
          </div>
        </Fragment>
      )}
      {activeSlide5 === 1 && (
        <Fragment key={1}>
          <h2 id="jobsTitle">Vacantes y bolsa de talento</h2>
          <div
            className="careers-filters"
            role="group"
            aria-label="Filtrar por área"
          >
            <button
              className="careers-filter"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setActiveSlide5((index) => (index + -1 + 2) % 2);
              }}
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Todos
            </button>
            <button
              className="careers-filter"
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Ventas
            </button>
            <button
              className="careers-filter"
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Postventa
            </button>
            <button
              className="careers-filter"
              type="button"
              aria-controls="jobGrid"
              aria-pressed="false"
            >
              Marketing
            </button>
            <button
              className="careers-filter"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setActiveSlide5((index) => (index + 1 + 2) % 2);
              }}
              type="button"
              aria-controls="jobGrid"
              aria-pressed="true"
            >
              TI
            </button>
          </div>
          <p
            className="careers-visually-hidden"
            id="filterStatus"
            role="status"
          >
            4 cargos visibles
          </p>
          <div className="careers-list" id="jobGrid">
            <article className="careers-job" hidden>
              <div>
                <h3>Ejecutivo Comercial (AE)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">Ventas</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Acompañar a potenciales clientes durante el proceso comercial.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en ventas consultivas y seguimiento de
                  oportunidades.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                aria-expanded={openMenu0 === "observed-2"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-2" ? null : "observed-2",
                  );
                }}
                type="button"
                aria-haspopup="dialog"
                aria-controls="applicationDialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo Comercial (AE)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Desarrollador de Negocios (SDR)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">Ventas</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Identificar y calificar oportunidades para el equipo
                  comercial.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en prospección y comunicación con clientes
                  potenciales.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                aria-expanded={openMenu0 === "observed-3"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-3" ? null : "observed-3",
                  );
                }}
                type="button"
                aria-haspopup="dialog"
                aria-controls="applicationDialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Desarrollador de Negocios (SDR)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Ejecutivo de Onboarding (COS)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Postventa
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Guiar a nuevos clientes durante sus primeros pasos con la
                  plataforma.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en implementación, capacitación o
                  acompañamiento de clientes.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo de Onboarding (COS)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Ejecutivo de Soporte (CSS)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Postventa
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Atender consultas y dar seguimiento a solicitudes de soporte.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en atención al cliente y resolución de
                  incidencias.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo de Soporte (CSS)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Ejecutivo de Experiencia (CXS)</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Postventa
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Acompañar a los clientes en la adopción de la plataforma y
                  recoger sus comentarios.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en seguimiento de clientes o gestión de su
                  experiencia.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ejecutivo de Experiencia (CXS)
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Marketing de Contenidos</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Planificar y crear contenidos para los canales de marketing.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en redacción, edición y planificación
                  editorial.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Marketing de Contenidos
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Paid Media Specialist</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Gestionar campañas publicitarias y analizar su rendimiento.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en publicidad digital, medición y
                  optimización de campañas.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Paid Media Specialist
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Coordinador de Marketing</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Planificar el calendario de campañas y coordinar entregables
                  con Contenidos, Paid Media y Ventas.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en coordinación de proyectos de marketing,
                  gestión de campañas y seguimiento de resultados.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Coordinador de Marketing
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job" hidden>
              <div>
                <h3>Especialista en Marketing</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">
                    Marketing
                  </span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Definir cómo presentar las soluciones de IMPULSA a empresas y
                  preparar casos de uso, materiales para demos y mensajes de
                  lanzamiento.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en marketing de producto B2B, posicionamiento
                  y creación de materiales para Ventas.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Especialista en Marketing
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Desarrollador de Software</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>Desarrollar y mantener funcionalidades de la plataforma.</p>
                <p className="careers-job-detail">
                  Experiencia afín en desarrollo de software, pruebas y
                  colaboración técnica.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Desarrollador de Software
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>SDET</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Diseñar y automatizar pruebas para detectar regresiones en el
                  producto.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en pruebas de software y automatización.
                </p>
                <p className="careers-job-status">Recibiendo postulaciones</p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular<span className="careers-visually-hidden"> a SDET</span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Ingeniero/a DevOps</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Automatizar despliegues y mejorar la disponibilidad, el
                  monitoreo y la recuperación de la plataforma.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en operación en la nube, CI/CD y respuesta a
                  incidentes.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden">
                  {" "}
                  a Ingeniero/a DevOps
                </span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
            <article className="careers-job">
              <div>
                <h3>Analista QA</h3>
                <div className="careers-tags">
                  <span className="careers-tag careers-tag--area">TI</span>
                  <span className="careers-tag">Híbrido</span>
                  <span className="careers-tag">Remoto</span>
                </div>
                <p>
                  Validar los flujos de CRM y SAC, reproducir errores y
                  comprobar sus correcciones.
                </p>
                <p className="careers-job-detail">
                  Experiencia afín en pruebas funcionales y exploratorias, y
                  documentación de defectos.
                </p>
                <p className="careers-job-status">
                  Bolsa de talento · Postulación permanente
                </p>
              </div>
              <button
                className="button button--ghost careers-job-apply"
                type="button"
                aria-haspopup="dialog"
              >
                Postular
                <span className="careers-visually-hidden"> a Analista QA</span>
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
                {"\n                            "}
              </button>
            </article>
          </div>
        </Fragment>
      )}
    </>
  );
  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="1"]{transform:none!important;}}}'
        }
      </style>
      <svg className="suite-sprite absolute" aria-hidden="true">
        <defs>
          <symbol id="s-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </symbol>
          <symbol id="s-spark" viewBox="0 0 32 32">
            <path d="M14 3c1.3 7.4 3.6 9.7 11 11-7.4 1.3-9.7 3.6-11 11C12.7 17.6 10.4 15.3 3 14c7.4-1.3 9.7-3.6 11-11Zm12 17c.5 3.3 1.7 4.5 5 5-3.3.5-4.5 1.7-5 5-.5-3.3-1.7-4.5-5-5 3.3-.5 4.5-1.7 5-5Z" />
          </symbol>
          <symbol id="s-check" viewBox="0 0 24 24">
            <path d="m5 12 4.5 4.5L19 7" />
          </symbol>
          <symbol id="s-chart" viewBox="0 0 24 24">
            <path d="M4 20V4m0 16h16M8 15l3-3 3 2 5-6" />
          </symbol>
          <symbol id="s-chat" viewBox="0 0 24 24">
            <path d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.4A8 8 0 1 1 20 11.5Z" />
          </symbol>
          <symbol id="s-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="s-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 21v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 10v-2a6 6 0 0 0-3-5.2" />
          </symbol>
          <symbol id="s-cal" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4m8-4v4" />
          </symbol>
          <symbol id="s-bolt" viewBox="0 0 24 24">
            <path d="m13 2-9 12h7l-1 8 10-12h-7z" />
          </symbol>
          <symbol id="s-globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </symbol>
          <symbol id="s-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
          <symbol id="s-chevron" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </symbol>
          <symbol id="s-route" viewBox="0 0 24 24">
            <path d="M5 5h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" />
            <circle cx="5" cy="5" r="1.5" />
            <circle cx="19" cy="17" r="1.5" />
          </symbol>
          <symbol id="s-grid" viewBox="0 0 24 24">
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <rect x="14" y="14" width="6" height="6" rx="1" />
          </symbol>
          <symbol id="s-layers" viewBox="0 0 24 24">
            <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />
          </symbol>
          <symbol id="s-person" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 21v-1.5a7 7 0 0 1 14 0V21" />
          </symbol>
          <symbol id="s-target" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="4" />
            <path d="M12 12h.01" />
          </symbol>
          <symbol id="s-trend" viewBox="0 0 24 24">
            <path d="m4 17 6-6 4 3 6-7m-5 0h5v5" />
          </symbol>
          <symbol id="s-whatsapp" viewBox="0 0 24 24">
            <path d="M5 20l1-3a8 8 0 1 1 3 2.5L5 20Z" />
            <path d="M9 8.5c0 2.7 2.8 5.5 5.5 5.5l1-1.4-2-1.1-.9.8a4.3 4.3 0 0 1-2-2l.7-.8-1-2-1.3 1Z" />
          </symbol>
        </defs>
      </svg>
      <header
        className={mobileMenuOpen ? "suite-nav menu-open" : "suite-nav"}
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="suiteNav"
        data-site-import-scroll-header={
          '{"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="suite-nav__inner">
          <a
            className="suite-brand"
            aria-label="IMPULSA Suite, inicio"
            href="/"
          >
            <img
              width={1848}
              height={537}
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA Suite"
            />
          </a>
          <nav
            className="suite-nav__links"
            id="suiteMenu"
            aria-label="Navegación principal"
          >
            <a href="/">Inicio</a>
            <div
              className={
                openMenu0 === "observed-0"
                  ? "solutions-menu is-open"
                  : "solutions-menu"
              }
              onMouseEnter={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0("observed-0");
              }}
              onMouseLeave={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0(null);
              }}
            >
              <button
                className="solutions-menu__trigger"
                aria-expanded={openMenu0 === "observed-0"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-0" ? null : "observed-0",
                  );
                }}
                type="button"
                aria-controls="suiteSolutionsMenu"
              >
                Soluciones{" "}
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div
                className="solutions-menu__panel"
                data-import-mobile-style={"0"}
                hidden={openMenu0 === "observed-0" ? undefined : true}
                ref={(node) => {
                  menuRoot1.current = node;
                }}
                style={
                  openMenu0 === "observed-0"
                    ? ({
                        "--solutions-menu-offset": "0px",
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                      } as CSSProperties)
                    : ({
                        "--solutions-menu-offset": "0px",
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                        display: "none",
                      } as CSSProperties)
                }
                id="suiteSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="357"
              >
                <div className="solutions-menu__column">
                  <p>Plataforma</p>
                  <a className="solutions-menu__item" href="/crm">
                    {"\n            "}
                    <span className="solutions-menu__icon">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M4 20V4m0 16h16M8 15l3-3 3 2 5-6" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>IMPULSA CRM</b>
                      <small>Fuerza de ventas, clientes y cotizaciones</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/sac">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--blue">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.4A8 8 0 1 1 20 11.5Z" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>IMPULSA SAC</b>
                      <small>
                        Conversaciones por WhatsApp e inteligencia artificial
                      </small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/complementos">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--violet">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <rect x="4" y="4" width="6" height="6" rx="1" />
                        <rect x="14" y="4" width="6" height="6" rx="1" />
                        <rect x="4" y="14" width="6" height="6" rx="1" />
                        <rect x="14" y="14" width="6" height="6" rx="1" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Complementos</b>
                      <small>Capacidades para ampliar la Suite</small>
                    </span>
                    {"\n          "}
                  </a>
                </div>
                <div className="solutions-menu__column">
                  <p>Servicios</p>
                  <a className="solutions-menu__item" href="/metodologia">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--deep">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M5 5h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" />
                        <circle cx="5" cy="5" r="1.5" />
                        <circle cx="19" cy="17" r="1.5" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Metodología IMPULSA</b>
                      <small>Implementación, adopción y acompañamiento</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a
                    className="solutions-menu__item"
                    href="/metodologia-avanza"
                  >
                    {"\n            "}
                    <span className="solutions-menu__icon">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M4 18l6-6 4 4 6-9m-5 0h5v5" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Metodología AVANZA</b>
                      <small>
                        Diagnóstico de madurez y consultoría comercial
                      </small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/servicios/ti">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--blue">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M9 15l6-6m-7 8-2 2a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m6-4 2-2a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Integraciones TI</b>
                      <small>Proyectos de integración a medida</small>
                    </span>
                    {"\n          "}
                  </a>
                </div>
                <div className="solutions-menu__column solutions-menu__column--agents">
                  <p>Agentes</p>
                  <a
                    className="solutions-menu__item"
                    href="/arm#conversacional"
                  >
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--blue">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.4A8 8 0 1 1 20 11.5Z" />
                        <path d="M9 12h6" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Conversacional</b>
                      <small>Atención por WhatsApp</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/arm#prospeccion">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--deep">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="8" />
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 12h.01" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Prospección</b>
                      <small>Califica prospectos</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/arm#oportunidades">
                    {"\n            "}
                    <span className="solutions-menu__icon">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="m4 17 6-6 4 3 6-7m-5 0h5v5" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Oportunidades</b>
                      <small>Seguimiento y cotizaciones</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/arm#postventa">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--violet">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="m5 12 4.5 4.5L19 7" />
                        <circle cx="12" cy="12" r="9" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Postventa</b>
                      <small>Consultas y tickets</small>
                    </span>
                    {"\n          "}
                  </a>
                </div>
              </div>
            </div>
            <a href="/planes">Planes</a>
            <a href="/casos">Casos</a>
            <div className="resources-menu is-active">
              <button
                className="resources-menu__trigger"
                aria-expanded={openMenu0 === "observed-1"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-1" ? null : "observed-1",
                  );
                }}
                type="button"
                aria-controls="suiteResourcesMenu"
              >
                Recursos{" "}
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div
                className="resources-menu__panel"
                data-import-mobile-style={"1"}
                hidden={openMenu0 === "observed-1" ? undefined : true}
                ref={(node) => {
                  menuRoot2.current = node;
                }}
                style={
                  openMenu0 === "observed-1"
                    ? {
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                      }
                    : {
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                        display: "none",
                      }
                }
                id="suiteResourcesMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="443"
              >
                <section
                  className="resources-menu__column"
                  aria-label="Utilidades"
                >
                  <p>Utilidades</p>
                  <a
                    className="resources-menu__item"
                    href="https://tutoriales.impulsasac.com/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Academia <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Tutoriales y guías para utilizar IMPULSA</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="https://www.sistemaimpulsa.com/blog/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Blog Ventas{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>
                        Estrategias de ventas, CRM y gestión comercial
                      </small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="https://impulsagratis.com/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Herramientas Gratis{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>
                        Herramientas gratuitas para gestionar y vender
                      </small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item is-active"
                    aria-current="page"
                    href="#"
                  >
                    <span>
                      <b>Trabaja con nosotros</b>
                      <small>Únete a nuestro equipo</small>
                    </span>
                  </a>
                </section>
                <section
                  className="resources-menu__column"
                  aria-label="Empresa"
                >
                  <p>Empresa</p>
                  <a
                    className="resources-menu__item"
                    href="/lp/referidos"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Referidos{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Recomienda IMPULSA y accede a beneficios</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="/lp/partner"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Partner <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Conoce nuestro programa de partners</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="/nosotros"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Nosotros <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Conoce a IMPULSA y nuestra historia</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="https://www.impulsasuite.com/blog/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Novedades IMPULSA{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Lo último en nuestra empresa</small>
                    </span>
                  </a>
                </section>
              </div>
            </div>
            <a
              className="suite-nav__login"
              href="https://app.sistemaimpulsa.com/"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a
              className="suite-nav__cta suite-nav__cta--mobile button button--small"
              href="/contacto"
            >
              Solicitar demostración
            </a>
          </nav>
          <div className="suite-nav__actions">
            <a
              className="suite-nav__cta suite-nav__cta--desktop button button--small"
              href="/contacto"
            >
              Solicitar demostración
            </a>
            <button
              className="suite-menu-button"
              id="suiteMenuButton"
              type="button"
              aria-label="Abrir menú"
              aria-controls="suiteMenu"
              aria-expanded={mobileMenuOpen}
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <svg>
                <use {...({ href: "#s-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main className="careers">
        <section
          className="careers-hero suite-hero-surface isolate overflow-hidden relative"
          aria-labelledby="careersTitle"
        >
          <div
            className="suite-hero-surface__glow inset-0 pointer-events-none absolute -z-1"
            aria-hidden="true"
          />
          <div className="suite-container careers-hero-layout">
            <div>
              <span className="eyebrow gap-[8px]">Trabaja con nosotros</span>
              <h1 id="careersTitle">
                Crea el futuro de las ventas en Latinoamérica.
              </h1>
              <p>
                Únete al equipo que desarrolla tecnología para conectar las
                ventas, la atención y la operación de empresas en la región.
              </p>
              <div className="careers-actions flex-wrap">
                <a className="button" href="#vacantes">
                  Ver vacantes{" "}
                  <svg aria-hidden="true">
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
                <a className="button button--ghost" href="/nosotros">
                  Conoce a IMPULSA
                </a>
              </div>
            </div>
            <picture>
              <source
                type="image/webp"
                srcSet="/site-assets/7e62df8a1bc89bdb.webp 480w, /site-assets/b6d23d2304d460d1.webp 880w"
                sizes="(max-width: 528px) calc(100vw - 48px), (max-width: 760px) 480px, (max-width: 1228px) calc(48vw - 24px), 565px"
              />
              <img
                className="h-auto [@media(max-width:760px)]:my-0 [@media(max-width:760px)]:mx-auto"
                src="/site-assets/2bb30082d36172aa.png"
                width="880"
                height="652"
                alt="Integrantes del equipo de IMPULSA reunidos alrededor de una mesa"
                fetchPriority="high"
              />
            </picture>
          </div>
        </section>
        <section className="careers-culture" aria-labelledby="cultureTitle">
          <div className="suite-container">
            <h2 id="cultureTitle">Cómo trabajamos</h2>
            <div className="careers-culture-grid">
              <article>
                <span className="careers-icon">
                  <svg aria-hidden="true">
                    <use {...({ href: "#s-trend" } as any)} />
                  </svg>
                </span>
                <h3>Crecimiento</h3>
                <p>
                  Impulsamos carreras. Tendrás espacio para aprender y liderar.
                </p>
              </article>
              <article>
                <span className="careers-icon">
                  <svg aria-hidden="true">
                    <use {...({ href: "#s-globe" } as any)} />
                  </svg>
                </span>
                <h3>Flexibilidad</h3>
                <p>
                  Todas nuestras vacantes ofrecen modalidades híbrida y remota.
                </p>
              </article>
              <article>
                <span className="careers-icon">
                  <svg aria-hidden="true">
                    <use {...({ href: "#s-bolt" } as any)} />
                  </svg>
                </span>
                <h3>Innovación</h3>
                <p>
                  Si tienes una idea mejor, la implementamos. Aquí tu voz tiene
                  peso real.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          className="careers-jobs suite-container"
          id="vacantes"
          aria-labelledby="jobsTitle"
          tabIndex={-1}
          data-site-import-carousel-root="0"
        >
          {carouselContent0}
        </section>
        <section
          className="careers-spontaneous text-center"
          id="postulacion-espontanea"
          aria-labelledby="spontaneousTitle"
        >
          <div className="suite-container">
            <h2 id="spontaneousTitle">¿No ves tu rol ideal?</h2>
            <p>Cuéntanos qué tipo de rol te interesa en IMPULSA Suite.</p>
            <button
              className="button button--white"
              type="button"
              aria-haspopup="dialog"
            >
              Postulación espontánea{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
              {"\n                "}
            </button>
          </div>
        </section>
      </main>
      <dialog
        className="careers-dialog"
        hidden={openMenu0 === "observed-2" ? undefined : true}
        open={openMenu0 === "observed-2" ? true : false}
        ref={(node) => {
          menuRoot3.current = node;
        }}
        style={openMenu0 === "observed-2" ? {} : { display: "none" }}
        id="applicationDialog"
        aria-labelledby="modalTitle"
        data-site-import-observed-popup=""
      >
        <button
          className="careers-dialog-close"
          id="closeApplication"
          type="button"
          aria-label="Cerrar formulario"
        >
          ×
        </button>
        <div id="formSection">
          <h2 id="modalTitle" tabIndex={-1}>
            Postular a Ejecutivo Comercial (AE)
          </h2>
          <form
            id="hrForm"
            method="post"
            aria-describedby="privacyNotice"
            onSubmit={portalForm.onSubmit}
            aria-busy={portalForm.isPending}
          >
            <div className="careers-form-grid">
              <div className="contact-field">
                <label htmlFor="applicationName">Nombre completo</label>
                <input
                  id="applicationName"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="applicationEmail">Correo electrónico</label>
                <input
                  id="applicationEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>
            </div>
            <div className="careers-form-grid">
              <div className="contact-field">
                <label htmlFor="applicationCountry">País</label>
                <input
                  id="applicationCountry"
                  name="pais"
                  type="text"
                  autoComplete="country-name"
                  maxLength={80}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="applicationPhone">
                  WhatsApp{" "}
                  <span className="careers-field-optional">(opcional)</span>
                </label>
                <input
                  id="applicationPhone"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  maxLength={28}
                  placeholder="+56 9…"
                />
              </div>
            </div>
            <div className="careers-form-grid">
              <div className="contact-field">
                <label htmlFor="applicationEducation">
                  Carrera universitaria{" "}
                  <span className="careers-field-optional">(opcional)</span>
                </label>
                <input
                  id="applicationEducation"
                  name="carrera"
                  type="text"
                  maxLength={150}
                />
              </div>
              <div className="contact-field" id="salaryField">
                <label htmlFor="applicationSalary">
                  Pretensión líquida mensual (USD)
                </label>
                <input
                  id="applicationSalary"
                  name="renta_liquida_usd"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  max="999999999.99"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="contact-field">
              <label htmlFor="applicationLinkedIn">
                Perfil de LinkedIn{" "}
                <span className="careers-field-optional">(opcional)</span>
              </label>
              <input
                id="applicationLinkedIn"
                name="linkedin"
                type="url"
                maxLength={350}
              />
            </div>
            <input
              name="posicion"
              type="hidden"
              defaultValue="Ejecutivo Comercial (AE)"
            />
            <div hidden>
              <label htmlFor="applicationWebsite">
                Deja en blanco este campo
              </label>
              <input
                id="applicationWebsite"
                name="company_website"
                autoComplete="off"
                tabIndex={-1}
              />
            </div>
            <div className="contact-field">
              <label id="motivationLabel" htmlFor="applicationMotivation">
                ¿Por qué te interesa este cargo?
              </label>
              <textarea
                id="applicationMotivation"
                name="motivo"
                rows={4}
                maxLength={2000}
                required
              />
            </div>
            <p className="careers-form-note" id="privacyNotice">
              Usaremos tus datos para evaluar tu postulación y contactarte sobre
              oportunidades afines. Los conservaremos durante 12 meses. Consulta
              la{" "}
              <a href="/privacidad#retencion" rel="noopener" target="_blank">
                Política de Privacidad
                <span className="careers-visually-hidden">
                  {" "}
                  (se abre en otra pestaña)
                </span>
              </a>
              .
            </p>
            <p
              className="careers-form-error"
              id="formError"
              role="alert"
              tabIndex={-1}
              hidden
            />
            <button
              className="button careers-submit"
              type="submit"
              id="submitBtn"
            >
              Enviar postulación
            </button>
            <p
              className="careers-visually-hidden"
              id="submitStatus"
              role="status"
            />
          </form>
        </div>
        <div className="careers-success" id="successSection" hidden>
          <span className="careers-icon">
            <svg aria-hidden="true">
              <use {...({ href: "#s-check" } as any)} />
            </svg>
          </span>
          <h2 id="successTitle" tabIndex={-1}>
            ¡Postulación recibida!
          </h2>
          <p>Gracias por pensar en IMPULSA Suite.</p>
          <button className="button" type="button" id="closeSuccess">
            Cerrar
          </button>
        </div>
      </dialog>
      <ImportedFooter />
      <dialog
        className="careers-dialog"
        hidden={openMenu0 === "observed-3" ? undefined : true}
        open={openMenu0 === "observed-3" ? true : false}
        style={openMenu0 === "observed-3" ? {} : { display: "none" }}
        id="applicationDialog"
        aria-labelledby="modalTitle"
        data-site-import-observed-popup=""
      >
        <button
          className="careers-dialog-close"
          id="closeApplication"
          type="button"
          aria-label="Cerrar formulario"
        >
          ×
        </button>
        <div id="formSection">
          <h2 id="modalTitle" tabIndex={-1}>
            Postular a Desarrollador de Negocios (SDR)
          </h2>
          <form
            id="hrForm"
            method="post"
            aria-describedby="privacyNotice"
            onSubmit={portalForm.onSubmit}
            aria-busy={portalForm.isPending}
          >
            <div className="careers-form-grid">
              <div className="contact-field">
                <label htmlFor="applicationName">Nombre completo</label>
                <input
                  id="applicationName"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="applicationEmail">Correo electrónico</label>
                <input
                  id="applicationEmail"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </div>
            </div>
            <div className="careers-form-grid">
              <div className="contact-field">
                <label htmlFor="applicationCountry">País</label>
                <input
                  id="applicationCountry"
                  name="pais"
                  type="text"
                  autoComplete="country-name"
                  maxLength={80}
                  required
                />
              </div>
              <div className="contact-field">
                <label htmlFor="applicationPhone">
                  WhatsApp{" "}
                  <span className="careers-field-optional">(opcional)</span>
                </label>
                <input
                  id="applicationPhone"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  maxLength={28}
                  placeholder="+56 9…"
                />
              </div>
            </div>
            <div className="careers-form-grid">
              <div className="contact-field">
                <label htmlFor="applicationEducation">
                  Carrera universitaria{" "}
                  <span className="careers-field-optional">(opcional)</span>
                </label>
                <input
                  id="applicationEducation"
                  name="carrera"
                  type="text"
                  maxLength={150}
                />
              </div>
              <div className="contact-field" id="salaryField">
                <label htmlFor="applicationSalary">
                  Pretensión líquida mensual (USD)
                </label>
                <input
                  id="applicationSalary"
                  name="renta_liquida_usd"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  max="999999999.99"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="contact-field">
              <label htmlFor="applicationLinkedIn">
                Perfil de LinkedIn{" "}
                <span className="careers-field-optional">(opcional)</span>
              </label>
              <input
                id="applicationLinkedIn"
                name="linkedin"
                type="url"
                maxLength={350}
              />
            </div>
            <input
              name="posicion"
              type="hidden"
              defaultValue="Desarrollador de Negocios (SDR)"
            />
            <div hidden>
              <label htmlFor="applicationWebsite">
                Deja en blanco este campo
              </label>
              <input
                id="applicationWebsite"
                name="company_website"
                autoComplete="off"
                tabIndex={-1}
              />
            </div>
            <div className="contact-field">
              <label id="motivationLabel" htmlFor="applicationMotivation">
                ¿Por qué te interesa este cargo?
              </label>
              <textarea
                id="applicationMotivation"
                name="motivo"
                rows={4}
                maxLength={2000}
                required
              />
            </div>
            <p className="careers-form-note" id="privacyNotice">
              Usaremos tus datos para evaluar tu postulación y contactarte sobre
              oportunidades afines. Los conservaremos durante 12 meses. Consulta
              la{" "}
              <a href="/privacidad#retencion" rel="noopener" target="_blank">
                Política de Privacidad
                <span className="careers-visually-hidden">
                  {" "}
                  (se abre en otra pestaña)
                </span>
              </a>
              .
            </p>
            <p
              className="careers-form-error"
              id="formError"
              role="alert"
              tabIndex={-1}
              hidden
            />
            <button
              className="button careers-submit"
              type="submit"
              id="submitBtn"
            >
              Enviar postulación
            </button>
            <p
              className="careers-visually-hidden"
              id="submitStatus"
              role="status"
            />
          </form>
        </div>
        <div className="careers-success" id="successSection" hidden>
          <span className="careers-icon">
            <svg aria-hidden="true">
              <use {...({ href: "#s-check" } as any)} />
            </svg>
          </span>
          <h2 id="successTitle" tabIndex={-1}>
            ¡Postulación recibida!
          </h2>
          <p>Gracias por pensar en IMPULSA Suite.</p>
          <button className="button" type="button" id="closeSuccess">
            Cerrar
          </button>
        </div>
      </dialog>
    </>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer">
      <div className="suite-container">
        <div className="footer-grid">
          <div className="[@media(max-width:560px)]:col-start-1 [@media(max-width:560px)]:col-end-[-1] [@media(max-width:860px)]:col-start-1 [@media(max-width:860px)]:col-end-[-1]">
            <img
              className="footer-brand"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p>
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center">
              <img
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span>
                Meta
                <br />
                <small>Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3>Productos</h3>
            <a className="my-[9px] mx-0" href="/crm">
              IMPULSA CRM
            </a>
            <a className="my-[9px] mx-0" href="/sac">
              IMPULSA SAC
            </a>
            <a className="my-[9px] mx-0" href="/complementos">
              Complementos
            </a>
            <a className="my-[9px] mx-0" href="/metodologia">
              Metodología
            </a>
          </div>
          <div>
            <h3>Empresa</h3>
            <a className="my-[9px] mx-0" href="/nosotros">
              Nosotros
            </a>
            <a
              className="my-[9px] mx-0"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a className="my-[9px] mx-0" href="#">
              Trabaja con nosotros
            </a>
            <span className="footer-legal-links">
              <a
                className="m-0"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="m-0"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3>Recursos</h3>
            <a
              className="my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="my-[9px] mx-0"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="my-[9px] mx-0"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a className="my-[9px] mx-0" href="/lp/partner">
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom justify-between">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials gap-[12px]"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className="h-[32px] m-0"
              aria-label="LinkedIn de IMPULSA"
              href="https://www.linkedin.com/company/impulsasuite/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5.3 3.5A1.8 1.8 0 1 1 5.3 7a1.8 1.8 0 0 1 0-3.5ZM3.8 8.5h3V20h-3V8.5ZM8.8 8.5h2.9v1.6h.1c.4-.8 1.4-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.3V20h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20h-3V8.5Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0"
              aria-label="Instagram de IMPULSA"
              href="https://www.instagram.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M7.5 2.8h9a4.7 4.7 0 0 1 4.7 4.7v9a4.7 4.7 0 0 1-4.7 4.7h-9a4.7 4.7 0 0 1-4.7-4.7v-9a4.7 4.7 0 0 1 4.7-4.7Zm0 2A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.7-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0"
              aria-label="TikTok de IMPULSA"
              href="https://www.tiktok.com/@impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M15.3 3c.3 2.2 1.5 3.6 3.7 3.8v3.1a7 7 0 0 1-3.6-1.1v6.7a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.5 2.3V3h3Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0"
              aria-label="Facebook de IMPULSA"
              href="https://www.facebook.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5V13h2.8v8h3.4Z" />
              </svg>
            </a>
            {"\n      "}
          </span>
        </div>
      </div>
    </footer>
  );
}

function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(
      document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"),
    );
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-site-import-scroll-header]",
      ),
    )
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(
            node.dataset["siteImportScrollHeader"] || "{}",
          );
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const {
        node,
        states,
        original,
        originalFill,
        transform,
        priority,
      } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true")
          continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if (
          [states.desktop, states.mobile].some(
            (entry) => entry && Object.hasOwn(entry, "fill"),
          )
        ) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform)
            node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [
            ...(value.added || []),
            ...(value.removed || []),
          ]) {
            if (typeof token !== "string" || !token || /\s/.test(token))
              continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (
          reset ||
          !state ||
          !Number.isFinite(state.threshold) ||
          scrollTop() < state.threshold
        )
          continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor)
            until =
              anchor.getBoundingClientRect().top +
              scrollTop() +
              innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (
          typeof state.fill === "string" &&
          state.fill.length <= 256 &&
          !/url\(/i.test(state.fill)
        )
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token))
            node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token))
            node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
