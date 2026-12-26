import { usePortalForm } from "@/hooks/use-portal-form";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/contacto.css?raw";

export const Route = createFileRoute("/contacto")({
  validateSearch: (search: Record<string, unknown>): { quote?: string } =>
    typeof search["quote"] === "string" ? { quote: search["quote"] } : {},
  head: () => ({
    meta: [
      { title: "Contacto | Solicita una demostración de IMPULSA Suite" },
      {
        name: "description",
        content: "Contacto | Solicita una demostración de IMPULSA Suite",
      },
      {
        property: "og:title",
        content: "Contacto | Solicita una demostración de IMPULSA Suite",
      },
      {
        property: "og:description",
        content: "Contacto | Solicita una demostración de IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-contact-page" },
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
                data-site-import-responsive="244"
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
                data-site-import-responsive="330"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e39-8470-76c0-86d2-b73de4d5a66e"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e39-8470-76c0-86d2-b73de4d5a66e"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a
              className="suite-nav__cta suite-nav__cta--mobile button button--small"
              href="#"
            >
              Solicitar demostración
            </a>
          </nav>
          <div className="suite-nav__actions">
            <a
              className="suite-nav__cta suite-nav__cta--desktop button button--small"
              href="#"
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
        <ImportedSectionCuNtanosQuNecesita />
        <section className="contact-next bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [border-top:1px_solid_rgb(224,236,235)]">
          <div className="suite-container items-center grid m-auto">
            <div>
              <span className="eyebrow items-center text-[#456067] gap-[8px] tracking-widest uppercase [font:500_0.8rem/1.42_Poppins]">
                Qué ocurrirá después
              </span>
              <h2 className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.55rem,2.5vw,2.2rem)] tracking-[-0.04em] leading-[1.22]">
                Una conversación útil desde el primer contacto.
              </h2>
            </div>
            <ol className="grid list-none m-0 p-0">
              <li className="[border-left:1px_solid_rgb(217,232,231)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex [@media(max-width:560px)]:gap-[12px]">
                <b className="[@media(max-width:560px)]:min-w-[25px]">01</b>
                <span className="text-[#456067] [font:500_0.8rem/1.42_Poppins]">
                  Revisamos tu solicitud
                </span>
              </li>
              <li className="[border-left:1px_solid_rgb(217,232,231)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex [@media(max-width:560px)]:gap-[12px]">
                <b className="[@media(max-width:560px)]:min-w-[25px]">02</b>
                <span className="text-[#456067] [font:500_0.8rem/1.42_Poppins]">
                  Un especialista te contacta
                </span>
              </li>
              <li className="[border-left:1px_solid_rgb(217,232,231)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex [@media(max-width:560px)]:gap-[12px]">
                <b className="[@media(max-width:560px)]:min-w-[25px]">03</b>
                <span className="text-[#456067] [font:500_0.8rem/1.42_Poppins]">
                  Preparamos una demostración enfocada en tu proceso
                </span>
              </li>
            </ol>
          </div>
        </section>
      </main>
      <ImportedFooter />
      <div>
        <div
          style={
            {
              width: "256px",
              height: "60px",
              display: "block",
              transition: "right 0.3s",
              position: "fixed",
              bottom: "14px",
              right: "-186px",
              boxShadow: "gray 0px 0px 5px",
              borderRadius: "2px",
              overflow: "hidden",
            } as CSSProperties
          }
        >
          <div />
          <div />
          <textarea
            style={{
              width: "250px",
              height: "40px",
              border: "1px solid rgb(193, 193, 193)",
              margin: "10px 25px",
              padding: "0px",
              resize: "none",
              display: "none",
            }}
            id="g-recaptcha-response-100000"
            name="g-recaptcha-response"
          />
        </div>
      </div>
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon399787159753"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon343523911834"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionCuNtanosQuNecesita() {
  const portalForm = usePortalForm("/contacto");
  const { quote } = Route.useSearch();
  return (
    <section className="contact-hero [background:radial-gradient(circle_at_9%_12%,rgba(54,129,188,0.12),transparent_28%),radial-gradient(circle_at_83%_18%,rgba(7,168,166,0.13),transparent_26%),linear-gradient(rgb(242,251,251),rgb(255,255,255)_78%)]">
      <div className="suite-container contact-layout items-start grid m-auto">
        <div className="contact-context [@media(max-width:900px)]:max-w-[700px]">
          <span className="eyebrow items-center text-(--suite-teal) gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Conversemos
          </span>
          <h1 className="font-[family-name:Poppins,Arial,sans-serif] tracking-[-0.04em] leading-[1.1]">
            Cuéntanos qué necesita tu empresa.
          </h1>
          <p className="text-(--suite-muted) text-[1.08rem] leading-[1.68] max-w-[500px]">
            Un especialista de IMPULSA revisará tu operación, las soluciones que
            necesitas y las integraciones relevantes para tu negocio.
          </p>
          <ul className="contact-benefits grid gap-[13px] list-none my-[30px] mx-0 p-0">
            <li className="items-center text-[#35545a] flex text-[0.94rem] gap-[10px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[6px] text-(--suite-teal) flex-none p-[3px]">
                <use {...({ href: "#s-check" } as any)} />
              </svg>
              Evaluación personalizada de tu proceso actual.
            </li>
            <li className="items-center text-[#35545a] flex text-[0.94rem] gap-[10px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[6px] text-(--suite-teal) flex-none p-[3px]">
                <use {...({ href: "#s-check" } as any)} />
              </svg>
              Recomendación de productos según tu operación.
            </li>
            <li className="items-center text-[#35545a] flex text-[0.94rem] gap-[10px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[6px] text-(--suite-teal) flex-none p-[3px]">
                <use {...({ href: "#s-check" } as any)} />
              </svg>
              Revisión de integraciones y requerimientos.
            </li>
            <li className="items-center text-[#35545a] flex text-[0.94rem] gap-[10px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[6px] text-(--suite-teal) flex-none p-[3px]">
                <use {...({ href: "#s-check" } as any)} />
              </svg>
              Demostración enfocada en tu empresa.
            </li>
          </ul>
          <div className="contact-proof flex gap-0 mt-[32px] mr-0 mb-[29px] ml-0 [@media(max-width:560px)]:gap-0">
            <div className="[border:0px]">
              <strong className="text-(--suite-ink) block">+500</strong>
              <span className="text-(--suite-muted) block leading-[1.3] mt-[2px] max-w-[105px]">
                empresas
              </span>
            </div>
            <div className="[border-left:1px_solid_rgb(216,232,231)]">
              <strong className="text-(--suite-ink) block">12 países</strong>
              <span className="text-(--suite-muted) block leading-[1.3] mt-[2px] max-w-[105px]">
                en Latinoamérica
              </span>
            </div>
            <div className="[border-left:1px_solid_rgb(216,232,231)]">
              <strong className="text-(--suite-ink) block">Una suite</strong>
              <span className="text-(--suite-muted) block leading-[1.3] mt-[2px] max-w-[105px]">
                ventas, atención y operación
              </span>
            </div>
            <div className="[border-left:1px_solid_rgb(216,232,231)]">
              <strong className="text-(--suite-ink) block">8 años</strong>
              <span className="text-(--suite-muted) block leading-[1.3] mt-[2px] max-w-[105px]">
                experiencia
              </span>
            </div>
          </div>
          <div className="contact-allies items-center flex pt-[21px] [border-top:1px_solid_rgb(217,233,232)] [@media(max-width:560px)]:flex-wrap">
            <span className="text-(--suite-muted) block tracking-widest mr-[3px] uppercase [font:600_0.63rem_Poppins] [@media(max-width:560px)]:mb-px [@media(max-width:560px)]:w-full">
              Aliados estratégicos
            </span>
            <img
              className="object-contain"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="object-contain"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <img
                className="object-contain"
                style={
                  {
                    width: "28px",
                    height: "28px",
                    maxWidth: "none",
                    maxHeight: "none",
                    filter: "none",
                    opacity: "1",
                  } as CSSProperties
                }
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
              />
              <small
                style={
                  {
                    color: "var(--suite-muted)",
                    font: "500 0.53rem / 1.2 Roboto",
                  } as CSSProperties
                }
              >
                Meta
                <br />
                Business Partner
              </small>
            </div>
          </div>
        </div>
        <div className="contact-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(3,76,82,0.12)_0px_20px_50px]">
          <div className="contact-card__heading mb-[24px] pb-[23px] [border-bottom:1px_solid_rgb(229,239,238)]">
            <h2 className="text-(--suite-ink) font-[family-name:Poppins,Arial,sans-serif] text-[1.55rem] tracking-[-0.04em]">
              Solicita una conversación
            </h2>
            <p className="text-(--suite-muted) text-[0.91rem] leading-[1.55]">
              Completa tus datos y cuéntanos brevemente qué quieres mejorar.
            </p>
          </div>
          <form
            method="post"
            id="form_impulsa"
            onSubmit={portalForm.onSubmit}
            aria-busy={portalForm.isPending}
          >
            <fieldset className="mt-0 mr-0 mb-[23px] ml-0 min-w-0 p-0 [border:0px]">
              <legend className="text-(--suite-ink) mt-0 mr-0 mb-[13px] ml-0 p-0 w-full [font:600_0.83rem_Poppins]">
                Información de contacto
              </legend>
              <div className="contact-form-grid grid gap-[15px]">
                <div className="contact-field">
                  <label
                    className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                    htmlFor="nombre"
                  >
                    Nombre
                  </label>
                  <input
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="nombre"
                    type="text"
                    name="nombre-contacto"
                    required
                    autoComplete="name"
                    {...({ impulsaname: "nombre-contacto" } as any)}
                  />
                </div>
                <div className="contact-field">
                  <label
                    className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                    htmlFor="email"
                  >
                    Correo corporativo
                  </label>
                  <input
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="email"
                    type="email"
                    name="email-contacto"
                    required
                    autoComplete="email"
                    {...({ impulsaname: "email-contacto" } as any)}
                  />
                </div>
                <div className="contact-field">
                  <label
                    className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                    htmlFor="telefono"
                  >
                    Teléfono
                  </label>
                  <div className="iti iti--allow-dropdown iti--separate-dial-code inline-block relative">
                    <div className="iti__flag-container bottom-0 left-0 p-px absolute right-auto top-0">
                      <div
                        className="iti__selected-flag items-center flex h-full pt-0 pr-[6px] pb-0 pl-[8px] relative z-1"
                        role="combobox"
                        aria-owns="iti-0__country-listbox"
                        aria-expanded="false"
                        tabIndex={0}
                        title="United States: +1"
                        aria-activedescendant="iti-0__item-us"
                      >
                        <div className="iti__flag iti__us [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                        <div className="ml-[6px]">+1</div>
                        <div className="h-0 ml-[6px] w-0 [border-left:3px_solid_transparent] [border-right:3px_solid_transparent] [border-top:4px_solid_#555]" />
                      </div>
                      <ul
                        className="iti__country-list bg-white border border-solid border-[#cccccc] [box-shadow:1px_1px_4px_rgba(0,0,0,0.2)] hidden list-none mt-0 mr-0 mb-0 -ml-px max-h-[200px] overflow-y-scroll p-0 absolute text-left z-2 [-webkit-overflow-scrolling:touch]"
                        id="iti-0__country-listbox"
                        role="listbox"
                      >
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cl-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cl [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Chile</span>
                          <span className="text-[#999999] align-middle">
                            +56
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-co-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__co [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Colombia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +57
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pe-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pe [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Peru (Perú)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +51
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mx-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mx [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Mexico (México)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +52
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ar-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ar [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Argentina
                          </span>
                          <span className="text-[#999999] align-middle">
                            +54
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bo-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bo [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Bolivia</span>
                          <span className="text-[#999999] align-middle">
                            +591
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ec-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ec [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Ecuador</span>
                          <span className="text-[#999999] align-middle">
                            +593
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-py-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__py [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Paraguay
                          </span>
                          <span className="text-[#999999] align-middle">
                            +595
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-uy-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__uy [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Uruguay</span>
                          <span className="text-[#999999] align-middle">
                            +598
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ve-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ve [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Venezuela
                          </span>
                          <span className="text-[#999999] align-middle">
                            +58
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pa-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pa [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Panama (Panamá)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +507
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cr-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cr [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Costa Rica
                          </span>
                          <span className="text-[#999999] align-middle">
                            +506
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gt-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gt [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Guatemala
                          </span>
                          <span className="text-[#999999] align-middle">
                            +502
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sv-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sv [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            El Salvador
                          </span>
                          <span className="text-[#999999] align-middle">
                            +503
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-hn-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__hn [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Honduras
                          </span>
                          <span className="text-[#999999] align-middle">
                            +504
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ni-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ni [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Nicaragua
                          </span>
                          <span className="text-[#999999] align-middle">
                            +505
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-do-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__do [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Dominican Republic (República Dominicana)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cu-preferred"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cu [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Cuba</span>
                          <span className="text-[#999999] align-middle">
                            +53
                          </span>
                        </li>
                        <li
                          className="mb-[5px] pb-[5px] [border-bottom:1px_solid_#CCC]"
                          role="separator"
                          aria-disabled="true"
                        />
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-af"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__af [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Afghanistan (‫افغانستان‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +93
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-al"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__al [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Albania (Shqipëri)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +355
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-dz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__dz [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Algeria (‫الجزائر‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +213
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-as"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__as [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            American Samoa
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ad"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ad [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Andorra</span>
                          <span className="text-[#999999] align-middle">
                            +376
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ao"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ao [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Angola</span>
                          <span className="text-[#999999] align-middle">
                            +244
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ai"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ai [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Anguilla
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ag"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ag [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Antigua and Barbuda
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ar"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ar [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Argentina
                          </span>
                          <span className="text-[#999999] align-middle">
                            +54
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-am"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__am [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Armenia (Հայաստան)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +374
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-aw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__aw [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Aruba</span>
                          <span className="text-[#999999] align-middle">
                            +297
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-au"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__au [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Australia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +61
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-at"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__at [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Austria (Österreich)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +43
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-az"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__az [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Azerbaijan (Azərbaycan)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +994
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bs"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bs [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Bahamas</span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bh"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bh [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Bahrain (‫البحرين‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +973
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bd"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bd [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Bangladesh (বাংলাদেশ)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +880
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bb"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bb [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Barbados
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-by"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__by [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Belarus (Беларусь)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +375
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-be"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__be [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[18px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Belgium (België)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +32
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bz [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Belize</span>
                          <span className="text-[#999999] align-middle">
                            +501
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bj"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bj [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Benin (Bénin)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +229
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bm [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Bermuda</span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bt [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Bhutan (འབྲུག)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +975
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bo"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bo [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Bolivia</span>
                          <span className="text-[#999999] align-middle">
                            +591
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ba"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ba [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Bosnia and Herzegovina (Босна и Херцеговина)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +387
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bw [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Botswana
                          </span>
                          <span className="text-[#999999] align-middle">
                            +267
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-br"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__br [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Brazil (Brasil)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +55
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-io"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__io [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            British Indian Ocean Territory
                          </span>
                          <span className="text-[#999999] align-middle">
                            +246
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-vg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__vg [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            British Virgin Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bn [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Brunei</span>
                          <span className="text-[#999999] align-middle">
                            +673
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bg [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Bulgaria (България)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +359
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bf [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Burkina Faso
                          </span>
                          <span className="text-[#999999] align-middle">
                            +226
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bi"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bi [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Burundi (Uburundi)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +257
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kh"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kh [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cambodia (កម្ពុជា)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +855
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cm [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cameroon (Cameroun)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +237
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ca"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ca [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Canada</span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cv"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cv [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cape Verde (Kabu Verdi)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +238
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bq"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bq [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Caribbean Netherlands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +599
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ky"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ky [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cayman Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cf [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Central African Republic (République centrafricaine)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +236
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-td"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__td [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Chad (Tchad)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +235
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cl [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Chile</span>
                          <span className="text-[#999999] align-middle">
                            +56
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cn [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            China (中国)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +86
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cx"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cx [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Christmas Island
                          </span>
                          <span className="text-[#999999] align-middle">
                            +61
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cc [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cocos (Keeling) Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +61
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-co"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__co [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Colombia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +57
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-km"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__km [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Comoros (‫جزر القمر‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +269
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cd"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cd [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Congo (DRC) (Jamhuri ya Kidemokrasia ya Kongo)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +243
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cg [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Congo (Republic) (Congo-Brazzaville)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +242
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ck"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ck [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cook Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +682
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cr [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Costa Rica
                          </span>
                          <span className="text-[#999999] align-middle">
                            +506
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ci"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ci [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Côte d’Ivoire
                          </span>
                          <span className="text-[#999999] align-middle">
                            +225
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-hr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__hr [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Croatia (Hrvatska)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +385
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cu [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Cuba</span>
                          <span className="text-[#999999] align-middle">
                            +53
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cw [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Curaçao</span>
                          <span className="text-[#999999] align-middle">
                            +599
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cy"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cy [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Cyprus (Κύπρος)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +357
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-cz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__cz [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Czech Republic (Česká republika)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +420
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-dk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__dk [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Denmark (Danmark)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +45
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-dj"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__dj [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Djibouti
                          </span>
                          <span className="text-[#999999] align-middle">
                            +253
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-dm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__dm [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Dominica
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-do"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__do [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Dominican Republic (República Dominicana)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ec"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ec [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Ecuador</span>
                          <span className="text-[#999999] align-middle">
                            +593
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-eg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__eg [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Egypt (‫مصر‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +20
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sv"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sv [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            El Salvador
                          </span>
                          <span className="text-[#999999] align-middle">
                            +503
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gq"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gq [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Equatorial Guinea (Guinea Ecuatorial)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +240
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-er"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__er [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Eritrea</span>
                          <span className="text-[#999999] align-middle">
                            +291
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ee"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ee [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Estonia (Eesti)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +372
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-et"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__et [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Ethiopia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +251
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-fk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__fk [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Falkland Islands (Islas Malvinas)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +500
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-fo"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__fo [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Faroe Islands (Føroyar)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +298
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-fj"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__fj [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Fiji</span>
                          <span className="text-[#999999] align-middle">
                            +679
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-fi"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__fi [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Finland (Suomi)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +358
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-fr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__fr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">France</span>
                          <span className="text-[#999999] align-middle">
                            +33
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gf [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            French Guiana (Guyane française)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +594
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pf [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            French Polynesia (Polynésie française)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +689
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ga"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ga [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Gabon</span>
                          <span className="text-[#999999] align-middle">
                            +241
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gm [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Gambia</span>
                          <span className="text-[#999999] align-middle">
                            +220
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ge"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ge [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Georgia (საქართველო)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +995
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-de"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__de [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Germany (Deutschland)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +49
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gh"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gh [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Ghana (Gaana)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +233
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gi"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gi [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Gibraltar
                          </span>
                          <span className="text-[#999999] align-middle">
                            +350
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Greece (Ελλάδα)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +30
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gl [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Greenland (Kalaallit Nunaat)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +299
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gd"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gd [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Grenada</span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gp"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gp [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Guadeloupe
                          </span>
                          <span className="text-[#999999] align-middle">
                            +590
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gu [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Guam</span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gt [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Guatemala
                          </span>
                          <span className="text-[#999999] align-middle">
                            +502
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gg [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Guernsey
                          </span>
                          <span className="text-[#999999] align-middle">
                            +44
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gn [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Guinea (Guinée)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +224
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gw [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Guinea-Bissau (Guiné Bissau)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +245
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gy"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gy [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Guyana</span>
                          <span className="text-[#999999] align-middle">
                            +592
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ht"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ht [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Haiti</span>
                          <span className="text-[#999999] align-middle">
                            +509
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-hn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__hn [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Honduras
                          </span>
                          <span className="text-[#999999] align-middle">
                            +504
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-hk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__hk [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Hong Kong (香港)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +852
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-hu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__hu [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Hungary (Magyarország)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +36
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-is"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__is [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Iceland (Ísland)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +354
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-in"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__in [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            India (भारत)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +91
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-id"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__id [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Indonesia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +62
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ir"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ir [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Iran (‫ایران‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +98
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-iq"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__iq [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Iraq (‫العراق‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +964
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ie"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ie [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Ireland</span>
                          <span className="text-[#999999] align-middle">
                            +353
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-im"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__im [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Isle of Man
                          </span>
                          <span className="text-[#999999] align-middle">
                            +44
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-il"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__il [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Israel (‫ישראל‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +972
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-it"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__it [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Italy (Italia)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +39
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-jm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__jm [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Jamaica</span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-jp"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__jp [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Japan (日本)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +81
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-je"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__je [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Jersey</span>
                          <span className="text-[#999999] align-middle">
                            +44
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-jo"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__jo [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Jordan (‫الأردن‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +962
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kz [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Kazakhstan (Казахстан)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +7
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ke"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ke [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Kenya</span>
                          <span className="text-[#999999] align-middle">
                            +254
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ki"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ki [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Kiribati
                          </span>
                          <span className="text-[#999999] align-middle">
                            +686
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-xk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__xk [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Kosovo</span>
                          <span className="text-[#999999] align-middle">
                            +383
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kw [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Kuwait (‫الكويت‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +965
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kg [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Kyrgyzstan (Кыргызстан)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +996
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-la"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__la [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Laos (ລາວ)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +856
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lv"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lv [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Latvia (Latvija)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +371
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lb"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lb [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Lebanon (‫لبنان‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +961
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ls"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ls [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Lesotho</span>
                          <span className="text-[#999999] align-middle">
                            +266
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lr [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Liberia</span>
                          <span className="text-[#999999] align-middle">
                            +231
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ly"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ly [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Libya (‫ليبيا‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +218
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-li"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__li [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Liechtenstein
                          </span>
                          <span className="text-[#999999] align-middle">
                            +423
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lt [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Lithuania (Lietuva)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +370
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lu [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Luxembourg
                          </span>
                          <span className="text-[#999999] align-middle">
                            +352
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mo"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mo [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Macau (澳門)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +853
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mk [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Macedonia (FYROM) (Македонија)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +389
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mg [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Madagascar (Madagasikara)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +261
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mw [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Malawi</span>
                          <span className="text-[#999999] align-middle">
                            +265
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-my"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__my [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Malaysia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +60
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mv"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mv [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Maldives
                          </span>
                          <span className="text-[#999999] align-middle">
                            +960
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ml"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ml [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Mali</span>
                          <span className="text-[#999999] align-middle">
                            +223
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mt [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Malta</span>
                          <span className="text-[#999999] align-middle">
                            +356
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mh"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mh [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Marshall Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +692
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mq"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mq [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Martinique
                          </span>
                          <span className="text-[#999999] align-middle">
                            +596
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Mauritania (‫موريتانيا‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +222
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mu [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Mauritius (Moris)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +230
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-yt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__yt [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Mayotte</span>
                          <span className="text-[#999999] align-middle">
                            +262
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mx"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mx [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Mexico (México)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +52
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-fm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__fm [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Micronesia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +691
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-md"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__md [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Moldova (Republica Moldova)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +373
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mc [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[19px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Monaco</span>
                          <span className="text-[#999999] align-middle">
                            +377
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mn [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Mongolia (Монгол)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +976
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-me"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__me [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Montenegro (Crna Gora)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +382
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ms"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ms [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Montserrat
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ma"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ma [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Morocco (‫المغرب‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +212
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mz [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Mozambique (Moçambique)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +258
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mm [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Myanmar (Burma) (မြန်မာ)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +95
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-na"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__na [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Namibia (Namibië)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +264
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-nr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__nr [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Nauru</span>
                          <span className="text-[#999999] align-middle">
                            +674
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-np"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__np [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[13px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Nepal (नेपाल)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +977
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-nl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__nl [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Netherlands (Nederland)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +31
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-nc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__nc [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            New Caledonia (Nouvelle-Calédonie)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +687
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-nz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__nz [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            New Zealand
                          </span>
                          <span className="text-[#999999] align-middle">
                            +64
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ni"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ni [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Nicaragua
                          </span>
                          <span className="text-[#999999] align-middle">
                            +505
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ne"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ne [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[18px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Niger (Nijar)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +227
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ng"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ng [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Nigeria</span>
                          <span className="text-[#999999] align-middle">
                            +234
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-nu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__nu [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Niue</span>
                          <span className="text-[#999999] align-middle">
                            +683
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-nf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__nf [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Norfolk Island
                          </span>
                          <span className="text-[#999999] align-middle">
                            +672
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kp"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kp [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            North Korea (조선 민주주의 인민 공화국)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +850
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mp"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mp [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Northern Mariana Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-no"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__no [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Norway (Norge)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +47
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-om"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__om [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Oman (‫عُمان‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +968
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pk [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Pakistan (‫پاکستان‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +92
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pw [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Palau</span>
                          <span className="text-[#999999] align-middle">
                            +680
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ps"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ps [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Palestine (‫فلسطين‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +970
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pa"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pa [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Panama (Panamá)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +507
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pg [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Papua New Guinea
                          </span>
                          <span className="text-[#999999] align-middle">
                            +675
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-py"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__py [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Paraguay
                          </span>
                          <span className="text-[#999999] align-middle">
                            +595
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pe"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pe [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Peru (Perú)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +51
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ph"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ph [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Philippines
                          </span>
                          <span className="text-[#999999] align-middle">
                            +63
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pl [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Poland (Polska)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +48
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pt [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Portugal
                          </span>
                          <span className="text-[#999999] align-middle">
                            +351
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Puerto Rico
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-qa"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__qa [box-shadow:0px_0px_1px_0px_#888] h-[8px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Qatar (‫قطر‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +974
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-re"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__re [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Réunion (La Réunion)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +262
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ro"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ro [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Romania (România)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +40
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ru"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ru [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Russia (Россия)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +7
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-rw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__rw [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Rwanda</span>
                          <span className="text-[#999999] align-middle">
                            +250
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-bl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__bl [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Barthélemy
                          </span>
                          <span className="text-[#999999] align-middle">
                            +590
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sh"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sh [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Helena
                          </span>
                          <span className="text-[#999999] align-middle">
                            +290
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kn [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Kitts and Nevis
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lc [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Lucia
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-mf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__mf [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Martin (Saint-Martin (partie française))
                          </span>
                          <span className="text-[#999999] align-middle">
                            +590
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-pm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__pm [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Pierre and Miquelon (Saint-Pierre-et-Miquelon)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +508
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-vc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__vc [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saint Vincent and the Grenadines
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ws"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ws [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Samoa</span>
                          <span className="text-[#999999] align-middle">
                            +685
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sm [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            San Marino
                          </span>
                          <span className="text-[#999999] align-middle">
                            +378
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-st"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__st [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            São Tomé and Príncipe (São Tomé e Príncipe)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +239
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sa"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sa [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Saudi Arabia (‫المملكة العربية السعودية‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +966
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sn [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Senegal (Sénégal)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +221
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-rs"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__rs [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Serbia (Србија)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +381
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sc [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Seychelles
                          </span>
                          <span className="text-[#999999] align-middle">
                            +248
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sl [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Sierra Leone
                          </span>
                          <span className="text-[#999999] align-middle">
                            +232
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sg [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Singapore
                          </span>
                          <span className="text-[#999999] align-middle">
                            +65
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sx"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sx [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Sint Maarten
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sk [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Slovakia (Slovensko)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +421
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-si"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__si [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Slovenia (Slovenija)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +386
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sb"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sb [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Solomon Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +677
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-so"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__so [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Somalia (Soomaaliya)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +252
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-za"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__za [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            South Africa
                          </span>
                          <span className="text-[#999999] align-middle">
                            +27
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-kr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__kr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            South Korea (대한민국)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +82
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ss"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ss [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            South Sudan (‫جنوب السودان‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +211
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-es"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__es [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Spain (España)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +34
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-lk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__lk [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Sri Lanka (ශ්‍රී ලංකාව)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +94
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sd"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sd [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Sudan (‫السودان‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +249
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Suriname
                          </span>
                          <span className="text-[#999999] align-middle">
                            +597
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sj"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sj [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Svalbard and Jan Mayen
                          </span>
                          <span className="text-[#999999] align-middle">
                            +47
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sz [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Swaziland
                          </span>
                          <span className="text-[#999999] align-middle">
                            +268
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-se"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__se [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Sweden (Sverige)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +46
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ch"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ch [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[15px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Switzerland (Schweiz)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +41
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-sy"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__sy [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Syria (‫سوريا‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +963
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tw [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Taiwan (台灣)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +886
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tj"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tj [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Tajikistan
                          </span>
                          <span className="text-[#999999] align-middle">
                            +992
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tz [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Tanzania
                          </span>
                          <span className="text-[#999999] align-middle">
                            +255
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-th"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__th [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Thailand (ไทย)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +66
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tl"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tl [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Timor-Leste
                          </span>
                          <span className="text-[#999999] align-middle">
                            +670
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tg"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tg [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Togo</span>
                          <span className="text-[#999999] align-middle">
                            +228
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tk"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tk [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Tokelau</span>
                          <span className="text-[#999999] align-middle">
                            +690
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-to"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__to [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Tonga</span>
                          <span className="text-[#999999] align-middle">
                            +676
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tt"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tt [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Trinidad and Tobago
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tn [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Tunisia (‫تونس‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +216
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tr"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tr [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Turkey (Türkiye)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +90
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tm [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Turkmenistan
                          </span>
                          <span className="text-[#999999] align-middle">
                            +993
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tc"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tc [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Turks and Caicos Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-tv"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__tv [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Tuvalu</span>
                          <span className="text-[#999999] align-middle">
                            +688
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-vi"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__vi [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            U.S. Virgin Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ug"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ug [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Uganda</span>
                          <span className="text-[#999999] align-middle">
                            +256
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ua"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ua [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Ukraine (Україна)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +380
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ae"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ae [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            United Arab Emirates (‫الإمارات العربية المتحدة‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +971
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-gb"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__gb [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            United Kingdom
                          </span>
                          <span className="text-[#999999] align-middle">
                            +44
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-us"
                          role="option"
                          aria-selected="true"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__us [box-shadow:0px_0px_1px_0px_#888] h-[11px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            United States
                          </span>
                          <span className="text-[#999999] align-middle">
                            +1
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-uy"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__uy [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Uruguay</span>
                          <span className="text-[#999999] align-middle">
                            +598
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-uz"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__uz [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Uzbekistan (Oʻzbekiston)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +998
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-vu"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__vu [box-shadow:0px_0px_1px_0px_#888] h-[12px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Vanuatu</span>
                          <span className="text-[#999999] align-middle">
                            +678
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-va"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__va [box-shadow:0px_0px_1px_0px_#888] h-[15px] w-[15px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Vatican City (Città del Vaticano)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +39
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ve"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ve [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Venezuela
                          </span>
                          <span className="text-[#999999] align-middle">
                            +58
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-vn"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__vn [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Vietnam (Việt Nam)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +84
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-wf"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__wf [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Wallis and Futuna (Wallis-et-Futuna)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +681
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-eh"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__eh [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Western Sahara (‫الصحراء الغربية‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +212
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ye"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ye [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Yemen (‫اليمن‬‎)
                          </span>
                          <span className="text-[#999999] align-middle">
                            +967
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-zm"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__zm [box-shadow:0px_0px_1px_0px_#888] h-[14px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">Zambia</span>
                          <span className="text-[#999999] align-middle">
                            +260
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-zw"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__zw [box-shadow:0px_0px_1px_0px_#888] h-[10px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Zimbabwe
                          </span>
                          <span className="text-[#999999] align-middle">
                            +263
                          </span>
                        </li>
                        <li
                          className="iti__country outline-none py-[5px] px-[10px]"
                          tabIndex={-1}
                          id="iti-0__item-ax"
                          role="option"
                        >
                          <div className="inline-block mr-[6px] align-middle w-[20px]">
                            <div className="iti__flag iti__ax [box-shadow:0px_0px_1px_0px_#888] h-[13px] w-[20px]" />
                          </div>
                          <span className="mr-[6px] align-middle">
                            Åland Islands
                          </span>
                          <span className="text-[#999999] align-middle">
                            +358
                          </span>
                        </li>
                      </ul>
                    </div>
                    <input
                      className={
                        "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                      }
                      style={{ paddingLeft: "76px" }}
                      id="telefono"
                      type="tel"
                      name="telefono-contacto"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      minLength={7}
                      pattern={"[0-9\\+\\(\\)\\s\\-]{7,}"}
                      aria-describedby="telefono_hint"
                      placeholder="201-555-0123"
                      {...({ impulsaname: "telefono-contacto" } as any)}
                    />
                  </div>
                  <small className="block mt-[5px]" id="telefono_hint">
                    Incluye código de país si corresponde.
                  </small>
                </div>
                <div className="contact-field">
                  <label
                    className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                    htmlFor="empresa"
                  >
                    Empresa
                  </label>
                  <input
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="empresa"
                    type="text"
                    name="nombre-cliente"
                    required
                    autoComplete="organization"
                    {...({ impulsaname: "nombre-cliente" } as any)}
                  />
                </div>
                <div className="contact-field contact-field--full">
                  <label
                    className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                    htmlFor="web-empresa"
                  >
                    Página web de la empresa
                  </label>
                  <input
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="web-empresa"
                    type="text"
                    name="web-empresa"
                    required
                    placeholder="Ej.: empresa.cl o @empresa"
                  />
                </div>
              </div>
            </fieldset>
            <fieldset className="mt-0 mr-0 mb-[23px] ml-0 min-w-0 p-0 [border:0px]">
              <legend className="text-(--suite-ink) mt-0 mr-0 mb-[13px] ml-0 p-0 w-full [font:600_0.83rem_Poppins]">
                Perfil de empresa
              </legend>
              <div className="contact-field">
                <label
                  className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                  htmlFor="personas-ventas"
                  id="bb-customSelect-uvESC-label"
                >
                  ¿Cuántas personas trabajan en ventas?
                </label>
                <div>
                  <select
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="personas-ventas"
                    name="personas-ventas"
                    required
                    tabIndex={0}
                    defaultValue=""
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="1 a 2">1 a 2</option>
                    <option value="3 a 4">3 a 4</option>
                    <option value="5 a 9">5 a 9</option>
                    <option value="10 a 20">10 a 20</option>
                    <option value="+20">+20</option>
                  </select>
                </div>
              </div>
            </fieldset>
            <fieldset className="mt-0 mr-0 mb-[23px] ml-0 min-w-0 p-0 [border:0px]">
              <legend className="text-(--suite-ink) mt-0 mr-0 mb-[13px] ml-0 p-0 w-full [font:600_0.83rem_Poppins]">
                Soluciones de interés
              </legend>
              <p className="contact-field__hint text-(--suite-muted) text-[0.78rem]">
                Selecciona una o ambas soluciones para personalizar la
                conversación.
              </p>
              <div className="solution-options grid gap-[11px]">
                <div className="solution-option relative">
                  <input
                    className="h-px opacity-0 w-px"
                    type="checkbox"
                    defaultValue="CRM comercial"
                    id="crm"
                    name="opcion_crm"
                  />
                  <label
                    className="cursor-pointer flex gap-[10px] p-[16px]"
                    htmlFor="crm"
                  >
                    <span className="solution-option__mark grid flex-none text-[0.75rem] font-bold h-[21px] place-items-center w-[21px]">
                      ✓
                    </span>
                    <span>
                      <b>IMPULSA CRM</b>
                      <small className="mt-[4px]">
                        Gestión comercial, clientes, oportunidades y
                        cotizaciones.
                      </small>
                    </span>
                  </label>
                </div>
                <div className="solution-option relative">
                  <input
                    className="h-px opacity-0 w-px"
                    type="checkbox"
                    defaultValue="WhatsApp multiagente"
                    id="whatsapp"
                    name="opcion_whatsapp"
                  />
                  <label
                    className="cursor-pointer flex gap-[10px] p-[16px]"
                    htmlFor="whatsapp"
                  >
                    <span className="solution-option__mark grid flex-none text-[0.75rem] font-bold h-[21px] place-items-center w-[21px]">
                      ✓
                    </span>
                    <span>
                      <b>IMPULSA SAC</b>
                      <small className="mt-[4px]">
                        WhatsApp multiagente, atención omnicanal e inteligencia
                        artificial.
                      </small>
                    </span>
                  </label>
                </div>
              </div>
              <div
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff1f1] rounded-[7px] text-[#a52a2a] text-[0.78rem] mt-[11px] py-[9px] px-[11px]"
                id="checkbox_soluciones"
                role="alert"
                hidden
              >
                Selecciona al menos una solución para continuar.
              </div>
              <div
                className={
                  "contact-objective bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fbfb] border border-solid border-[#dfedec] rounded-[9px] mt-[14px] p-[14px] [&[hidden]]:hidden"
                }
                id="objetivos_crm"
                hidden
              >
                <label
                  className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                  htmlFor="objetivo_crm"
                  id="bb-customSelect-IKxpX-label"
                >
                  Objetivo principal con IMPULSA CRM
                </label>
                <div>
                  <select
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="objetivo_crm"
                    name="objetivo_crm"
                    tabIndex={0}
                    defaultValue=""
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="Generar y gestionar cotizaciones">
                      Generar y gestionar cotizaciones
                    </option>
                    <option value="Ordenar equipo comercial">
                      Ordenar equipo comercial
                    </option>
                    <option value="Mejor visibilidad del embudo">
                      Mejor visibilidad del embudo
                    </option>
                    <option value="Buscar alternativa a proveedor">
                      Buscar alternativa a mi proveedor
                    </option>
                  </select>
                </div>
              </div>
              <div
                className={
                  "contact-objective bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fbfb] border border-solid border-[#dfedec] rounded-[9px] mt-[14px] p-[14px] [&[hidden]]:hidden"
                }
                id="objetivos_sac"
                hidden
              >
                <label
                  className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                  htmlFor="objetivo_sac"
                  id="bb-customSelect-YwEIX-label"
                >
                  Objetivo principal con IMPULSA SAC
                </label>
                <div>
                  <select
                    className={
                      "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block outline-0 w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                    }
                    id="objetivo_sac"
                    name="objetivo_sac"
                    tabIndex={0}
                    defaultValue=""
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="Atender clientes con BOT / IA">
                      Atender clientes por WhatsApp con BOT / IA
                    </option>
                    <option value="Enviar mensajes masivos">
                      Enviar mensajes masivos a clientes
                    </option>
                    <option value="Centralizar atención en un número">
                      Centralizar toda la atención en un solo número
                    </option>
                    <option value="Buscar alternativa a proveedor">
                      Buscar alternativa a mi proveedor
                    </option>
                  </select>
                </div>
              </div>
            </fieldset>
            <fieldset className="mt-0 mr-0 mb-[23px] ml-0 min-w-0 p-0 [border:0px]">
              <legend className="text-(--suite-ink) mt-0 mr-0 mb-[13px] ml-0 p-0 w-full [font:600_0.83rem_Poppins]">
                Requerimiento
              </legend>
              <div className="contact-field">
                <label
                  className="text-[#35545a] block mt-0 mr-0 mb-[6px] ml-0 [font:600_0.78rem_Poppins]"
                  htmlFor="mensaje"
                >
                  Cuéntanos qué quieres mejorar
                </label>
                <textarea
                  className={
                    "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white block min-h-[104px] outline-0 resize-y w-full [font:400_0.91rem_Roboto] [&:focus]:[box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_3px]"
                  }
                  id="mensaje"
                  name="comentarios"
                  defaultValue={quote?.slice(0, 5000) ?? ""}
                  required
                  placeholder="Por ejemplo: ordenar el proceso comercial, centralizar WhatsApp, integrar SAP o automatizar seguimientos."
                />
              </div>
            </fieldset>
            <input
              type="hidden"
              defaultValue="Formularios"
              {...({ impulsaname: "tags" } as any)}
            />
            <input
              type="hidden"
              name="recaptcha_response"
              id="recaptchaResponse"
            />
            <div
              className="rounded-[8px] hidden text-[0.81rem] mt-0 mr-0 mb-[12px] ml-0 py-[10px] px-[11px]"
              id="form_impulsa_status"
              role="status"
              aria-live="polite"
            />
            <input
              className={
                "[background:linear-gradient(120deg,var(--suite-deep),var(--suite-teal))] rounded-[10px] text-white block w-full [border:0px] [font:600_0.92rem_Poppins] [&:disabled]:opacity-67 [&:hover]:[&:not(:disabled)]:[transform:translateY(-2px)]"
              }
              id="submit"
              type="submit"
              name="submit"
              value="Solicitar demostración"
            />
            <p className="contact-privacy text-[#7b9193] text-[0.71rem] text-center">
              Tus datos serán utilizados únicamente para responder esta
              solicitud.
            </p>
          </form>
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
                <small>Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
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
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Empresa
            </h3>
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
                href="/tos"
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
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Recursos
            </h3>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e39-8470-76c0-86d2-b73de4d5a66e"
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
