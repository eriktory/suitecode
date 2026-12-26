import { monthlyPlanCents, bundleTotalCents } from "@/lib/portal-pricing";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/planes.css?raw";

export const Route = createFileRoute("/planes")({
  head: () => ({
    meta: [
      { title: "Planes IMPULSA Suite | CRM, SAC, servicios y agentes de IA" },
      {
        name: "description",
        content: "Planes IMPULSA Suite | CRM, SAC, servicios y agentes de IA",
      },
      {
        property: "og:title",
        content: "Planes IMPULSA Suite | CRM, SAC, servicios y agentes de IA",
      },
      {
        property: "og:description",
        content: "Planes IMPULSA Suite | CRM, SAC, servicios y agentes de IA",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home" },
    },
  },
  component: Index,
});

function Index() {
  usePlansCalculator();
  const navigate = Route.useNavigate();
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
      <svg className="h-0 absolute w-0" aria-hidden="true">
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
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":590},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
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
                data-site-import-responsive="248"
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
            <a className="is-active" aria-current="page" href="#">
              Planes
            </a>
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
                data-site-import-responsive="334"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e36-3330-7158-aa32-9a50b6548491"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e36-3330-7158-aa32-9a50b6548491"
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
      <main className="suite-plans">
        <ImportedHeaderVendeMejorAtiendeM />
        <form
          className="suite-container plans-form m-auto [padding-block:16px_clamp(50px,7vw,90px)]"
          method="get"
          onSubmit={(event) => {
            event.preventDefault();
            if (!event.currentTarget.reportValidity()) return;
            const quote = Array.from(new FormData(event.currentTarget))
              .map(([key, value]) => `${key}: ${String(value)}`)
              .join("\n");
            navigate({ to: "/contacto", search: { quote } });
          }}
        >
          <input type="hidden" name="cotizacion" defaultValue="planes" />
          <div className="plans-layout items-start gap-[clamp(12px,2vw,24px)]">
            <ImportedSectionConfigurarPlataforma />
            <ImportedAsideTuCotizaciN />
          </div>
        </form>
      </main>
      <ImportedFooter />
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon648926690619"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon131829664628"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedHeaderVendeMejorAtiendeM() {
  return (
    <header className="plans-hero [background:linear-gradient(rgb(243,251,251)_0%,rgb(255,255,255)_81%)] isolate overflow-hidden pt-[clamp(28px,5.2vw,64px)] pr-0 pb-[clamp(24px,4vw,48px)] pl-0 relative">
      <div
        className="suite-hero-surface__glow inset-0 pointer-events-none absolute -z-1"
        aria-hidden="true"
      />
      <div className="suite-container plans-hero__grid items-center gap-[clamp(24px,5vw,72px)] m-auto">
        <div>
          <span className="eyebrow items-center gap-[8px] uppercase">
            Planes IMPULSA Suite
          </span>
          <h1 className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(2.25rem,4.75vw,4.35rem)] tracking-[-0.04em] leading-[1.04]">
            Vende mejor.{" "}
            <em className="bg-clip-text text-(--suite-teal) not-italic">
              Atiende más rápido.
            </em>
          </h1>
          <p className="text-(--plans-muted) text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.6] max-w-[51ch]">
            Organiza tus ventas con CRM y centraliza la atención con SAC.
            Combina planes, complementos, servicios y agentes de IA según lo que
            necesita tu equipo.
          </p>
          <div className="plans-hero__actions flex-wrap gap-[10px] mt-[24px]">
            <a className="button" href="#elige-tu-enfoque">
              Armar mi cotización{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a className="button button--ghost" href="/contacto">
              Hablar con un especialista
            </a>
          </div>
        </div>
        <nav
          className="complement-network [background:radial-gradient(rgba(143,211,205,0.208),transparent_64%)] justify-self-center max-w-[520px] min-h-0 relative w-full"
          aria-label="Explorar opciones de cotización"
        >
          <svg
            className="complement-network__connections fill-none h-full inset-0 w-full"
            viewBox="0 0 640 480"
            preserveAspectRatio="none"
            aria-hidden="true"
            {...({ focusable: "false" } as any)}
          >
            {"\n                "}
            <polygon
              className="complement-network__perimeter [vector-effect:non-scaling-stroke]"
              points="160,108 480,108 520,284 320,400 120,284"
            />
            {"\n                        "}
            <path
              className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal] [@media(prefers-reduced-motion:no-preference)]:[animation-name:plans-perimeter-signal]!"
              d="M160,108 L480,108"
              {...({ pathLength: "1" } as any)}
            />
            {"\n                  "}
            <path
              className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal] [@media(prefers-reduced-motion:no-preference)]:[animation-name:plans-perimeter-signal]!"
              d="M480,108 L520,284"
              {...({ pathLength: "1" } as any)}
            />
            {"\n                  "}
            <path
              className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal] [@media(prefers-reduced-motion:no-preference)]:[animation-name:plans-perimeter-signal]!"
              d="M520,284 L320,400"
              {...({ pathLength: "1" } as any)}
            />
            {"\n                  "}
            <path
              className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal] [@media(prefers-reduced-motion:no-preference)]:[animation-name:plans-perimeter-signal]!"
              d="M320,400 L120,284"
              {...({ pathLength: "1" } as any)}
            />
            {"\n                  "}
            <path
              className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal] [@media(prefers-reduced-motion:no-preference)]:[animation-name:plans-perimeter-signal]!"
              d="M120,284 L160,108"
              {...({ pathLength: "1" } as any)}
            />
            {"\n                            "}
            <g>
              <path
                className="complement-network__line [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:750ms_cubic-bezier(0.25,0.65,0.35,1)_0s_1_normal_both_running_plans-connection-draw]"
                style={{ strokeDashoffset: "0px" } as CSSProperties}
                d="M320 240 Q261 148 160 108"
                {...({ pathLength: "1" } as any)}
              />
              <path
                className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal]"
                d="M320 240 Q261 148 160 108"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="complement-network__line [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:750ms_cubic-bezier(0.25,0.65,0.35,1)_0s_1_normal_both_running_plans-connection-draw]"
                style={{ strokeDashoffset: "0px" } as CSSProperties}
                d="M320 240 Q379 148 480 108"
                {...({ pathLength: "1" } as any)}
              />
              <path
                className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal]"
                d="M320 240 Q379 148 480 108"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="complement-network__line [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:750ms_cubic-bezier(0.25,0.65,0.35,1)_0s_1_normal_both_running_plans-connection-draw] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:100ms]!"
                style={{ strokeDashoffset: "0px" } as CSSProperties}
                d="M320 240 Q413 294 520 284"
                {...({ pathLength: "1" } as any)}
              />
              <path
                className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal]"
                d="M320 240 Q413 294 520 284"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="complement-network__line [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:750ms_cubic-bezier(0.25,0.65,0.35,1)_0s_1_normal_both_running_plans-connection-draw] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:200ms]!"
                style={{ strokeDashoffset: "0px" } as CSSProperties}
                d="M320 240 Q346 320 320 400"
                {...({ pathLength: "1" } as any)}
              />
              <path
                className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal]"
                d="M320 240 Q346 320 320 400"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="complement-network__line [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:750ms_cubic-bezier(0.25,0.65,0.35,1)_0s_1_normal_both_running_plans-connection-draw] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:100ms]!"
                style={{ strokeDashoffset: "0px" } as CSSProperties}
                d="M320 240 Q213 230 120 284"
                {...({ pathLength: "1" } as any)}
              />
              <path
                className="complement-network__signal [vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:4.8s_linear_1.2s_infinite_normal_none_running_plans-connection-signal]"
                d="M320 240 Q213 230 120 284"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n        "}
            <circle
              className="[vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:850ms_ease-out_0s_1_normal_both_running_plans-connection-halo]"
              style={{ opacity: "0.42" }}
              cx="320"
              cy="240"
              r="72"
            />
            {"\n    "}
            <circle
              className="[vector-effect:non-scaling-stroke] [@media(prefers-reduced-motion:no-preference)]:[animation:850ms_ease-out_0s_1_normal_both_running_plans-connection-halo]"
              style={{ opacity: "0.42" }}
              cx="320"
              cy="240"
              r="85"
            />
            {"\n  "}
          </svg>
          <div className="complement-network__core content-center aspect-[1.4/1] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c5e2df] rounded-[clamp(15px,2vw,22px)] [box-shadow:rgba(17,78,82,0.1)_0px_8px_24px] gap-[5px] justify-items-center left-1/2 absolute top-1/2 [transform:translate(-50%,-50%)] w-[clamp(92px,28%,144px)]">
            <img
              className="h-auto w-[76%]"
              width={1848}
              height={537}
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA"
            />
          </div>
          <a
            className="complement-network__node content-center [box-shadow:rgba(17,78,82,0.082)_0px_5px_15px] gap-[5px] h-[clamp(54px,6vw,72px)] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,-50%)] w-[clamp(78px,25%,110px)] [@media(prefers-reduced-motion:no-preference)]:[transition:translate_180ms_ease-out,background-color_180ms_ease-out,border-color_180ms_ease-out]"
            style={{ "--x": "160", "--y": "108" } as CSSProperties}
            href="#cotizar-crm"
          >
            {"\n      "}
            <span className="complement-network__tile aspect-square h-auto place-items-center w-[clamp(18px,2vw,24px)]">
              {"\n        "}
              <svg
                className="fill-none h-full w-full"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#s-chart" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="complement-network__label whitespace-nowrap">
              CRM
            </span>
            {"\n    "}
          </a>
          <a
            className="complement-network__node content-center [box-shadow:rgba(17,78,82,0.082)_0px_5px_15px] gap-[5px] h-[clamp(54px,6vw,72px)] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,-50%)] w-[clamp(78px,25%,110px)] [@media(prefers-reduced-motion:no-preference)]:[transition:translate_180ms_ease-out,background-color_180ms_ease-out,border-color_180ms_ease-out]"
            style={{ "--x": "480", "--y": "108" } as CSSProperties}
            href="#cotizar-sac"
          >
            {"\n      "}
            <span className="complement-network__tile aspect-square h-auto place-items-center w-[clamp(18px,2vw,24px)]">
              {"\n        "}
              <svg
                className="fill-none h-full w-full"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#s-chat" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="complement-network__label whitespace-nowrap">
              SAC
            </span>
            {"\n    "}
          </a>
          <a
            className="complement-network__node content-center [box-shadow:rgba(17,78,82,0.082)_0px_5px_15px] gap-[5px] h-[clamp(54px,6vw,72px)] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,-50%)] w-[clamp(78px,25%,110px)] [@media(prefers-reduced-motion:no-preference)]:[transition:translate_180ms_ease-out,background-color_180ms_ease-out,border-color_180ms_ease-out]"
            style={{ "--x": "520", "--y": "284" } as CSSProperties}
            href="#cotizar-complementos"
          >
            {"\n      "}
            <span className="complement-network__tile aspect-square h-auto place-items-center w-[clamp(18px,2vw,24px)]">
              {"\n        "}
              <svg
                className="fill-none h-full w-full"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#s-grid" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="complement-network__label whitespace-nowrap">
              Complementos
            </span>
            {"\n    "}
          </a>
          <a
            className="complement-network__node content-center [box-shadow:rgba(17,78,82,0.082)_0px_5px_15px] gap-[5px] h-[clamp(54px,6vw,72px)] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,-50%)] w-[clamp(78px,25%,110px)] [@media(prefers-reduced-motion:no-preference)]:[transition:translate_180ms_ease-out,background-color_180ms_ease-out,border-color_180ms_ease-out]"
            style={{ "--x": "320", "--y": "400" } as CSSProperties}
            href="#cotizar-servicios"
          >
            {"\n      "}
            <span className="complement-network__tile aspect-square h-auto place-items-center w-[clamp(18px,2vw,24px)]">
              {"\n        "}
              <svg
                className="fill-none h-full w-full"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#s-check" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="complement-network__label whitespace-nowrap">
              Servicios
            </span>
            {"\n    "}
          </a>
          <a
            className="complement-network__node content-center [box-shadow:rgba(17,78,82,0.082)_0px_5px_15px] gap-[5px] h-[clamp(54px,6vw,72px)] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,-50%)] w-[clamp(78px,25%,110px)] [@media(prefers-reduced-motion:no-preference)]:[transition:translate_180ms_ease-out,background-color_180ms_ease-out,border-color_180ms_ease-out]"
            style={{ "--x": "120", "--y": "284" } as CSSProperties}
            href="#cotizar-agentes"
          >
            {"\n      "}
            <span className="complement-network__tile aspect-square h-auto place-items-center w-[clamp(18px,2vw,24px)]">
              {"\n        "}
              <svg
                className="fill-none h-full w-full"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#s-route" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="complement-network__label whitespace-nowrap">
              Agentes de IA
            </span>
            {"\n    "}
          </a>
        </nav>
      </div>
    </header>
  );
}

function ImportedSectionConfigurarPlataforma() {
  return (
    <section
      className="plans-platform rounded-[17px] min-w-0 p-[clamp(15px,2.4vw,25px)] [border:1px_solid_var(--suite-line)]"
      id="elige-tu-enfoque"
      aria-label="Configurar plataforma"
    >
      <div className="plans-product-block p-[12px]">
        <label className="plans-focus items-center cursor-pointer gap-[10px] grid-cols-[auto_minmax(0px,1fr)_auto]">
          {"\n              "}
          <input
            className="accent-(--suite-teal) cursor-pointer h-[18px] m-0 w-[18px]"
            id="cotizar-crm"
            type="checkbox"
            name="enfoque[]"
            defaultValue="crm"
          />
          {"\n              "}
          <span className="plans-focus__name">
            <strong className="text-(--suite-ink)">IMPULSA CRM</strong>
            <small>Gestiona tu Proceso Comercial</small>
          </span>
          {"\n              "}
          <span className="plans-focus__price text-end">
            Desde <b className="whitespace-nowrap">USD 161,50</b> al mes
          </span>
          {"\n            "}
        </label>
        <fieldset
          className="m-0 mt-[12px]! min-w-0 p-0 [border:0px]"
          data-product="crm"
          disabled
        >
          <legend className="text-(--suite-ink) mb-[6px] [font:600_0.85rem/1.3_Poppins,Arial,sans-serif]">
            Plan de IMPULSA CRM
          </legend>
          <div className="plans-product__options">
            <label className="plans-choice min-w-0 relative">
              {"\n                    "}
              <input
                className="h-px absolute w-px [clip-path:inset(50%)]"
                type="radio"
                name="plan_crm"
                defaultValue="essential"
                defaultChecked
              />
              {"\n                    "}
              <span className="plans-choice__card plans-plan cursor-pointer h-full justify-between p-[10px] [@media(max-width:560px)]:items-center">
                {"\n                      "}
                <strong className="text-(--suite-ink) [font:600_1rem/1.3_Poppins,Arial,sans-serif]">
                  Esencial
                </strong>
                {"\n                                              "}
                <span className="plans-plan__price">
                  <b>USD 161,50</b>{" "}
                  <small className="text-[0.76rem] font-normal">al mes</small>
                </span>
                {"\n                                          "}
              </span>
              {"\n                  "}
            </label>
            <label className="plans-choice min-w-0 relative">
              {"\n                    "}
              <input
                className="h-px absolute w-px [clip-path:inset(50%)]"
                type="radio"
                name="plan_crm"
                defaultValue="pro"
              />
              {"\n                    "}
              <span className="plans-choice__card plans-plan cursor-pointer h-full justify-between p-[10px] [@media(max-width:560px)]:items-center">
                {"\n                      "}
                <strong className="text-(--suite-ink) [font:600_1rem/1.3_Poppins,Arial,sans-serif]">
                  Pro
                </strong>
                {"\n                                              "}
                <span className="plans-plan__price">
                  <b>USD 331,50</b>{" "}
                  <small className="text-[0.76rem] font-normal">al mes</small>
                </span>
                {"\n                                          "}
              </span>
              {"\n                  "}
            </label>
            <label className="plans-choice min-w-0 relative">
              {"\n                    "}
              <input
                className="h-px absolute w-px [clip-path:inset(50%)]"
                type="radio"
                name="plan_crm"
                defaultValue="advanced"
              />
              {"\n                    "}
              <span className="plans-choice__card plans-plan cursor-pointer h-full justify-between p-[10px] [@media(max-width:560px)]:items-center">
                {"\n                      "}
                <strong className="text-(--suite-ink) [font:600_1rem/1.3_Poppins,Arial,sans-serif]">
                  Avanzado
                </strong>
                {"\n                                              "}
                <span className="plans-plan__price">A cotizar</span>
                {"\n                                          "}
              </span>
              {"\n                  "}
            </label>
          </div>
          <div className="plans-product__controls items-end flex-wrap gap-[12px] justify-between my-[10px] mx-0">
            <label className="plans-number text-(--plans-text) text-[0.87rem] font-semibold gap-[6px] max-w-[210px]">
              {"\n                  "}
              <span>Usuarios IMPULSA CRM</span>
              {"\n                  "}
              <input
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c9dcdf] rounded-[8px] text-(--suite-ink) py-[8px] px-[10px] w-full [font:inherit]"
                type="number"
                name="usuarios_crm"
                min="5"
                max="1000000"
                step="1"
                defaultValue="5"
                required
              />
              {"\n                "}
            </label>
          </div>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) rounded-[9px] py-0 px-[12px]">
            <summary className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold py-[11px]">
              Comparar planes de IMPULSA CRM
            </summary>
            <div
              className="overflow-x-auto pb-[10px]"
              tabIndex={0}
              role="region"
              aria-label="Comparación de planes de IMPULSA CRM"
            >
              <table className="border-collapse text-(--plans-text) text-[0.85rem] w-full">
                <thead>
                  <tr>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Capacidad
                    </th>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Esencial
                    </th>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Pro
                    </th>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Avanzado
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      En resumen
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ordena clientes, oportunidades y cotizaciones.
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Suma automatizaciones, aprobaciones y múltiples embudos.
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Integra sistemas y adapta procesos, reportes y servicio a
                      tu operación.
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Funciones base de todos los planes
                    </th>
                    <td
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      colSpan={3}
                    >
                      Prospectos, clientes y contactos, embudo comercial,
                      cotizador, inventario, tareas y seguimiento comercial,
                      Novedades, Reportes y Gestión de Usuarios con jerarquía de
                      roles.
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Onboarding
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      3 horas
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      6 horas
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según propuesta
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Consultor CRM
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluido
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Soporte
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ticket
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ticket + WhatsApp
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ticket + WhatsApp + Videollamada
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Usuarios en precio base
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      5
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      5
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según propuesta
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Múltiples embudos y aprobaciones
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidos
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidos
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Sucursales y metas de venta
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidas
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidas
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Automatizaciones
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidas
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Personalizadas
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Integraciones y soporte prioritario
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según alcance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <a
              className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mb-[8px] py-[4px]"
              href="/crm/planes"
            >
              Ver todos los detalles{" "}
              <svg
                className="fill-none flex-none h-[16px] w-[16px]"
                aria-hidden="true"
              >
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </details>
        </fieldset>
      </div>
      <div className="plans-product-block mt-[10px] p-[12px]">
        <label className="plans-focus items-center cursor-pointer gap-[10px] grid-cols-[auto_minmax(0px,1fr)_auto]">
          {"\n              "}
          <input
            className="accent-(--suite-teal) cursor-pointer h-[18px] m-0 w-[18px]"
            id="cotizar-sac"
            type="checkbox"
            name="enfoque[]"
            defaultValue="sac"
          />
          {"\n              "}
          <span className="plans-focus__name">
            <strong className="text-(--suite-ink)">IMPULSA SAC</strong>
            <small>WhatsApp API Multiagente + IA</small>
          </span>
          {"\n              "}
          <span className="plans-focus__price text-end">
            Desde <b className="whitespace-nowrap">USD 80,75</b> al mes
          </span>
          {"\n            "}
        </label>
        <fieldset
          className="m-0 mt-[12px]! min-w-0 p-0 [border:0px]"
          data-product="sac"
          disabled
        >
          <legend className="text-(--suite-ink) mb-[6px] [font:600_0.85rem/1.3_Poppins,Arial,sans-serif]">
            Plan de IMPULSA SAC
          </legend>
          <div className="plans-product__options">
            <label className="plans-choice min-w-0 relative">
              {"\n                    "}
              <input
                className="h-px absolute w-px [clip-path:inset(50%)]"
                type="radio"
                name="plan_sac"
                defaultValue="essential"
                defaultChecked
              />
              {"\n                    "}
              <span className="plans-choice__card plans-plan cursor-pointer h-full justify-between p-[10px] [@media(max-width:560px)]:items-center">
                {"\n                      "}
                <strong className="text-(--suite-ink) [font:600_1rem/1.3_Poppins,Arial,sans-serif]">
                  Esencial
                </strong>
                {"\n                                              "}
                <span className="plans-plan__price">
                  <b>USD 80,75</b>{" "}
                  <small className="text-[0.76rem] font-normal">al mes</small>
                </span>
                {"\n                                          "}
              </span>
              {"\n                  "}
            </label>
            <label className="plans-choice min-w-0 relative">
              {"\n                    "}
              <input
                className="h-px absolute w-px [clip-path:inset(50%)]"
                type="radio"
                name="plan_sac"
                defaultValue="professional"
              />
              {"\n                    "}
              <span className="plans-choice__card plans-plan cursor-pointer h-full justify-between p-[10px] [@media(max-width:560px)]:items-center">
                {"\n                      "}
                <strong className="text-(--suite-ink) [font:600_1rem/1.3_Poppins,Arial,sans-serif]">
                  Profesional
                </strong>
                {"\n                                              "}
                <span className="plans-plan__price">
                  <b>USD 127,50</b>{" "}
                  <small className="text-[0.76rem] font-normal">al mes</small>
                </span>
                {"\n                                          "}
              </span>
              {"\n                  "}
            </label>
            <label className="plans-choice min-w-0 relative">
              {"\n                    "}
              <input
                className="h-px absolute w-px [clip-path:inset(50%)]"
                type="radio"
                name="plan_sac"
                defaultValue="advanced"
              />
              {"\n                    "}
              <span className="plans-choice__card plans-plan cursor-pointer h-full justify-between p-[10px] [@media(max-width:560px)]:items-center">
                {"\n                      "}
                <strong className="text-(--suite-ink) [font:600_1rem/1.3_Poppins,Arial,sans-serif]">
                  Avanzado
                </strong>
                {"\n                                              "}
                <span className="plans-plan__price">A cotizar</span>
                {"\n                                          "}
              </span>
              {"\n                  "}
            </label>
          </div>
          <div className="plans-product__controls items-end flex-wrap gap-[12px] justify-between my-[10px] mx-0">
            <label className="plans-number text-(--plans-text) text-[0.87rem] font-semibold gap-[6px] max-w-[210px]">
              {"\n                  "}
              <span>Usuarios IMPULSA SAC</span>
              {"\n                  "}
              <input
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c9dcdf] rounded-[8px] text-(--suite-ink) py-[8px] px-[10px] w-full [font:inherit]"
                type="number"
                name="usuarios_sac"
                min="3"
                max="1000000"
                step="1"
                defaultValue="3"
                required
              />
              {"\n                "}
            </label>
          </div>
          <details className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) rounded-[9px] py-0 px-[12px]">
            <summary className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold py-[11px]">
              Comparar planes de IMPULSA SAC
            </summary>
            <div
              className="overflow-x-auto pb-[10px]"
              tabIndex={0}
              role="region"
              aria-label="Comparación de planes de IMPULSA SAC"
            >
              <table className="border-collapse text-(--plans-text) text-[0.85rem] w-full">
                <thead>
                  <tr>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Capacidad
                    </th>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Esencial
                    </th>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Profesional
                    </th>
                    <th
                      className="text-(--suite-deep) p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="col"
                    >
                      Avanzado
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      En resumen
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Centraliza los canales y distribuye las conversaciones.
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Añade IA, campañas y automatización de la atención.
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Define capacidad, integraciones y soporte para tu
                      operación.
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Funciones base de todos los planes
                    </th>
                    <td
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      colSpan={3}
                    >
                      WhatsApp multiagente con API oficial, Instagram y
                      Facebook, derivación de conversaciones, BOT Esencial,
                      horario laboral, app para iOS y Android y reportes
                      esenciales.
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Onboarding
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      3 horas
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      6 horas
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según propuesta
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Consultor CRM
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluido
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Soporte
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ticket
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ticket + WhatsApp
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Ticket + WhatsApp + Videollamada
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Usuarios en precio base
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      3
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      3
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según propuesta
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Mensajes IA mensuales de SAC
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      5.000
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según propuesta
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Campañas, programación y reportes Pro
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidos
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Incluidos
                    </td>
                  </tr>
                  <tr>
                    <th
                      className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]"
                      scope="row"
                    >
                      Integraciones a medida y soporte prioritario
                    </th>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      —
                    </td>
                    <td className="p-[8px] text-left [border-top:1px_solid_var(--suite-line)]">
                      Según alcance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <a
              className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mb-[8px] py-[4px]"
              href="/sac/planes"
            >
              Ver todos los detalles{" "}
              <svg
                className="fill-none flex-none h-[16px] w-[16px]"
                aria-hidden="true"
              >
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </details>
        </fieldset>
      </div>
      <div className="plans-product-block mt-[10px] p-[12px]">
        <label className="plans-focus items-center cursor-pointer gap-[10px] grid-cols-[auto_minmax(0px,1fr)_auto]">
          {"\n            "}
          <input
            className="accent-(--suite-teal) cursor-pointer h-[18px] m-0 w-[18px]"
            id="cotizar-complementos"
            type="checkbox"
            aria-controls="complementos-options"
          />
          {"\n            "}
          <span className="plans-focus__name">
            <strong className="text-(--suite-ink)" id="complementos-title">
              Complementos
            </strong>
            <small>Amplia tu experiencia con plataformas increíbles</small>
          </span>
          {"\n            "}
          <span className="plans-focus__price text-end">A cotizar</span>
          {"\n          "}
        </label>
        <fieldset
          className="plans-extra-group m-0 mt-[12px]! min-w-0 p-0 [border:0px]"
          id="complementos-options"
          aria-labelledby="complementos-title"
          disabled
        >
          <div className="plans-addons items-start">
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="agendamiento-de-citas"
                  />
                  {"\n                      "}
                  <span>Agendamiento de citas</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Agendamiento de citas"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Organiza disponibilidad, citas y seguimiento comercial
                  conectado con clientes y responsables.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Agendamiento de citas (abre en una pestaña nueva)"
                  href="/complementos/agendamiento-de-citas"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="e-commerce-crm"
                  />
                  {"\n                      "}
                  <span>E-Commerce CRM</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre E-Commerce CRM"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Catálogo y cotización online conectado con IMPULSA CRM para
                  ventas B2B.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de E-Commerce CRM (abre en una pestaña nueva)"
                  href="/complementos/e-commerce-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="telefonia-crm"
                  />
                  {"\n                      "}
                  <span>Telefonía CRM</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Telefonía CRM"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Llamadas conectadas con clientes, oportunidades, actividades y
                  seguimiento comercial.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Telefonía CRM (abre en una pestaña nueva)"
                  href="/complementos/telefonia-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="pagos-crm"
                  />
                  {"\n                      "}
                  <span>Pagos CRM</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Pagos CRM"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Recibe pagos de cotizaciones y genera links de pago vinculados
                  a las acciones de IMPULSA CRM.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Pagos CRM (abre en una pestaña nueva)"
                  href="/complementos/pagos-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="videollamada-crm"
                  />
                  {"\n                      "}
                  <span>Videollamada CRM</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Videollamada CRM"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Transcripciones y minutas personalizadas para conservar el
                  contexto de reuniones dentro de IMPULSA CRM.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Videollamada CRM (abre en una pestaña nueva)"
                  href="/complementos/videollamada-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="integracion-erp-crm"
                  />
                  {"\n                      "}
                  <span>Integración ERP-CRM</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Integración ERP-CRM"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Conecta clientes, productos e información comercial entre
                  IMPULSA CRM, SAP Business One y otros ERP según el alcance
                  definido.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Integración ERP-CRM (abre en una pestaña nueva)"
                  href="/complementos/integracion-erp-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="llamadas-crm-con-ia"
                  />
                  {"\n                      "}
                  <span>Llamadas CRM con IA</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Llamadas CRM con IA"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Transcribe y resume llamadas comerciales para facilitar su
                  análisis y seguimiento.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Llamadas CRM con IA (abre en una pestaña nueva)"
                  href="/complementos#complemento-llamadas-ia"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="emails-con-ia"
                  />
                  {"\n                      "}
                  <span>Emails con IA</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Emails con IA"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Prepara correos con el contexto de clientes y oportunidades
                  para facilitar el seguimiento comercial.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Emails con IA (abre en una pestaña nueva)"
                  href="/complementos#complemento-emails-ia"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="impulsa-click"
                  />
                  {"\n                      "}
                  <span>IMPULSA Click</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre IMPULSA Click"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Crea campañas de email marketing, segmentaciones y landing
                  pages vinculadas a tu información comercial.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de IMPULSA Click (abre en una pestaña nueva)"
                  href="/click"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="intranet-unidos"
                  />
                  {"\n                      "}
                  <span>Intranet Unidos</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Intranet Unidos"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Centraliza las comunicaciones internas, las aprobaciones y el
                  conocimiento que comparten tus equipos.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Intranet Unidos (abre en una pestaña nueva)"
                  href="/unidos"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  {"\n                      "}
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="complementos[]"
                    defaultValue="api-webhook-mcp"
                  />
                  {"\n                      "}
                  <span>API, Webhook y MCP</span>
                  {"\n                    "}
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre API, Webhook y MCP"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Conecta aplicaciones y automatiza flujos con IMPULSA según el
                  alcance de la integración.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de API, Webhook y MCP (abre en una pestaña nueva)"
                  href="/crm/integraciones"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
          </div>
        </fieldset>
      </div>
      <div className="plans-product-block mt-[10px] p-[12px]">
        <label className="plans-focus items-center cursor-pointer gap-[10px] grid-cols-[auto_minmax(0px,1fr)_auto]">
          {"\n            "}
          <input
            className="accent-(--suite-teal) cursor-pointer h-[18px] m-0 w-[18px]"
            id="cotizar-servicios"
            type="checkbox"
            aria-controls="servicios-options"
          />
          {"\n            "}
          <span className="plans-focus__name">
            <strong className="text-(--suite-ink)" id="servicios-title">
              Servicios adicionales
            </strong>
            <small>Consultoría, acompañamiento y diagnóstico comercial</small>
          </span>
          {"\n            "}
          <span className="plans-focus__price text-end">A cotizar</span>
          {"\n          "}
        </label>
        <fieldset
          className="plans-extra-group m-0 mt-[12px]! min-w-0 p-0 [border:0px]"
          id="servicios-options"
          aria-labelledby="servicios-title"
          disabled
        >
          <div className="plans-addons items-start">
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    aria-controls="consultoria-horas"
                  />{" "}
                  Horas mensuales de consultoría
                </label>
              </h3>
              <fieldset
                className="plans-hours m-0 min-w-0 p-0 [border:0px]"
                id="consultoria-horas"
                disabled
              >
                <label className="plans-number text-(--plans-text) text-[0.87rem] font-semibold gap-[6px] max-w-[210px]">
                  {"\n                    "}
                  <span>Horas por mes</span>
                  {"\n                    "}
                  <input
                    className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c9dcdf] rounded-[8px] text-(--suite-ink) py-[8px] px-[10px] w-full [font:inherit]"
                    type="number"
                    name="horas_crm"
                    min="2"
                    max="744"
                    step="2"
                    defaultValue="2"
                    required
                  />
                  {"\n                  "}
                </label>
              </fieldset>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre las horas de consultoría"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Reserva horas para configurar embudos, ajustar reportes o
                  revisar automatizaciones.
                </p>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="consultor"
                    defaultValue="1"
                  />{" "}
                  Consultor CRM dedicado
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre el Consultor CRM dedicado"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Incorpora un especialista que acompañe al equipo en sus
                  prioridades, indicadores y seguimiento comercial.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle del Consultor CRM dedicado (abre en una pestaña nueva)"
                  href="/complementos/consultor-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
            <article className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                <label className="plans-check items-center cursor-pointer font-semibold gap-[6px] [font-size:inherit]">
                  <input
                    className="accent-(--suite-teal) flex-none m-0"
                    type="checkbox"
                    name="avanza"
                    defaultValue="1"
                  />{" "}
                  Metodología AVANZA
                </label>
              </h3>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Metodología AVANZA"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Evalúa la madurez de tus procesos comerciales, identifica
                  brechas y prioriza mejoras.
                </p>
                <a
                  className="plans-link items-center text-[0.86rem] font-bold gap-[6px] mt-[4px] py-[4px]"
                  aria-label="Ver detalle de Metodología AVANZA (abre en una pestaña nueva)"
                  href="/metodologia-avanza"
                  rel="noopener"
                  target="_blank"
                >
                  Ver detalle{" "}
                  <svg
                    className="fill-none flex-none h-[16px] w-[16px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </details>
            </article>
          </div>
        </fieldset>
      </div>
      <div className="plans-product-block mt-[10px] p-[12px]">
        <label className="plans-focus items-center cursor-pointer gap-[10px] grid-cols-[auto_minmax(0px,1fr)_auto]">
          {"\n            "}
          <input
            className="accent-(--suite-teal) cursor-pointer h-[18px] m-0 w-[18px]"
            id="cotizar-agentes"
            type="checkbox"
            aria-controls="agentes-options"
          />
          {"\n            "}
          <span className="plans-focus__name">
            <strong className="text-(--suite-ink)" id="agentes-title">
              Agentes de IA
            </strong>
            <small>El ejecutivo comercial que nunca duerme</small>
          </span>
          {"\n            "}
          <span className="plans-focus__price text-end">A cotizar</span>
          {"\n          "}
        </label>
        <fieldset
          className="plans-extra-group m-0 mt-[12px]! min-w-0 p-0 [border:0px]"
          id="agentes-options"
          aria-labelledby="agentes-title"
          disabled
        >
          <p className="plans-note">
            Indica el volumen mensual de cada agente que quieras cotizar. Deja
            en 0 los demás.
          </p>
          <div className="plans-agent-grid mb-[6px]">
            <div className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                Prospectos
              </h3>
              <label className="plans-number text-(--plans-text) text-[0.87rem] font-semibold gap-[6px] max-w-[210px]">
                {"\n                    "}
                <span>Gestiones al mes</span>
                {"\n                    "}
                <input
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c9dcdf] rounded-[8px] text-(--suite-ink) py-[8px] px-[10px] w-full [font:inherit]"
                  type="number"
                  name="volumen_prospects"
                  min="0"
                  max="1000000"
                  step="50"
                  defaultValue="0"
                  aria-label="Prospectos al mes"
                />
                {"\n                  "}
              </label>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Prospectos"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Primera atención, calificación y derivación.
                </p>
              </details>
            </div>
            <div className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                Oportunidades
              </h3>
              <label className="plans-number text-(--plans-text) text-[0.87rem] font-semibold gap-[6px] max-w-[210px]">
                {"\n                    "}
                <span>Gestiones al mes</span>
                {"\n                    "}
                <input
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c9dcdf] rounded-[8px] text-(--suite-ink) py-[8px] px-[10px] w-full [font:inherit]"
                  type="number"
                  name="volumen_opportunities"
                  min="0"
                  max="1000000"
                  step="50"
                  defaultValue="0"
                  aria-label="Oportunidades al mes"
                />
                {"\n                  "}
              </label>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Oportunidades"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Seguimiento de negocios y próximos pasos.
                </p>
              </details>
            </div>
            <div className="plans-addon items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) flex-col gap-[7px] p-[10px]">
              <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
                Posventa
              </h3>
              <label className="plans-number text-(--plans-text) text-[0.87rem] font-semibold gap-[6px] max-w-[210px]">
                {"\n                    "}
                <span>Gestiones al mes</span>
                {"\n                    "}
                <input
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c9dcdf] rounded-[8px] text-(--suite-ink) py-[8px] px-[10px] w-full [font:inherit]"
                  type="number"
                  name="volumen_after_sales"
                  min="0"
                  max="1000000"
                  step="50"
                  defaultValue="0"
                  aria-label="Posventa al mes"
                />
                {"\n                  "}
              </label>
              <details>
                <summary
                  className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold [padding-block:0px_4px]"
                  aria-label="Ver más sobre Posventa"
                >
                  Ver más
                </summary>
                <p className="text-(--plans-muted) flex-1 text-[0.9rem] leading-normal">
                  Atención de solicitudes después de la compra.
                </p>
              </details>
            </div>
          </div>
          <details>
            <summary className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold py-[8px]">
              Cómo se cotizan los agentes
            </summary>
            <p className="plans-note">
              Las gestiones se cotizan según volumen y alcance. Los mensajes IA
              incluidos en SAC se expresan por separado.
            </p>
            <a
              className="plans-link items-center text-[0.86rem] font-bold gap-[6px] py-[4px]"
              href="/sac/ia"
            >
              Conocer los agentes de IA{" "}
              <svg
                className="fill-none flex-none h-[16px] w-[16px]"
                aria-hidden="true"
              >
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </details>
        </fieldset>
      </div>
    </section>
  );
}

function ImportedAsideTuCotizaciN() {
  return (
    <aside
      className="plans-summary bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) rounded-[17px] [box-shadow:rgba(7,66,73,0.35)_0px_12px_28px_-20px] min-w-0 p-[clamp(15px,2.4vw,25px)] top-[92px] [border:1px_solid_var(--suite-line)]"
      aria-labelledby="resumen-title"
    >
      <h2
        className="tracking-[-0.035em] [font:700_1.25rem/1.2_Poppins,Arial,sans-serif]"
        id="resumen-title"
      >
        Tu cotización
      </h2>
      <fieldset className="plans-periods m-0 mb-[14px]! min-w-0 p-0 [border:0px]">
        <legend className="text-(--plans-text) text-[0.85rem] font-bold mb-[5px]">
          Modalidad de pago
        </legend>
        <div className="plans-periods__options bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--plans-surface) rounded-[10px] flex-wrap gap-[4px] p-[4px]">
          <label className="min-w-0 relative">
            {"\n                "}
            <input
              className="h-px absolute w-px [clip-path:inset(50%)]"
              type="radio"
              name="periodo"
              defaultValue="monthly"
            />
            {"\n                "}
            <span className="cursor-pointer py-[7px] px-[6px]">Mensual</span>
            {"\n              "}
          </label>
          <label className="min-w-0 relative">
            {"\n                "}
            <input
              className="h-px absolute w-px [clip-path:inset(50%)]"
              type="radio"
              name="periodo"
              defaultValue="semiannual"
            />
            {"\n                "}
            <span className="cursor-pointer py-[7px] px-[6px]">
              Semestral <b>−7%</b>
            </span>
            {"\n              "}
          </label>
          <label className="min-w-0 relative">
            {"\n                "}
            <input
              className="h-px absolute w-px [clip-path:inset(50%)]"
              type="radio"
              name="periodo"
              defaultValue="annual"
              defaultChecked
            />
            {"\n                "}
            <span className="cursor-pointer py-[7px] px-[6px]">
              Anual <b>−15%</b>
            </span>
            {"\n              "}
          </label>
        </div>
      </fieldset>
      <p className="plans-note">
        Agrega un plan, complemento, servicio o agente para solicitar una
        propuesta.
      </p>
      <div>
        <div
          className="plans-summary__subtotal"
          aria-live="polite"
          aria-atomic="true"
        >
          <div data-subtotal="" hidden>
            <span>Subtotal de plataforma</span>
            <strong data-monthly-total="">USD 0 al mes</strong>
            <small>Con pago anual</small>
          </div>
          <p className="plans-note" hidden>
            5% adicional por combinar CRM y SAC sujeto al precio de la
            propuesta.
          </p>
          <p className="plans-note" data-quote-status="" hidden />
        </div>
        <details hidden>
          <summary className="text-(--suite-deep) cursor-pointer text-[0.88rem] font-bold py-[8px]">
            Ver desglose
          </summary>
          <ul className="plans-summary__lines list-none m-0 p-0" />
        </details>
        <div
          className="plans-summary__pending mt-[10px] pt-[10px] [border-top:1px_solid_rgb(215,232,232)]"
          hidden
        >
          <h3 className="text-(--suite-ink) tracking-[0px] [font:600_0.96rem/1.35_Poppins,Arial,sans-serif]">
            Por cotizar
          </h3>
          <ul className="list-none m-0 p-0" />
        </div>
      </div>
      <button
        className="button cursor-pointer mt-[15px] w-full"
        type="submit"
        hidden
      >
        Solicitar propuesta{" "}
        <svg aria-hidden="true">
          <use {...({ href: "#s-arrow" } as any)} />
        </svg>
      </button>
      <details className="plans-conditions mt-[6px]">
        <summary className="text-(--plans-muted) cursor-pointer text-[0.88rem] font-semibold py-[8px]">
          Condiciones del precio
        </summary>
        <p className="plans-note">
          Valores referenciales en USD. El descuento por modalidad de pago se
          aplica al precio base y a los usuarios adicionales. Al combinar CRM y
          SAC, se aplica un 5% adicional al servicio de menor precio, después
          del descuento por modalidad de pago. Los costos variables de Meta,
          cuando correspondan, se revisan en la propuesta.
        </p>
      </details>
    </aside>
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
                className="max-h-[30px] max-w-[52px] object-contain"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="pl-[9px]">
                Meta
                <br />
                <small className="font-normal">Business Partner</small>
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
            <span className="footer-legal-links block my-[9px] mx-0">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e36-3330-7158-aa32-9a50b6548491"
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
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
              <svg
                className="fill-current h-[16px] w-[16px]"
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

function usePlansCalculator() {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>(".plans-form");
    if (!form) return;
    const money = (cents: number) =>
      "USD " +
      new Intl.NumberFormat("es-CL", {
        minimumFractionDigits: cents % 100 ? 2 : 0,
        maximumFractionDigits: 2,
      }).format(cents / 100);
    const setText = (selector: string, text: string) => {
      const node = form.querySelector<HTMLElement>(selector);
      if (node) node.textContent = text;
    };
    const setHidden = (selector: string, hidden: boolean) => {
      const node = form.querySelector<HTMLElement>(selector);
      if (node) node.hidden = hidden;
    };
    const addLine = (list: Element | null, title: string, detail = "") => {
      if (!list) return;
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = title;
      li.append(strong);
      if (detail) {
        const span = document.createElement("span");
        span.textContent = detail;
        li.append(span);
      }
      list.append(li);
    };
    const render = () => {
      const period =
        form.querySelector<HTMLInputElement>('[name="periodo"]:checked')
          ?.value ?? "annual";
      const discount =
        period === "annual" ? 0.15 : period === "semiannual" ? 0.07 : 0;
      const totals: number[] = [];
      const names: string[] = [];
      let activeCount = 0;
      let invalidUsers = false;
      const summary = form.querySelector(".plans-summary__lines");
      summary?.replaceChildren();
      const pending = form.querySelector(".plans-summary__pending ul");
      pending?.replaceChildren();
      for (const key of ["crm", "sac"]) {
        const block = form.querySelector<HTMLFieldSetElement>(
          `[data-product="${key}"]`,
        );
        const checked =
          form.querySelector<HTMLInputElement>(`#cotizar-${key}`)?.checked ??
          false;
        if (!block) continue;
        block.disabled = !checked;
        const plan =
          block.querySelector<HTMLInputElement>('input[type="radio"]:checked')
            ?.value ?? "essential";
        const usersField = block.querySelector<HTMLInputElement>(
          `[name="usuarios_${key}"]`,
        );
        const includedUsers = key === "crm" ? 5 : 3;
        const fixed = plan !== "advanced";
        if (usersField) {
          usersField.min = String(fixed ? includedUsers : 1);
          if (
            usersField.value &&
            usersField.valueAsNumber < Number(usersField.min)
          )
            usersField.value = usersField.min;
        }
        const users =
          usersField?.validity.valid &&
          Number.isSafeInteger(usersField.valueAsNumber)
            ? usersField.valueAsNumber
            : 0;
        const base =
          key === "crm"
            ? plan === "pro"
              ? 390
              : 190
            : plan === "professional"
              ? 150
              : 95;
        const extra =
          key === "crm"
            ? plan === "pro"
              ? 39
              : 29
            : plan === "professional"
              ? 20
              : 15;
        const productName = key === "crm" ? "IMPULSA CRM" : "IMPULSA SAC";
        const planName =
          plan === "essential"
            ? "Esencial"
            : plan === "pro"
              ? "Pro"
              : plan === "professional"
                ? "Profesional"
                : "Avanzado";
        const entry = block
          .closest(".plans-product-block")
          ?.querySelector(".plans-focus__price b");
        if (entry)
          entry.textContent = money(
            Math.round((key === "crm" ? 190 : 95) * (1 - discount) * 100),
          );
        block
          .querySelectorAll<HTMLInputElement>('input[type="radio"]')
          .forEach((input) => {
            const price = input
              .closest(".plans-choice")
              ?.querySelector(".plans-plan__price b");
            const amount =
              key === "crm"
                ? input.value === "pro"
                  ? 390
                  : 190
                : input.value === "professional"
                  ? 150
                  : 95;
            if (price)
              price.textContent = money(
                Math.round(amount * (1 - discount) * 100),
              );
          });
        if (!checked) continue;
        activeCount++;
        invalidUsers ||= !users;
        if (!fixed) {
          addLine(
            pending,
            `${productName} · ${planName}`,
            `${users || ""} usuarios estimados`,
          );
          continue;
        }
        if (!users) continue;
        const total = monthlyPlanCents(
          { basePrice: base, extraPrice: extra, includedUsers, users },
          discount,
        );
        totals.push(total);
        names.push(productName);
        addLine(
          summary,
          `${productName} · ${planName} · ${money(total)} al mes`,
          `${money(Math.round(base * (1 - discount) * 100))} de base con ${includedUsers} usuarios incluidos · ${Math.max(0, users - includedUsers)} usuarios adicionales`,
        );
      }
      for (const toggle of form.querySelectorAll<HTMLInputElement>(
        'input[type="checkbox"][aria-controls]',
      )) {
        if (
          !toggle.id.startsWith("cotizar-") &&
          toggle.getAttribute("aria-controls") !== "consultoria-horas"
        )
          continue;
        const options = form.querySelector<HTMLFieldSetElement>(
          `[id="${toggle.getAttribute("aria-controls")}"]`,
        );
        if (options) options.disabled = !toggle.checked;
      }
      for (const input of form.querySelectorAll<HTMLInputElement>(
        '#complementos-options input:checked:not(:disabled), #servicios-options input[type="checkbox"][name]:checked:not(:disabled)',
      )) {
        const title = input.labels?.[0]?.textContent?.trim() ?? input.value;
        addLine(pending, title);
      }
      for (const input of form.querySelectorAll<HTMLInputElement>(
        '[name="horas_crm"]:not(:disabled), [name^="volumen_"]:not(:disabled)',
      )) {
        if (input.validity.valid && input.valueAsNumber > 0)
          addLine(
            pending,
            input.closest(".plans-addon")?.querySelector("h3")?.textContent ??
              "Horas de consultoría",
            input.value +
              (input.name === "horas_crm" ? " h al mes" : " al mes"),
          );
      }
      const bundle = activeCount === 2 && totals.length === 2 && !invalidUsers;
      const total = bundleTotalCents(totals, bundle);
      const note = form.querySelector<HTMLElement>(
        ".plans-summary__subtotal .plans-note:not([data-quote-status])",
      );
      if (note) {
        note.hidden = activeCount !== 2 || invalidUsers;
        const cheaperIndex =
          totals[0] !== undefined &&
          totals[1] !== undefined &&
          totals[0] <= totals[1]
            ? 0
            : 1;
        note.textContent = bundle
          ? `5% adicional por combinar CRM y SAC aplicado a ${names[cheaperIndex]}.`
          : "5% adicional por combinar CRM y SAC sujeto al precio de la propuesta.";
      }
      if (bundle)
        addLine(
          summary,
          `Descuento en ${names[totals[0]! <= totals[1]! ? 0 : 1]} · −${money(Math.round(Math.min(...totals) * 0.05))} al mes`,
          "5% adicional por combinar CRM y SAC",
        );
      const hasPending = !!pending?.children.length;
      const selected = activeCount > 0 || hasPending;
      setHidden(".plans-summary > .plans-note", selected);
      setHidden('.plans-summary button[type="submit"]', !selected);
      setHidden(
        ".plans-summary details:not(.plans-conditions)",
        !summary?.children.length,
      );
      setHidden(".plans-summary__pending", !hasPending);
      setHidden("[data-subtotal]", totals.length === 0 || invalidUsers);
      setText(
        "[data-subtotal] span",
        hasPending
          ? "Subtotal de planes con precio publicado"
          : "Subtotal de plataforma",
      );
      setText("[data-monthly-total]", money(total) + " al mes");
      setText(
        "[data-subtotal] small",
        period === "annual"
          ? "Con pago anual"
          : period === "semiannual"
            ? "Con pago semestral"
            : "Con pago mensual",
      );
      setText(
        "[data-quote-status]",
        invalidUsers
          ? "Indica una cantidad válida de usuarios."
          : selected && !totals.length
            ? "Precio según propuesta"
            : "",
      );
      setHidden(
        "[data-quote-status]",
        !invalidUsers && (!selected || totals.length > 0),
      );
    };
    form.addEventListener("change", render);
    form.addEventListener("input", render);
    window.addEventListener("pageshow", render);
    render();
    return () => {
      form.removeEventListener("change", render);
      form.removeEventListener("input", render);
      window.removeEventListener("pageshow", render);
    };
  }, []);
}
