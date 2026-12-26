import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/arm.css?raw";

export const Route = createFileRoute("/arm")({
  head: () => ({
    meta: [
      { title: "ARM · Agentes de IA para ventas y atención | IMPULSA Suite" },
      {
        name: "description",
        content: "ARM · Agentes de IA para ventas y atención | IMPULSA Suite",
      },
      {
        property: "og:title",
        content: "ARM · Agentes de IA para ventas y atención | IMPULSA Suite",
      },
      {
        property: "og:description",
        content: "ARM · Agentes de IA para ventas y atención | IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-arm-page" },
    },
  },
  component: Index,
});

function Index() {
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
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![menuRoot0.current, menuRoot1.current, menuRoot2.current].some(
          (root) => root?.contains(event.target as Node),
        )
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
  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="1"]{transform:none!important;}}}'
        }
      </style>
      <svg className="suite-sprite h-0 absolute" aria-hidden="true">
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
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":648},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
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
                data-site-import-responsive="376"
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
                  <a className="solutions-menu__item" href="#conversacional">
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
                  <a className="solutions-menu__item" href="#prospeccion">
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
                  <a className="solutions-menu__item" href="#oportunidades">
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
                  <a className="solutions-menu__item" href="#postventa">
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
            <div
              className={
                openMenu0 === "observed-1"
                  ? "resources-menu is-open"
                  : "resources-menu"
              }
              onMouseEnter={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0("observed-1");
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
                data-site-import-responsive="462"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e36-32c6-759f-a81a-e59a99000bc6"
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
                    className="resources-menu__item"
                    href="/trabaja-con-nosotros"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e36-32c6-759f-a81a-e59a99000bc6"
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
      <main>
        <ImportedSectionAgentesDeIAPara />
        <ImportedSectionQuHaceCadaAgente />
        <section
          className="arm-operation"
          aria-labelledby="arm-operation-title"
        >
          <div className="suite-container arm-operation__inner border border-solid border-[#cfe8e6] rounded-[20px] m-auto">
            <header className="arm-section-heading m-0">
              <h2
                className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.04em] leading-[1.15]"
                id="arm-operation-title"
              >
                Tú decides cómo avanzan
              </h2>
              <p className="text-[#456269] leading-[1.6] max-w-[590px]">
                Elige cuánto control quieres mantener sobre las acciones de tus
                agentes.
              </p>
            </header>
            <dl className="arm-modes m-0">
              <div className="[border-inline-start:2px_solid_rgb(130,201,196)]">
                <dt className="mb-[4px] [font:600_1rem_Poppins,Arial,sans-serif]">
                  Modo asistido
                </dt>
                <dd className="text-[#456269] leading-[1.55] m-0">
                  El agente prepara las acciones y tú las revisas y apruebas
                  antes de que se ejecuten.
                </dd>
              </div>
              <div className="[border-inline-start:2px_solid_rgb(130,201,196)]">
                <dt className="mb-[4px] [font:600_1rem_Poppins,Arial,sans-serif]">
                  Modo autónomo
                </dt>
                <dd className="text-[#456269] leading-[1.55] m-0">
                  El agente avanza por su cuenta en las tareas que le delegas.
                </dd>
              </div>
            </dl>
            <a className="button justify-self-start" href="/contacto">
              Solicitar demostración{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <ImportedFooter />
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon801454278728"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon733926870638"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionAgentesDeIAPara() {
  return (
    <section className="arm-hero text-[#f3fbfb]" aria-labelledby="arm-title">
      <div className="suite-container arm-hero__inner m-auto">
        <div>
          <span className="eyebrow text-[#a0f5e4] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            IMPULSA ARM
          </span>
          <h1
            className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(2.5rem,5.2vw,4.7rem)] tracking-[-0.06em] leading-[1.04] [color:inherit]"
            id="arm-title"
          >
            Agentes de IA para{" "}
            <em className="text-[#9ef0e2] not-italic">ventas y atención</em>.
          </h1>
          <p className="text-[#ccdee0] text-[clamp(1rem,1.7vw,1.15rem)] leading-[1.65] mb-[25px] max-w-[490px]">
            Atiende conversaciones, califica prospectos, da seguimiento a
            oportunidades y resuelve consultas de postventa con agentes que
            trabajan junto a tu equipo.
          </p>
          <a
            className={
              "button button--white arm-button [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#bafbee] [&:focus-visible]:outline-offset-3"
            }
            href="/contacto"
          >
            Solicitar demostración{" "}
            <svg aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
          </a>
        </div>
        <nav
          className="arm-hero__agents border border-solid border-[#c5f5f430] rounded-[22px] grid-cols-2"
          aria-label="Explorar agentes de ARM"
        >
          <a
            className={
              "arm-agent-link border border-solid border-[rgb(var(--orb-light,115_234_221)/.25)] rounded-[13px] grid-cols-[minmax(0px,1fr)_auto] min-w-0 wrap-anywhere [font:600_clamp(0.88rem,1.45vw,1.1rem)/1.25_Poppins,Arial,sans-serif] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#bafbee] [&:focus-visible]:outline-offset-3"
            }
            data-agent-theme="conversation"
            href="#conversacional"
          >
            {"\n            "}
            <span
              className="arm-agent-link__orb col-start-1 col-end-[-1] mt-px mr-0 mb-[7px] ml-0"
              aria-hidden="true"
            />
            {"\n            "}
            <span>Conversacional</span>
            {"\n            "}
            <svg className="fill-none h-[17px]" aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
            {"\n          "}
          </a>
          <a
            className={
              "arm-agent-link border border-solid border-[rgb(var(--orb-light,115_234_221)/.25)] rounded-[13px] grid-cols-[minmax(0px,1fr)_auto] min-w-0 wrap-anywhere [font:600_clamp(0.88rem,1.45vw,1.1rem)/1.25_Poppins,Arial,sans-serif] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#bafbee] [&:focus-visible]:outline-offset-3"
            }
            data-agent-theme="prospecting"
            href="#prospeccion"
          >
            {"\n            "}
            <span
              className="arm-agent-link__orb col-start-1 col-end-[-1] mt-px mr-0 mb-[7px] ml-0"
              aria-hidden="true"
            />
            {"\n            "}
            <span>Prospección</span>
            {"\n            "}
            <svg className="fill-none h-[17px]" aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
            {"\n          "}
          </a>
          <a
            className={
              "arm-agent-link border border-solid border-[rgb(var(--orb-light,115_234_221)/.25)] rounded-[13px] grid-cols-[minmax(0px,1fr)_auto] min-w-0 wrap-anywhere [font:600_clamp(0.88rem,1.45vw,1.1rem)/1.25_Poppins,Arial,sans-serif] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#bafbee] [&:focus-visible]:outline-offset-3"
            }
            href="#oportunidades"
          >
            {"\n            "}
            <span
              className="arm-agent-link__orb col-start-1 col-end-[-1] mt-px mr-0 mb-[7px] ml-0"
              aria-hidden="true"
            />
            {"\n            "}
            <span>Oportunidades</span>
            {"\n            "}
            <svg className="fill-none h-[17px]" aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
            {"\n          "}
          </a>
          <a
            className={
              "arm-agent-link border border-solid border-[rgb(var(--orb-light,115_234_221)/.25)] rounded-[13px] grid-cols-[minmax(0px,1fr)_auto] min-w-0 wrap-anywhere [font:600_clamp(0.88rem,1.45vw,1.1rem)/1.25_Poppins,Arial,sans-serif] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#bafbee] [&:focus-visible]:outline-offset-3"
            }
            data-agent-theme="after-sales"
            href="#postventa"
          >
            {"\n            "}
            <span
              className="arm-agent-link__orb col-start-1 col-end-[-1] mt-px mr-0 mb-[7px] ml-0"
              aria-hidden="true"
            />
            {"\n            "}
            <span>Postventa</span>
            {"\n            "}
            <svg className="fill-none h-[17px]" aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
            {"\n          "}
          </a>
        </nav>
      </div>
    </section>
  );
}

function ImportedSectionQuHaceCadaAgente() {
  return (
    <section className="arm-profiles" aria-labelledby="arm-profiles-title">
      <div className="suite-container m-auto">
        <header className="arm-section-heading mb-[clamp(20px,3vw,36px)]">
          <h2
            className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.04em] leading-[1.15]"
            id="arm-profiles-title"
          >
            Qué hace cada agente
          </h2>
          <p className="text-[#456269] leading-[1.6] max-w-[590px]">
            Los agentes usan la información de tu CRM y tus conversaciones para
            avanzar el trabajo en cada etapa.
          </p>
        </header>
        <div className="arm-profiles__grid">
          <article
            className={
              "arm-profile grid-rows-[auto_1fr] [container-type:inline-size] [&:target]:[box-shadow:rgb(210,239,235)_0px_0px_0px_2px]"
            }
            id="conversacional"
            data-agent-theme="conversation"
            aria-labelledby="arm-title-conversacional"
          >
            <header className="arm-profile__header">
              <span
                className="arm-profile__icon text-[var(--orb-accent,#b2fff0)]"
                aria-hidden="true"
              >
                <svg className="fill-none h-[19px]">
                  <use {...({ href: "#s-chat" } as any)} />
                </svg>
              </span>
              <div>
                <h3
                  className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.2rem,2vw,1.55rem)] tracking-[-0.04em]"
                  id="arm-title-conversacional"
                >
                  Conversacional
                </h3>
                <p className="text-[#456269] leading-normal">
                  Convierte conversaciones de WhatsApp en tareas y acciones.
                </p>
              </div>
            </header>
            <div
              className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative"
              data-agent-theme="conversation"
            >
              <div
                className="suite-agent-orb aspect-square rounded-[50%] [box-shadow:0_0_28px_rgb(var(--orb-light,72_221_212)/.36)] absolute z-1"
                aria-hidden="true"
              >
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
              </div>
              <ul
                className="suite-agent-orb-phrases grid-cols-[minmax(0,1fr)_var(--orb-size)_minmax(0,1fr)] grid-rows-[repeat(3,minmax(3.75em,1fr))] list-none m-0"
                role="list"
              >
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-whatsapp" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Atiendo tus{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      WhatsApp
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-target" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Creo{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      Prospectos
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-users" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Tengo diferentes{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      agentes
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-route" } as any)} />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      Derivo
                    </strong>{" "}
                    cuando corresponde
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Puedo hablar por{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      WhatsApp
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-grid" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Me conecto a{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      otros sistemas
                    </strong>
                  </span>
                </li>
              </ul>
            </div>
          </article>
          <article
            className={
              "arm-profile grid-rows-[auto_1fr] [container-type:inline-size] [&:target]:[box-shadow:rgb(210,239,235)_0px_0px_0px_2px]"
            }
            id="prospeccion"
            data-agent-theme="prospecting"
            aria-labelledby="arm-title-prospeccion"
          >
            <header className="arm-profile__header">
              <span
                className="arm-profile__icon text-[var(--orb-accent,#b2fff0)]"
                aria-hidden="true"
              >
                <svg className="fill-none h-[19px]">
                  <use {...({ href: "#s-target" } as any)} />
                </svg>
              </span>
              <div>
                <h3
                  className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.2rem,2vw,1.55rem)] tracking-[-0.04em]"
                  id="arm-title-prospeccion"
                >
                  Prospección
                </h3>
                <p className="text-[#456269] leading-normal">
                  Revisa tus prospectos, los califica y hace el primer contacto.
                </p>
              </div>
            </header>
            <div
              className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative"
              data-agent-theme="prospecting"
            >
              <div
                className="suite-agent-orb aspect-square rounded-[50%] [box-shadow:0_0_28px_rgb(var(--orb-light,72_221_212)/.36)] absolute z-1"
                aria-hidden="true"
              >
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
              </div>
              <ul
                className="suite-agent-orb-phrases grid-cols-[minmax(0,1fr)_var(--orb-size)_minmax(0,1fr)] grid-rows-[repeat(3,minmax(3.75em,1fr))] list-none m-0"
                role="list"
              >
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-target" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Califico tus{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      prospectos
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-route" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Hago{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      seguimiento
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Uso{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      WhatsApp, Mails o Llamadas
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-trend" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Puedo convertir a{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      Oportunidad
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-check" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Solicita{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      aprobaciones
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-users" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Soy uno más{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      de tu equipo
                    </strong>
                  </span>
                </li>
              </ul>
            </div>
          </article>
          <article
            className={
              "arm-profile grid-rows-[auto_1fr] [container-type:inline-size] [&:target]:[box-shadow:rgb(210,239,235)_0px_0px_0px_2px]"
            }
            id="oportunidades"
            aria-labelledby="arm-title-oportunidades"
          >
            <header className="arm-profile__header">
              <span
                className="arm-profile__icon text-[var(--orb-accent,#b2fff0)]"
                aria-hidden="true"
              >
                <svg className="fill-none h-[19px]">
                  <use {...({ href: "#s-trend" } as any)} />
                </svg>
              </span>
              <div>
                <h3
                  className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.2rem,2vw,1.55rem)] tracking-[-0.04em]"
                  id="arm-title-oportunidades"
                >
                  Oportunidades
                </h3>
                <p className="text-[#456269] leading-normal">
                  Prepara cotizaciones y hace seguimiento a oportunidades
                  estancadas.
                </p>
              </div>
            </header>
            <div className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative">
              <div
                className="suite-agent-orb aspect-square rounded-[50%] [box-shadow:0_0_28px_rgb(var(--orb-light,72_221_212)/.36)] absolute z-1"
                aria-hidden="true"
              >
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
              </div>
              <ul
                className="suite-agent-orb-phrases grid-cols-[minmax(0,1fr)_var(--orb-size)_minmax(0,1fr)] grid-rows-[repeat(3,minmax(3.75em,1fr))] list-none m-0"
                role="list"
              >
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-target" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Hago{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      seguimiento
                    </strong>{" "}
                    por ti
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Respondo{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      Emails, Teléfono o WhatsApp
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-mail" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Creo{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      cotizaciones
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-check" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Puedes solicitar{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      aprobaciones
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-route" } as any)} />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      Derivo
                    </strong>{" "}
                    cuando corresponde
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-users" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Trabajo como uno más{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      de tu equipo
                    </strong>
                  </span>
                </li>
              </ul>
            </div>
          </article>
          <article
            className={
              "arm-profile grid-rows-[auto_1fr] [container-type:inline-size] [&:target]:[box-shadow:rgb(210,239,235)_0px_0px_0px_2px]"
            }
            id="postventa"
            data-agent-theme="after-sales"
            aria-labelledby="arm-title-postventa"
          >
            <header className="arm-profile__header">
              <span
                className="arm-profile__icon text-[var(--orb-accent,#b2fff0)]"
                aria-hidden="true"
              >
                <svg className="fill-none h-[19px]">
                  <use {...({ href: "#s-check" } as any)} />
                </svg>
              </span>
              <div>
                <h3
                  className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.2rem,2vw,1.55rem)] tracking-[-0.04em]"
                  id="arm-title-postventa"
                >
                  Postventa
                </h3>
                <p className="text-[#456269] leading-normal">
                  Atiende clientes, gestiona tickets y procesos de postventa.
                </p>
              </div>
            </header>
            <div
              className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative"
              data-agent-theme="after-sales"
            >
              <div
                className="suite-agent-orb aspect-square rounded-[50%] [box-shadow:0_0_28px_rgb(var(--orb-light,72_221_212)/.36)] absolute z-1"
                aria-hidden="true"
              >
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
              </div>
              <ul
                className="suite-agent-orb-phrases grid-cols-[minmax(0,1fr)_var(--orb-size)_minmax(0,1fr)] grid-rows-[repeat(3,minmax(3.75em,1fr))] list-none m-0"
                role="list"
              >
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Resuelvo{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      dudas
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-layers" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Levanto{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      tickets
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-whatsapp" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Uso{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      WhatsApp, Mails o Llamadas
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-check" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Solicita{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      aprobaciones
                    </strong>
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-1 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-route" } as any)} />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      Derivo
                    </strong>{" "}
                    cuando es necesario
                  </span>
                </li>
                <li className="text-[#e0efef] text-[clamp(0.75rem,1.25vw,0.875rem)] col-start-3 leading-[1.35] wrap-anywhere">
                  <span
                    className="suite-agent-orb-phrases__icon"
                    aria-hidden="true"
                  >
                    <svg className="self-center text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                      <use {...({ href: "#s-users" } as any)} />
                    </svg>
                  </span>
                  <span>
                    Soy uno más{" "}
                    <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                      de tu equipo
                    </strong>
                  </span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer text-[#d1e5e5]">
      <div className="suite-container m-auto">
        <div className="footer-grid">
          <div className="[@media(max-width:560px)]:col-start-1 [@media(max-width:560px)]:col-end-[-1] [@media(max-width:860px)]:col-start-1 [@media(max-width:860px)]:col-end-[-1]">
            <img
              className="footer-brand"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="text-[#a8c7c6] text-[0.88rem] leading-[1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners">
              <img
                className="max-h-[30px] max-w-[52px] object-contain"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="text-white [font:600_0.76rem_Poppins]">
                Meta
                <br />
                <small className="text-[#a8c7c6] font-normal">
                  Business Partner
                </small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Productos
            </h3>
            <a className="text-[0.85rem] my-[9px] mx-0" href="/crm">
              IMPULSA CRM
            </a>
            <a className="text-[0.85rem] my-[9px] mx-0" href="/sac">
              IMPULSA SAC
            </a>
            <a className="text-[0.85rem] my-[9px] mx-0" href="/complementos">
              Complementos
            </a>
            <a className="text-[0.85rem] my-[9px] mx-0" href="/metodologia">
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Empresa
            </h3>
            <a className="text-[0.85rem] my-[9px] mx-0" href="/nosotros">
              Nosotros
            </a>
            <a
              className="text-[0.85rem] my-[9px] mx-0"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a
              className="text-[0.85rem] my-[9px] mx-0"
              href="/trabaja-con-nosotros"
            >
              Trabaja con nosotros
            </a>
            <span className="footer-legal-links text-[#b7d1d0] text-[0.85rem] my-[9px] mx-0">
              <a
                className="text-[0.85rem] m-0"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="text-[0.85rem] m-0"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Recursos
            </h3>
            <a
              className="text-[0.85rem] my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e36-32c6-759f-a81a-e59a99000bc6"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="text-[0.85rem] my-[9px] mx-0"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="text-[0.85rem] my-[9px] mx-0"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a className="text-[0.85rem] my-[9px] mx-0" href="/lp/partner">
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom text-[#97b9b8] text-[0.75rem] justify-between mt-[45px] [border-top:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:560px)]:leading-[1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="LinkedIn de IMPULSA"
              href="https://www.linkedin.com/company/impulsasuite/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M5.3 3.5A1.8 1.8 0 1 1 5.3 7a1.8 1.8 0 0 1 0-3.5ZM3.8 8.5h3V20h-3V8.5ZM8.8 8.5h2.9v1.6h.1c.4-.8 1.4-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.3V20h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20h-3V8.5Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="Instagram de IMPULSA"
              href="https://www.instagram.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M7.5 2.8h9a4.7 4.7 0 0 1 4.7 4.7v9a4.7 4.7 0 0 1-4.7 4.7h-9a4.7 4.7 0 0 1-4.7-4.7v-9a4.7 4.7 0 0 1 4.7-4.7Zm0 2A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.7-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="TikTok de IMPULSA"
              href="https://www.tiktok.com/@impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M15.3 3c.3 2.2 1.5 3.6 3.7 3.8v3.1a7 7 0 0 1-3.6-1.1v6.7a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.5 2.3V3h3Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="Facebook de IMPULSA"
              href="https://www.facebook.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
