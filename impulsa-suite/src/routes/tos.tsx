import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/tos.css?raw";

export const Route = createFileRoute("/tos")({
  head: () => ({
    meta: [
      { title: "Términos de Servicio | IMPULSA Suite" },
      { name: "description", content: "Términos de Servicio | IMPULSA Suite" },
      { property: "og:title", content: "Términos de Servicio | IMPULSA Suite" },
      {
        property: "og:description",
        content: "Términos de Servicio | IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-legal-page" },
    },
  },
  component: Index,
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [mobileMenuOpen]);
  useEffect(() => {
    document.body.setAttribute(
      "data-import-hydrated",
      window.location.pathname,
    );
    return () => document.body.removeAttribute("data-import-hydrated");
  }, []);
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
                data-site-import-responsive="247"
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
                data-site-import-responsive="333"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a2a09e-7f59-7078-91a2-68888f472d88"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a2a09e-7f59-7078-91a2-68888f472d88"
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
              aria-expanded={mobileMenuOpen}
              aria-controls="suiteMenu"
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
        <section className="suite-legal-hero">
          <div className="suite-container m-auto max-w-[920px]">
            <p>Marco legal</p>
            <h1 className="tracking-[-0.055em] max-w-[700px]">
              Términos de Servicio
            </h1>
            <p className="text-(--suite-muted) leading-[1.7] max-w-[670px]">
              Condiciones aplicables al uso y contratación de los servicios de
              IMPULSA Suite.
            </p>
          </div>
        </section>
        <ImportedSection1AceptaciNDe />
      </main>
      <ImportedFooter />
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon62030409111"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon781897885788"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSection1AceptaciNDe() {
  return (
    <section className="suite-legal-content">
      <div className="suite-container m-auto">
        <div className="suite-legal-layout items-start gap-[clamp(36px,6vw,88px)] grid-cols-[250px_minmax(0px,820px)]">
          <aside
            className="suite-legal-toc py-[18px] px-0 sticky top-[102px]"
            aria-label="Contenido de términos"
          >
            <p className="text-(--suite-teal) tracking-[0.12em] uppercase [font:700_0.67rem_Poppins,Arial,sans-serif]">
              Contenido
            </p>
            <nav className="grid gap-[2px]">
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#aceptacion"
              >
                1. Aceptación de los Términos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#modificaciones"
              >
                2. Modificaciones de los Términos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#uso"
              >
                3. Uso del Servicio
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#cuentas"
              >
                4. Gestión de Cuentas y Autenticación
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#pagos"
              >
                5. Políticas de Pago y Facturación
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#sla"
              >
                6. Acuerdo de Nivel de Servicio (SLA)
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#integraciones"
              >
                7. Integraciones con Terceros
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#seguridad"
              >
                8. Seguridad de la Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#datos-privacidad"
              >
                9. Protección de Datos y Privacidad
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#transferencia-datos"
              >
                10. Transferencia Internacional de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#propiedad-intelectual"
              >
                11. Propiedad Intelectual
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#actualizaciones"
              >
                12. Actualizaciones y Mantenimiento
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#recuperacion-datos"
              >
                13. Política de Recuperación de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#analisis"
              >
                14. Análisis de Rendimiento y Uso de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#ia"
              >
                15. Uso de Inteligencia Artificial
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#cumplimiento-legal"
              >
                16. Cumplimiento Legal
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#suspension"
              >
                17. Suspensión y Terminación del Servicio
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#disputas"
              >
                18. Resolución de Disputas
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#soporte"
              >
                19. Soporte Técnico y Atención al Cliente
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#formacion"
              >
                20. Formación y Capacitación
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#auditoria"
              >
                21. Derechos de Auditoría
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#licencia"
              >
                22. Términos de Licencia
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#marcas"
              >
                23. Uso de Marcas y Logotipos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#calidad"
              >
                24. Mantenimiento de la Calidad del Servicio
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#contenido-usuario"
              >
                25. Responsabilidad por Contenido Generado por el Usuario
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#responsabilidad"
              >
                26. Limitación de Responsabilidad
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#normativas"
              >
                27. Cumplimiento de Normativas Específicas
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#continuidad"
              >
                28. Continuidad del Negocio y Recuperación ante Desastres
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#contacto"
              >
                29. Contacto
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#crm"
              >
                30. Otras Consideraciones sobre el Uso del CRM
              </a>
            </nav>
          </aside>
          <details className="suite-legal-mobile-toc [@media(max-width:900px)]:bg-none [@media(max-width:900px)]:[background-position:0%_0%] [@media(max-width:900px)]:[background-size:auto_auto] [@media(max-width:900px)]:[background-repeat:repeat] [@media(max-width:900px)]:[background-origin:padding-box] [@media(max-width:900px)]:[background-clip:border-box] [@media(max-width:900px)]:[background-attachment:scroll] [@media(max-width:900px)]:bg-white [@media(max-width:900px)]:border [@media(max-width:900px)]:border-solid [@media(max-width:900px)]:border-[#d5e8e7] [@media(max-width:900px)]:rounded-[10px] [@media(max-width:900px)]:mt-[25px]">
            <summary className="[@media(max-width:900px)]:text-(--suite-ink) [@media(max-width:900px)]:cursor-pointer [@media(max-width:900px)]:py-[15px] [@media(max-width:900px)]:px-[17px] [@media(max-width:900px)]:[font:600_0.83rem_Poppins,Arial,sans-serif]">
              Ver contenido
            </summary>
            <nav className="grid gap-[2px] [@media(max-width:900px)]:pt-0 [@media(max-width:900px)]:pr-[10px] [@media(max-width:900px)]:pb-[13px] [@media(max-width:900px)]:pl-[10px]">
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#aceptacion"
              >
                1. Aceptación de los Términos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#modificaciones"
              >
                2. Modificaciones de los Términos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#uso"
              >
                3. Uso del Servicio
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#cuentas"
              >
                4. Gestión de Cuentas y Autenticación
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#pagos"
              >
                5. Políticas de Pago y Facturación
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#sla"
              >
                6. Acuerdo de Nivel de Servicio (SLA)
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#integraciones"
              >
                7. Integraciones con Terceros
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#seguridad"
              >
                8. Seguridad de la Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#datos-privacidad"
              >
                9. Protección de Datos y Privacidad
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#transferencia-datos"
              >
                10. Transferencia Internacional de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#propiedad-intelectual"
              >
                11. Propiedad Intelectual
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#actualizaciones"
              >
                12. Actualizaciones y Mantenimiento
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#recuperacion-datos"
              >
                13. Política de Recuperación de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#analisis"
              >
                14. Análisis de Rendimiento y Uso de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#ia"
              >
                15. Uso de Inteligencia Artificial
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#cumplimiento-legal"
              >
                16. Cumplimiento Legal
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#suspension"
              >
                17. Suspensión y Terminación del Servicio
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#disputas"
              >
                18. Resolución de Disputas
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#soporte"
              >
                19. Soporte Técnico y Atención al Cliente
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#formacion"
              >
                20. Formación y Capacitación
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#auditoria"
              >
                21. Derechos de Auditoría
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#licencia"
              >
                22. Términos de Licencia
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#marcas"
              >
                23. Uso de Marcas y Logotipos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#calidad"
              >
                24. Mantenimiento de la Calidad del Servicio
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#contenido-usuario"
              >
                25. Responsabilidad por Contenido Generado por el Usuario
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#responsabilidad"
              >
                26. Limitación de Responsabilidad
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#normativas"
              >
                27. Cumplimiento de Normativas Específicas
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#continuidad"
              >
                28. Continuidad del Negocio y Recuperación ante Desastres
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#contacto"
              >
                29. Contacto
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#crm"
              >
                30. Otras Consideraciones sobre el Uso del CRM
              </a>
            </nav>
          </details>
          <article className="suite-legal-article min-w-0">
            <section className="tos">
              <div className="container-lg">
                <div className={"\x74ext-start"}>
                  <div
                    className={
                      "\x74ext-center [border-bottom:1px_solid_rgb(217,233,232)]"
                    }
                  >
                    <p className="suite-legal-document-title tracking-[0.12em] uppercase">
                      TÉRMINOS DE SERVICIO
                    </p>
                    <p>
                      Esta Política de Servicios está diseñada para proporcionar
                      una descripción clara de su servicio y los derechos que
                      tiene con respecto a la misma. Apreciamos su confianza en
                      nosotros y estamos comprometidos en siempre mejorar
                      nuestro servicio para usted.
                    </p>
                    <br className="hidden" />
                    <hr className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-card h-px m-0 [border:0px]" />
                    <br className="hidden" />
                    <br className="hidden" />
                  </div>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="aceptacion"
                  >
                    1. Aceptación de los Términos
                  </h2>
                  <p>
                    Al acceder y utilizar IMPULSA Suite ("El Servicio"), usted
                    acepta y se compromete a cumplir con estos Términos y
                    Condiciones de Servicio ("Términos de Servicio"). Estos
                    Términos constituyen un acuerdo legal entre usted e Impulsa
                    Empresas LLC, una empresa constituida bajo las leyes de los
                    Estados Unidos, con TAX ID 37-2074962, ubicada en 651 N
                    Broad St, Suite 201, Middletown, USA.{" "}
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="modificaciones"
                  >
                    2. Modificaciones de los Términos
                  </h2>
                  <p>
                    IMPULSA Suite se reserva el derecho de modificar estos
                    Términos de Servicio en cualquier momento. Las
                    modificaciones entrarán en vigor inmediatamente después de
                    su publicación en el sitio web, con aviso por medio de los
                    sistemas o email. El uso continuado del Servicio después de
                    la publicación de cualquier modificación constituirá su
                    aceptación de dichos cambios.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="uso"
                  >
                    3. Uso del Servicio
                  </h2>
                  <p>
                    El Servicio está diseñado exclusivamente para empresas y
                    usuarios que buscan soluciones SaaS para la gestión de
                    relaciones con clientes (CRM) o Comunicaciones Internas
                    (CCII). Cada cuenta de usuario es personal e intransferible,
                    y su acceso se limita a los empleados, agentes, y
                    contratistas autorizados de la empresa registrada. El uso
                    indebido del Servicio, incluyendo pero no limitado a, la
                    reventa, sublicencia, o redistribución del mismo, está
                    estrictamente prohibido.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="cuentas"
                  >
                    4. Gestión de Cuentas y Autenticación
                  </h2>
                  <p>
                    El acceso al Servicio se realiza mediante credenciales de
                    usuario individuales. IMPULSA Suite implementa medidas de
                    seguridad avanzadas, incluyendo autenticación multifactor
                    (MFA), para proteger las cuentas de usuario. Es
                    responsabilidad del usuario mantener la confidencialidad de
                    sus credenciales y notificar inmediatamente cualquier uso no
                    autorizado de su cuenta.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="pagos"
                  >
                    5. Políticas de Pago y Facturación
                  </h2>
                  <p>
                    Los planes de suscripción se facturan por adelantado de
                    acuerdo al ciclo de facturación seleccionado (mensual,
                    trimestral, semestral, anual). Todas las tarifas son finales
                    y no reembolsables, a menos que la ley indique lo contrario.
                    Los pagos se realizarán a través de tarjetas de crédito o
                    débito válidas, y es responsabilidad del usuario mantener
                    actualizada la información de facturación. IMPULSA Suite se
                    reserva el derecho de suspender el acceso al Servicio en
                    caso de no pagos del servicio.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="sla"
                  >
                    6. Acuerdo de Nivel de Servicio (SLA)
                  </h2>
                  <p>
                    IMPULSA Suite garantiza un tiempo de actividad del 99.5%
                    anual, excluyendo mantenimientos programados y eventos de
                    fuerza mayor. En caso de incumplimiento de este nivel de
                    servicio, los usuarios pueden ser elegibles para recibir
                    créditos de servicio. Estos créditos se calcularán
                    proporcionalmente al tiempo de inactividad experimentado, y
                    deben ser reclamados dentro de los 30 días posteriores al
                    incidente. No se otorgarán créditos si el incumplimiento del
                    SLA es causado por la falta de acción del usuario o un uso
                    no autorizado del Servicio.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="integraciones"
                  >
                    7. Integraciones con Terceros
                  </h2>
                  <p>
                    El Servicio permite la integración con aplicaciones y
                    servicios de terceros, como plataformas de marketing,
                    herramientas de análisis, y sistemas de pago. El usuario
                    reconoce que el uso de estas integraciones está sujeto a los
                    términos y condiciones de los proveedores de dichos
                    servicios. IMPULSA Suite no asume responsabilidad por el
                    funcionamiento, disponibilidad, seguridad o cualquier
                    aspecto relacionado con los servicios de terceros. Cualquier
                    problema que surja con un servicio de terceros debe ser
                    resuelto entre el usuario y el proveedor del servicio
                    correspondiente.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="seguridad"
                  >
                    8. Seguridad de la Información
                  </h2>
                  <p>
                    IMPULSA Suite adopta un enfoque de seguridad integral que
                    incluye cifrado de datos en tránsito y en reposo, firewalls,
                    y sistemas de detección de intrusos para proteger los datos
                    de los usuarios. Además, realizamos auditorías de seguridad
                    periódicas y pruebas de penetración para identificar y
                    mitigar posibles vulnerabilidades.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="datos-privacidad"
                  >
                    9. Protección de Datos y Privacidad
                  </h2>
                  <p>
                    IMPULSA Suite se compromete a proteger la privacidad y
                    seguridad de los datos personales de los usuarios, en
                    cumplimiento con las normativas aplicables, como el
                    Reglamento General de Protección de Datos (GDPR) y la Ley de
                    Privacidad del Consumidor de California (CCPA). Los datos
                    personales recolectados serán utilizados únicamente para
                    proporcionar y mejorar el Servicio. IMPULSA Suite no venderá
                    ni compartirá datos personales con terceros, salvo que sea
                    necesario para la prestación del Servicio o para cumplir con
                    una obligación legal.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="transferencia-datos"
                  >
                    10. Transferencia Internacional de Datos
                  </h2>
                  <p>
                    IMPULSA Suite puede transferir y procesar datos personales
                    en servidores ubicados fuera de su país de residencia,
                    incluyendo Estados Unidos y otras jurisdicciones donde las
                    leyes de protección de datos pueden ser diferentes a las de
                    su país. Al utilizar el Servicio, usted consiente la
                    transferencia de sus datos a estos países y reconoce que los
                    datos estarán sujetos a las leyes aplicables en dichas
                    jurisdicciones.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="propiedad-intelectual"
                  >
                    11. Propiedad Intelectual
                  </h2>
                  <p>
                    Todos los derechos de propiedad intelectual relacionados con
                    el Servicio, incluyendo software, interfaces, algoritmos, y
                    cualquier otra creación original, son propiedad exclusiva de
                    IMPULSA Suite o sus licenciantes. Los usuarios no adquieren
                    ningún derecho de propiedad sobre el Servicio, más allá de
                    la licencia limitada, no exclusiva, no transferible y
                    revocable para usar el Servicio conforme a estos Términos.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="actualizaciones"
                  >
                    12. Actualizaciones y Mantenimiento
                  </h2>
                  <p>
                    IMPULSA Suite se reserva el derecho de realizar
                    actualizaciones, mejoras y correcciones de errores en el
                    Servicio. Estas actualizaciones pueden incluir nuevas
                    funcionalidades, mejoras en la seguridad, y optimización del
                    rendimiento. Las actualizaciones pueden ser implementadas
                    automáticamente sin necesidad de intervención del usuario.
                    IMPULSA Suite hará todo lo posible para notificar a los
                    usuarios sobre cualquier mantenimiento planificado que pueda
                    causar interrupciones en el Servicio, garantizando un tiempo
                    de inactividad mínimo.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="recuperacion-datos"
                  >
                    13. Política de Recuperación de Datos
                  </h2>
                  <p>
                    IMPULSA Suite realiza copias de seguridad automáticas de los
                    datos de los usuarios en intervalos regulares para asegurar
                    la recuperación en caso de fallas técnicas. Los usuarios
                    también son responsables de realizar sus propias copias de
                    seguridad. En caso de pérdida de datos, IMPULSA Suite
                    trabajará para restaurar los datos desde las copias de
                    seguridad, pero no garantiza la recuperación completa ni
                    asume responsabilidad por datos que no se hayan respaldado.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="analisis"
                  >
                    14. Análisis de Rendimiento y Uso de Datos
                  </h2>
                  <p>
                    IMPULSA Suite puede utilizar datos agregados y anónimos para
                    realizar análisis de rendimiento, mejorar el Servicio, y
                    desarrollar nuevos productos y funcionalidades. Estos
                    análisis nos permiten entender cómo los usuarios interactúan
                    con el Servicio, identificar tendencias, y optimizar la
                    experiencia del usuario. Los datos utilizados para estos
                    fines no incluirán información personal identificable.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="ia"
                  >
                    15. Uso de Inteligencia Artificial
                  </h2>
                  <p>
                    El Servicio puede incluir herramientas y funcionalidades
                    basadas en inteligencia artificial (IA), como asistentes
                    virtuales, análisis predictivo, y automatización de
                    procesos. Estas herramientas están diseñadas para mejorar la
                    eficiencia y proporcionar insights valiosos, pero no
                    sustituyen la toma de decisiones humanas. El usuario es
                    responsable de revisar y validar cualquier resultado
                    generado por herramientas de IA antes de tomar decisiones
                    basadas en ellos.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="cumplimiento-legal"
                  >
                    16. Cumplimiento Legal
                  </h2>
                  <p>
                    El usuario se compromete a cumplir con todas las leyes y
                    regulaciones aplicables en su jurisdicción, incluyendo las
                    leyes de exportación, control de datos, y protección de
                    propiedad intelectual. IMPULSA Suite cooperará con las
                    autoridades legales en caso de que se investigue el uso
                    indebido del Servicio. En caso de sospecha de actividades
                    ilegales, IMPULSA Suite se reserva el derecho de suspender o
                    cancelar la cuenta del usuario y notificar a las autoridades
                    correspondientes.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="suspension"
                  >
                    17. Suspensión y Terminación del Servicio
                  </h2>
                  <p>
                    IMPULSA Suite se reserva el derecho de suspender o cancelar
                    el acceso al Servicio si el usuario incumple estos Términos,
                    utiliza el Servicio de manera que ponga en riesgo la
                    seguridad o estabilidad del mismo, o si es requerido para
                    cumplir con una orden judicial o solicitud gubernamental. En
                    caso de terminación, el usuario seguirá siendo responsable
                    de los cargos incurridos hasta la fecha de finalización.
                    IMPULSA Suite no será responsable por cualquier pérdida de
                    datos o interrupción del negocio como resultado de la
                    terminación del acceso al Servicio.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="disputas"
                  >
                    18. Resolución de Disputas
                  </h2>
                  <p>
                    Cualquier disputa relacionada con estos Términos será
                    resuelta mediante arbitraje vinculante, conforme a las
                    reglas de la American Arbitration Association. Todas las
                    disputas serán resueltas en inglés y se regirán por las
                    leyes del estado de Delaware, USA. El arbitraje se llevará a
                    cabo de manera confidencial y la decisión será final y
                    vinculante para ambas partes. Cualquier acción legal
                    relacionada con la ejecución del laudo arbitral deberá
                    presentarse en los tribunales competentes del estado de
                    Delaware.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="soporte"
                  >
                    19. Soporte Técnico y Atención al Cliente
                  </h2>
                  <p>
                    IMPULSA Suite ofrece soporte técnico a través de correo
                    electrónico, chat en vivo, y nuestra plataforma de ayuda en
                    línea, disponible de lunes a viernes, de 9:30 a 18:30 GMT-4.
                    Además, proporcionamos una amplia gama de recursos
                    educativos, incluyendo tutoriales, webinars, y documentación
                    técnica, accesibles en nuestra academia en línea y canal de
                    YouTube. El tiempo de respuesta para solicitudes de soporte
                    dependerá de la naturaleza del problema y del plan de
                    suscripción del usuario.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="formacion"
                  >
                    20. Formación y Capacitación
                  </h2>
                  <p>
                    IMPULSA Suite ofrece programas de formación y capacitación
                    para ayudar a los usuarios a maximizar el uso del Servicio.
                    Estos programas incluyen talleres en línea, formación en
                    vivo, y sesiones personalizadas para equipos. La
                    participación en estos programas puede estar sujeta a
                    tarifas adicionales, según se especifique en el plan de
                    suscripción.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="auditoria"
                  >
                    21. Derechos de Auditoría
                  </h2>
                  <p>
                    IMPULSA Suite se reserva el derecho de realizar auditorías
                    para garantizar el cumplimiento de estos Términos. Las
                    auditorías se llevarán a cabo de manera razonable y en horas
                    laborales. El usuario se compromete a cooperar durante las
                    auditorías, proporcionando acceso a la información y
                    documentación solicitada. Si se detectan incumplimientos,
                    IMPULSA Suite puede tomar las medidas correctivas
                    necesarias, incluyendo la suspensión del acceso al Servicio.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="licencia"
                  >
                    22. Términos de Licencia
                  </h2>
                  <p>
                    El usuario tiene derecho a usar el Servicio conforme a los
                    términos de la licencia otorgada por IMPULSA Suite. Esta
                    licencia es limitada, no exclusiva, no transferible, y
                    revocable. El usuario no tiene derecho a modificar,
                    descompilar, o realizar ingeniería inversa del software, ni
                    a eliminar o alterar ningún aviso de propiedad o marca
                    registrada. Cualquier violación de estos términos resultará
                    en la revocación inmediata de la licencia y en la posible
                    acción legal.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="marcas"
                  >
                    23. Uso de Marcas y Logotipos
                  </h2>
                  <p>
                    El usuario concede a IMPULSA Suite el derecho a utilizar el
                    nombre y logotipo de su empresa en materiales de marketing y
                    referencias comerciales, salvo que el usuario solicite lo
                    contrario por escrito. Este derecho incluye la utilización
                    en estudios de caso, testimonios, y presentaciones
                    comerciales. Si el usuario desea revocar este permiso, debe
                    notificar a IMPULSA Suite por escrito, otorgando un plazo de
                    30 días para que se haga efectivo.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="calidad"
                  >
                    24. Mantenimiento de la Calidad del Servicio
                  </h2>
                  <p>
                    IMPULSA Suite se compromete a mantener un alto nivel de
                    calidad en el Servicio. Esto incluye la implementación de
                    procesos de mejora continua, el monitoreo proactivo de la
                    infraestructura, y la evaluación regular de la satisfacción
                    del cliente. Cualquier problema o sugerencia relacionada con
                    la calidad del Servicio debe ser reportado a nuestro equipo
                    de soporte, y será tratado con la mayor prioridad.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="contenido-usuario"
                  >
                    25. Responsabilidad por Contenido Generado por el Usuario
                  </h2>
                  <p>
                    El usuario es responsable de todo el contenido que suba o
                    genere utilizando el Servicio. Esto incluye, pero no se
                    limita a, datos de clientes, documentos, y mensajes. El
                    usuario garantiza que tiene los derechos necesarios para
                    utilizar y compartir dicho contenido, y que este no infringe
                    los derechos de terceros. IMPULSA Suite no revisa ni
                    monitorea activamente el contenido generado por el usuario,
                    pero se reserva el derecho de eliminar cualquier contenido
                    que considere inapropiado o ilegal.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="responsabilidad"
                  >
                    26. Limitación de Responsabilidad
                  </h2>
                  <p>
                    IMPULSA Suite no será responsable por daños directos,
                    indirectos, incidentales, especiales, o consecuentes que
                    resulten del uso o la imposibilidad de uso del Servicio.
                    Esto incluye, pero no se limita a, pérdidas de beneficios,
                    interrupciones del negocio, y pérdida de datos. La
                    responsabilidad total de IMPULSA Suite, en ningún caso,
                    excederá el monto total pagado por el usuario durante los
                    seis meses anteriores al evento que dio lugar a la
                    reclamación.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="normativas"
                  >
                    27. Cumplimiento de Normativas Específicas
                  </h2>
                  <p>
                    IMPULSA Suite se compromete a cumplir con todas las
                    normativas aplicables a la industria SaaS, incluyendo
                    normativas de protección de datos, ciberseguridad, y
                    accesibilidad. Esto incluye el cumplimiento de marcos
                    regulatorios específicos como HIPAA, PCI-DSS, y SOX, cuando
                    corresponda. El usuario también es responsable de garantizar
                    que su uso del Servicio cumpla con todas las normativas
                    aplicables en su jurisdicción.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="continuidad"
                  >
                    28. Continuidad del Negocio y Recuperación ante Desastres
                  </h2>
                  <p>
                    IMPULSA Suite ha implementado un plan de continuidad del
                    negocio y recuperación ante desastres (BCDR) para garantizar
                    la disponibilidad y recuperación del Servicio en caso de
                    eventos inesperados. Este plan incluye medidas como
                    replicación de datos en centros de datos geográficamente
                    dispersos, planes de recuperación ante desastres probados
                    regularmente, y acuerdos con proveedores de servicios
                    críticos para asegurar la mínima interrupción posible.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="contacto"
                  >
                    29. Contacto
                  </h2>
                  <p>
                    Para cualquier consulta o comentario sobre estos Términos de
                    Servicio, o para reportar cualquier violación de los mismos,
                    por favor contáctenos a través de la página de contacto o el
                    medio de contacto que posea su plan. Su consulta será
                    atendida dentro de los plazos establecidos en nuestra
                    política de atención al cliente.
                  </p>
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="crm"
                  >
                    30. Otras Consideraciones sobre el Uso del CRM
                  </h2>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    Contraseñas:
                  </h3>
                  <p>
                    EL CLIENTE será el único responsable de seleccionar una
                    contraseña con un nivel de seguridad adecuado. Se recomienda
                    a los usuarios no elegir contraseñas obvias que puedan ser
                    fácilmente descifradas por terceros. Los usuarios deben
                    custodiar y mantener en secreto su contraseña, y no
                    facilitarla a ningún tercero. En caso de sospecha de que su
                    contraseña ha sido comprometida, el usuario debe modificarla
                    de inmediato. LA EMPRESA encripta todas las contraseñas en
                    el sistema para garantizar una mayor seguridad de los datos
                    en cada cuenta.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    Limitaciones Tecnológicas:
                  </h3>
                  <p>
                    Se informa al CLIENTE que, como consecuencia de trabajos de
                    mantenimiento, pueden producirse interrupciones temporales
                    en el servicio. Estos trabajos suelen realizarse fuera del
                    horario laboral para minimizar el impacto. Además, el uso de
                    la plataforma puede estar sujeto a limitaciones externas no
                    controladas por LA EMPRESA, tales como: condiciones
                    ambientales, saturación de redes, conectividad, software de
                    terceros, electricidad, versiones de navegadores, plugins
                    instalados en los navegadores del cliente, calidad de la
                    conexión a internet, y rendimiento de dispositivos móviles.
                  </p>
                  <p>
                    EL CLIENTE debe tener conexión a internet y un navegador
                    compatible para utilizar la plataforma. Se recomienda una
                    conexión 4G o WIFI con una velocidad mínima de 1mbps para
                    cualquier dispositivo, así como el uso de navegadores web
                    actualizados, preferiblemente Google Chrome, Firefox u
                    Opera.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    Exoneración de Responsabilidad:
                  </h3>
                  <p>
                    LA EMPRESA se exonera de toda responsabilidad relacionada
                    con:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      El funcionamiento del software debido a causas de fuerza
                      mayor o cualquier otra causa ajena a la voluntad de LA
                      EMPRESA que impida su plena operatividad o funcionalidad
                      mínima.
                    </li>
                    <li className="my-[7px] mx-0">
                      Errores o deficiencias de seguridad resultantes del uso,
                      por parte del CLIENTE, de un navegador desactualizado o
                      inseguro, o por la activación de dispositivos de
                      conservación de contraseñas o códigos de identificación en
                      el navegador.
                    </li>
                    <li className="my-[7px] mx-0">
                      Daños y perjuicios directos o indirectos causados por la
                      información transmitida o comunicada a través del software
                      o en sus comunicaciones digitales, incluyendo errores
                      técnicos o humanos en los datos publicados.
                    </li>
                    <li className="my-[7px] mx-0">
                      Daños, pérdidas o gastos directos o indirectos que surjan
                      en relación con el uso del Servicio o la imposibilidad de
                      usarlo, incluyendo fallos en el rendimiento, errores,
                      omisiones, interrupciones, defectos, demoras en la
                      operación o transmisión, virus informáticos o fallos de
                      sistema o línea.
                    </li>
                  </ul>
                </div>
              </div>
            </section>
            <section
              className="suite-legal-related"
              aria-label="Documento relacionado"
            >
              <p>
                También puedes revisar nuestra{" "}
                <a className="font-bold underline-offset-3" href="/privacidad">
                  Política de Privacidad
                </a>
                .
              </p>
            </section>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] text-[#d1e5e5] pt-[65px] pr-0 pb-[25px] pl-0">
      <div className="suite-container m-auto">
        <div className="footer-grid grid">
          <div className="[@media(max-width:560px)]:col-start-1 [@media(max-width:560px)]:col-end-[-1] [@media(max-width:860px)]:col-start-1 [@media(max-width:860px)]:col-end-[-1]">
            <img
              className="w-[180px]"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="text-[#a8c7c6] text-[0.88rem] leading-[1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex gap-[9px]">
              <img
                className="max-h-[30px] max-w-[52px] object-contain opacity-80"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="text-white pl-[9px] [border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins]">
                Meta
                <br />
                <small className="text-[#a8c7c6] font-normal">
                  Business Partner
                </small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">
              Productos
            </h3>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/crm">
              IMPULSA CRM
            </a>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/sac">
              IMPULSA SAC
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/complementos"
            >
              Complementos
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/metodologia"
            >
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">Empresa</h3>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/nosotros">
              Nosotros
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/trabaja-con-nosotros"
            >
              Trabaja con nosotros
            </a>
            <span className="text-[#b7d1d0] block text-[0.85rem] my-[9px] mx-0">
              <a
                className="inline text-[0.85rem] m-0"
                href="#"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="inline text-[0.85rem] m-0"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">
              Recursos
            </h3>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a2a09e-7f59-7078-91a2-68888f472d88"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/lp/partner"
            >
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom text-[#97b9b8] text-[0.75rem] gap-[20px] justify-between mt-[45px] pt-[29px] [border-top:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:560px)]:leading-[1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials items-center gap-[12px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex-row! [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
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
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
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
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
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
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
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
