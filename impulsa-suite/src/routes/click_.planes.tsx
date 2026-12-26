import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/click.planes.css?raw";

export const Route = createFileRoute("/click_/planes")({
  head: () => ({
    meta: [
      { title: "Planes de IMPULSA Click | Desde USD 100 al mes" },
      {
        name: "description",
        content: "Planes de IMPULSA Click | Desde USD 100 al mes",
      },
      {
        property: "og:title",
        content: "Planes de IMPULSA Click | Desde USD 100 al mes",
      },
      {
        property: "og:description",
        content: "Planes de IMPULSA Click | Desde USD 100 al mes",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "click-page" },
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
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![menuRoot0.current, menuRoot1.current].some((root) =>
          root?.contains(event.target as Node),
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
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}'
        }
      </style>
      <svg className="h-0 overflow-hidden absolute w-0" aria-hidden="true">
        <defs>
          <symbol id="c-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </symbol>
          <symbol id="c-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="c-chart" viewBox="0 0 24 24">
            <path d="M4 20V4m0 16h17M8 15l3-4 3 2 5-7" />
          </symbol>
          <symbol id="c-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-11a3 3 0 1 0 0-6m2 17v-2a6 6 0 0 0-3-5.2" />
          </symbol>
          <symbol id="c-copy" viewBox="0 0 24 24">
            <rect x="8" y="8" width="12" height="12" rx="2" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </symbol>
          <symbol id="c-flask" viewBox="0 0 24 24">
            <path d="M9 3h6m-1 0v6l5.4 8.7A2.1 2.1 0 0 1 17.6 21H6.4a2.1 2.1 0 0 1-1.8-3.3L10 9V3" />
            <path d="M8 15h8" />
          </symbol>
          <symbol id="c-page" viewBox="0 0 24 24">
            <path d="M6 3h8l4 4v14H6z" />
            <path d="M14 3v5h5M9 13h6m-6 4h5" />
          </symbol>
          <symbol id="c-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
          <symbol id="c-link" viewBox="0 0 24 24">
            <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" />
          </symbol>
          <symbol id="c-check" viewBox="0 0 24 24">
            <path d="m5 12 4.2 4L19 6" />
          </symbol>
          <symbol id="c-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
          <symbol id="c-close" viewBox="0 0 24 24">
            <path d="m6 6 12 12M18 6 6 18" />
          </symbol>
        </defs>
      </svg>
      <header
        className={
          mobileMenuOpen ? "click-header is-menu-open" : "click-header"
        }
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="clickHeader"
        data-site-import-scroll-header={
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":648},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="click-shell click-header__inner">
          <a
            className="click-brand"
            aria-label="IMPULSA Click, inicio"
            href="/click"
          >
            <img
              className="click-brand__logo"
              width={200}
              height={47}
              src="/site-assets/cefcac03ce4fab51.png"
              alt="IMPULSA Click"
            />
          </a>
          <nav
            className="click-nav"
            id="clickNav"
            aria-label="Navegación principal"
          >
            <a href="/">Inicio</a>
            <a href="/click">Click</a>
            <a href="/click/funcionalidades">Producto</a>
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
                aria-controls="clickSolutionsMenu"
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
                id="clickSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="281"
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
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e3b-1e18-79be-a1e2-8c6d0c5e25b9"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a className="click-nav__mobile-cta" href="#contacto">
              Agenda tu demo
            </a>
          </nav>
          <div className="click-header__actions">
            <a className="click-button click-button--small" href="#contacto">
              Agenda tu demo
            </a>
            <button
              className="click-menu"
              id="clickMenu"
              type="button"
              aria-label="Abrir menú"
              aria-controls="clickNav"
              aria-expanded={mobileMenuOpen}
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <svg>
                <use {...({ href: "#c-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main>
        <ImportedSectionUnaSoluciNDe />
        <ImportedSectionComienzaDesdeUSD100 />
        <ImportedSectionConstruyeLaSoluciN />
        <ImportedSectionAmplAIMPULSAClick />
        <ImportedSectionElAcompaAmientoSe />
        <section className="click-pricing-summary">
          <div className="click-shell">
            <h2 className="text-(--click-ink) text-center [font:700_2.1rem_Poppins]">
              Resumen de configuración
            </h2>
            <dl className="rounded-[15px] m-auto max-w-[850px] overflow-hidden [border:1px_solid_var(--click-line)]">
              <div className="grid py-[14px] px-[20px] [border-bottom:1px_solid_var(--click-line)] [@media(max-width:560px)]:gap-[4px]">
                <dt className="text-(--click-ink) font-bold">Precio inicial</dt>
                <dd className="text-(--click-primary-dark) font-semibold m-0">
                  Desde USD 100 al mes
                </dd>
              </div>
              <div className="grid py-[14px] px-[20px] [border-bottom:1px_solid_var(--click-line)] [@media(max-width:560px)]:gap-[4px]">
                <dt className="text-(--click-ink) font-bold">Capacidades</dt>
                <dd className="text-(--click-primary-dark) font-semibold m-0">
                  Según configuración
                </dd>
              </div>
              <div className="grid py-[14px] px-[20px] [border-bottom:1px_solid_var(--click-line)] [@media(max-width:560px)]:gap-[4px]">
                <dt className="text-(--click-ink) font-bold">
                  Volumen de contactos y envíos
                </dt>
                <dd className="text-(--click-primary-dark) font-semibold m-0">
                  Según volumen
                </dd>
              </div>
              <div className="grid py-[14px] px-[20px] [border-bottom:1px_solid_var(--click-line)] [@media(max-width:560px)]:gap-[4px]">
                <dt className="text-(--click-ink) font-bold">
                  Nivel de servicio
                </dt>
                <dd className="text-(--click-primary-dark) font-semibold m-0">
                  Según propuesta
                </dd>
              </div>
              <div className="grid py-[14px] px-[20px] [border-bottom:1px_solid_var(--click-line)] [@media(max-width:560px)]:gap-[4px]">
                <dt className="text-(--click-ink) font-bold">Integraciones</dt>
                <dd className="text-(--click-primary-dark) font-semibold m-0">
                  Cotización personalizada
                </dd>
              </div>
              <div className="grid py-[14px] px-[20px] [border:0px] [@media(max-width:560px)]:gap-[4px]">
                <dt className="text-(--click-ink) font-bold">
                  Desarrollos a medida
                </dt>
                <dd className="text-(--click-primary-dark) font-semibold m-0">
                  Cotización personalizada
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="click-final-cta bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffaf2] py-[clamp(76px,10vw,125px)] px-0">
          <div className="click-shell max-w-[790px] text-center">
            <span className="click-eyebrow items-center inline-flex gap-[9px] justify-center tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase">
              Conversemos
            </span>
            <h2>
              Construyamos una solución de marketing para{" "}
              <span>tu operación</span>.
            </h2>
            <p className="max-w-[635px]">
              Cuéntanos qué campañas, audiencias y nivel de acompañamiento
              necesita tu empresa. Prepararemos una propuesta acorde con su
              operación.
            </p>
            <div className="click-actions flex flex-wrap gap-[12px] mt-[29px]">
              <a
                className="click-button [@media(max-width:390px)]:flex-1"
                href="/contacto"
              >
                Solicitar propuesta{" "}
                <svg>
                  <use {...({ href: "#c-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="click-button click-button--secondary [@media(max-width:390px)]:flex-1"
                href="/click/funcionalidades"
              >
                Conocer funcionalidades
              </a>
            </div>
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
        id="batBeacon716653142146"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon804217216948"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionUnaSoluciNDe() {
  return (
    <section className="click-plans-hero [background:radial-gradient(circle_at_78%_24%,rgb(255,227,174),transparent_30%),rgb(255,250,242)]">
      <div className="click-shell click-plans-hero__grid items-center grid gap-[70px]">
        <div>
          <span className="click-eyebrow items-center inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase">
            Planes · IMPULSA Click
          </span>
          <h1 className="text-(--click-ink) tracking-tighter [font:700_clamp(2.2rem,4vw,3.6rem)/1.12_Poppins]">
            Una solución de marketing{" "}
            <span className="bg-clip-text">adaptada a tu operación</span>.
          </h1>
          <p>
            Configura las capacidades de campañas, captación, analítica y
            seguimiento que necesita tu empresa, de acuerdo con el volumen y
            nivel de servicio requerido.
          </p>
          <div className="click-actions flex flex-wrap gap-[12px] mt-[29px]">
            <a
              className="click-button [@media(max-width:390px)]:flex-1"
              href="#configuracion"
            >
              Configurar mi solución{" "}
              <svg>
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="click-button click-button--secondary [@media(max-width:390px)]:flex-1"
              href="/click/funcionalidades"
            >
              Conocer funcionalidades
            </a>
          </div>
        </div>
        <div
          className="click-plan-map aspect-square rounded-[50%] grid m-auto place-items-center relative [border:1px_dashed_var(--click-primary-muted)] [@media(max-width:900px)]:max-w-[380px]"
          role="img"
          aria-label="Ilustración de capacidades configurables de IMPULSA Click"
        >
          <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-grad) rounded-[50%] p-[29px] text-center">
            IMPULSA <span className="block">Click</span>
          </b>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] text-(--click-primary-dark) left-[8%] absolute top-[8%] [border:1px_solid_var(--click-primary-muted)]">
            Campañas de email
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] text-(--click-primary-dark) absolute right-1/4 top-[4%] [border:1px_solid_var(--click-primary-muted)]">
            Plantillas
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] text-(--click-primary-dark) absolute right-[-4%] top-[28%] [border:1px_solid_var(--click-primary-muted)]">
            Landing pages
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] bottom-[12%] text-(--click-primary-dark) absolute right-[2%] [border:1px_solid_var(--click-primary-muted)]">
            Contactos
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] bottom-[4%] text-(--click-primary-dark) left-[28%] absolute [border:1px_solid_var(--click-primary-muted)]">
            Pruebas A/B
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] text-(--click-primary-dark) left-[-8%] absolute top-[48%] [border:1px_solid_var(--click-primary-muted)]">
            Analítica
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] bottom-[27%] text-(--click-primary-dark) left-[-5%] absolute [border:1px_solid_var(--click-primary-muted)]">
            Timeline
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] text-(--click-primary-dark) absolute right-[-6%] top-[62%] [border:1px_solid_var(--click-primary-muted)]">
            Integración CRM
          </i>
          <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] text-(--click-primary-dark) left-[-5%] absolute top-[21%] [border:1px_solid_var(--click-primary-muted)]">
            Servicio
          </i>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionComienzaDesdeUSD100() {
  return (
    <section className="click-pricing-config" id="configuracion">
      <div className="click-shell">
        <header className="mt-auto mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="click-eyebrow items-center inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase">
            Configuración flexible
          </span>
          <h2 className="text-(--click-ink) tracking-tighter [font:700_clamp(2.2rem,4vw,3.6rem)/1.12_Poppins]">
            Comienza desde <span className="bg-clip-text">USD 100 al mes</span>.
          </h2>
          <p className="text-[1.05rem]">
            El valor final se define según las capacidades incorporadas, el
            volumen de operación y el nivel de servicio requerido.
          </p>
        </header>
        <div className="click-pricing-config__grid items-center grid gap-[70px]">
          <article className="click-pricing-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] [box-shadow:var(--click-shadow)] [border:1px_solid_var(--click-primary-muted)]">
            <span className="uppercase">Plataforma configurable</span>
            <h3 className="text-(--click-ink) text-[1.5rem] my-[8px] mx-0">
              IMPULSA Click
            </h3>
            <div className="click-price">
              <small className="block not-italic">Desde</small>
              <b className="block">USD 100</b>
              <em className="block not-italic">al mes</em>
            </div>
            <p>
              La propuesta se configura de acuerdo con las herramientas que
              necesita tu equipo, la cantidad de contactos, el volumen de envíos
              y el acompañamiento requerido.
            </p>
            <a className="click-button" href="/contacto">
              Solicitar propuesta{" "}
              <svg>
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="click-plan-link text-center [font:700_0.82rem_Poppins]"
              href="/contacto"
            >
              Agendar demostración
            </a>
            <div className="click-price-points grid gap-[8px] my-[22px] mx-0 pt-[18px] [border-top:1px_solid_var(--click-line)]">
              <span className="text-[0.83rem] pl-[20px]">Plataforma base</span>
              <span className="text-[0.83rem] pl-[20px]">
                Capacidades según configuración
              </span>
              <span className="text-[0.83rem] pl-[20px]">
                Volumen según operación
              </span>
              <span className="text-[0.83rem] pl-[20px]">
                Nivel de servicio según propuesta
              </span>
            </div>
            <small className="text-[0.72rem]">
              El precio desde USD 100 al mes corresponde a una configuración
              inicial. Las funcionalidades, contactos, envíos, integraciones,
              servicios y condiciones definitivas se detallan en la propuesta
              comercial.
            </small>
          </article>
          <aside className="click-plan-process p-[28px]">
            <h3 className="text-(--click-ink) text-[1.45rem]">
              ¿Cómo se configura tu plan?
            </h3>
            <ol className="list-none p-0">
              <li className="my-[17px] mx-0 pl-[18px] [border-left:2px_solid_var(--click-primary-muted)]">
                <b>1. Definimos las capacidades</b>
                <p className="text-[0.86rem] my-[5px] mx-0">
                  Seleccionamos las herramientas de campañas, captación,
                  analítica y seguimiento que necesita tu equipo.
                </p>
              </li>
              <li className="my-[17px] mx-0 pl-[18px] [border-left:2px_solid_var(--click-primary-muted)]">
                <b>2. Revisamos el volumen</b>
                <p className="text-[0.86rem] my-[5px] mx-0">
                  Evaluamos la cantidad de contactos, campañas y envíos de
                  acuerdo con la operación esperada.
                </p>
              </li>
              <li className="my-[17px] mx-0 pl-[18px] [border-left:2px_solid_var(--click-primary-muted)]">
                <b>3. Configuramos la solución</b>
                <p className="text-[0.86rem] my-[5px] mx-0">
                  Preparamos audiencias, plantillas, dominios, permisos e
                  integraciones según el alcance definido.
                </p>
              </li>
              <li className="my-[17px] mx-0 pl-[18px] [border-left:2px_solid_var(--click-primary-muted)]">
                <b>4. Acordamos el servicio</b>
                <p className="text-[0.86rem] my-[5px] mx-0">
                  Definimos la puesta en marcha, capacitación, soporte y
                  acompañamiento requerido.
                </p>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConstruyeLaSoluciN() {
  return (
    <section className="click-plan-capabilities bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff9ef]">
      <div className="click-shell">
        <header className="mt-auto mr-auto mb-[42px] ml-auto max-w-[760px] text-center">
          <span className="click-eyebrow items-center inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase">
            Capacidades disponibles según configuración
          </span>
          <h2 className="text-(--click-ink) tracking-tighter [font:700_clamp(2.2rem,4vw,3.6rem)/1.12_Poppins]">
            Construye la solución que necesita tu equipo.
          </h2>
        </header>
        <div className="grid gap-[15px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">
              Campañas y contenidos
            </h3>
            <p className="text-[0.85rem]">
              Email marketing · Plantillas · Duplicación · Programación · IA
              para contenidos.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">
              Captación y audiencias
            </h3>
            <p className="text-[0.85rem]">
              Contactos · Segmentación · Landing pages · Formularios ·
              Importación de bases.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">
              Optimización y analítica
            </h3>
            <p className="text-[0.85rem]">
              Dashboard · Estadísticas · Pruebas A/B · Comparación de
              resultados.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">
              Visión del cliente
            </h3>
            <p className="text-[0.85rem]">
              Timeline · Historial por contacto · Interacciones · Integración
              con IMPULSA CRM.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAmplAIMPULSAClick() {
  return (
    <section className="click-complements" id="complementos">
      <div className="click-shell">
        <header className="mt-auto mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="click-eyebrow items-center inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase">
            Complementos
          </span>
          <h2 className="text-(--click-ink) tracking-tighter [font:700_clamp(2.2rem,4vw,3.6rem)/1.12_Poppins]">
            Amplía IMPULSA Click según tu estrategia de marketing.
          </h2>
          <p className="text-[1.05rem]">
            Agrega capacidades especializadas y configura una solución alineada
            con tus campañas, audiencias y procesos comerciales.
          </p>
        </header>
        <div className="click-complement-grid grid gap-[15px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Landing pages
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Crea páginas específicas para campañas, captación de contactos y
              comunicaciones comerciales.
            </p>
            <b className="mt-auto pt-[12px] uppercase">Según configuración</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Pruebas A/B
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Compara variantes de asuntos, contenidos o llamados a la acción
              para mejorar tus decisiones.
            </p>
            <b className="mt-auto pt-[12px] uppercase">
              Disponible según alcance
            </b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Inteligencia artificial
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Utiliza inteligencia artificial para apoyar la creación y mejora
              de contenidos de campañas y landing pages.
            </p>
            <b className="mt-auto pt-[12px] uppercase">
              Según capacidad contratada
            </b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Formularios y captación
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Capta contactos mediante formularios conectados con tus campañas y
              páginas.
            </p>
            <b className="mt-auto pt-[12px] uppercase">Según configuración</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Segmentación avanzada
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Organiza audiencias utilizando la información disponible de
              contactos y clientes.
            </p>
            <b className="mt-auto pt-[12px] uppercase">Según alcance</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Timeline del cliente
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Consulta campañas, aperturas, clics y otras interacciones dentro
              del historial de cada contacto.
            </p>
            <b className="mt-auto pt-[12px] uppercase">Según configuración</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Integración con IMPULSA CRM
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Conecta la actividad de marketing con la información y el
              seguimiento comercial de cada cliente. IMPULSA CRM se contrata por
              separado.
            </p>
            <b className="mt-auto pt-[12px] uppercase">Según propuesta</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] flex flex-col min-h-[230px] p-[21px] [border:1px_solid_var(--click-line)]">
            <i className="text-(--click-primary) not-italic">✦</i>
            <h3 className="text-(--click-ink) text-[1rem] mt-[13px] mr-0 mb-[7px] ml-0">
              Integraciones y desarrollos
            </h3>
            <p className="text-[0.81rem] leading-[1.55]">
              Conecta Click con procesos y sistemas de acuerdo con la
              factibilidad y alcance del proyecto.
            </p>
            <b className="mt-auto pt-[12px] uppercase">
              Cotización personalizada
            </b>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElAcompaAmientoSe() {
  return (
    <section className="click-service-level bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff4df]">
      <div className="click-shell">
        <header className="mt-auto mr-auto mb-[42px] ml-auto max-w-[720px] text-center">
          <span className="click-eyebrow items-center inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase">
            Nivel de servicio
          </span>
          <h2 className="text-(--click-ink) tracking-tighter [font:700_clamp(2.2rem,4vw,3.6rem)/1.12_Poppins]">
            El acompañamiento se adapta a tu operación de marketing.
          </h2>
        </header>
        <div className="grid gap-[15px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">Puesta en marcha</h3>
            <p className="text-[0.85rem]">
              Configuración inicial, audiencias, plantillas, dominios, permisos
              y capacitación según alcance.
            </p>
            <b className="uppercase">Definido en la propuesta</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">
              Soporte y acompañamiento
            </h3>
            <p className="text-[0.85rem]">
              Asistencia funcional, guía para administradores y acompañamiento
              según el servicio requerido.
            </p>
            <b className="uppercase">Definido en la propuesta</b>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[13px] p-[23px] [border:1px_solid_var(--click-line)]">
            <h3 className="text-(--click-ink) text-[1rem]">
              Evolución e integraciones
            </h3>
            <p className="text-[0.85rem]">
              Nuevas configuraciones, integraciones y desarrollos de acuerdo con
              factibilidad y alcance.
            </p>
            <b className="uppercase">Definido en la propuesta</b>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] text-[#d1e5e5] font-[family-name:Roboto,Arial,sans-serif] pt-[65px] pr-0 pb-[25px] pl-0 [@media(max-width:560px)]:pt-[65px] [@media(max-width:560px)]:pr-0 [@media(max-width:560px)]:pb-[25px] [@media(max-width:560px)]:pl-0">
      <div className="suite-container m-auto">
        <div className="footer-grid grid">
          <div className="[@media(max-width:560px)]:col-start-1 [@media(max-width:560px)]:col-end-[-1] [@media(max-width:860px)]:col-start-1 [@media(max-width:860px)]:col-end-[-1]">
            <img
              className="block h-auto max-w-full w-[180px]"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="text-[#a8c7c6] text-[0.88rem] leading-[1.6] my-[16px] mx-0">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex gap-[9px] m-0">
              <img
                className="max-h-[30px] max-w-[52px] object-contain opacity-80 [filter:brightness(0)_invert(1)]"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="pl-[9px] [border-left:1px_solid_rgba(255,255,255,0.2)]">
                Meta
                <br />
                <small className="font-normal">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white tracking-[0px] mt-[2px] mr-0 mb-[17px] ml-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
              Productos
            </h3>
            <a className="text-[0.85rem]" href="/crm">
              IMPULSA CRM
            </a>
            <a className="text-[0.85rem]" href="/sac">
              IMPULSA SAC
            </a>
            <a className="text-[0.85rem]" href="/complementos">
              Complementos
            </a>
            <a className="text-[0.85rem]" href="/metodologia">
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white tracking-[0px] mt-[2px] mr-0 mb-[17px] ml-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
              Empresa
            </h3>
            <a className="text-[0.85rem]" href="/nosotros">
              Nosotros
            </a>
            <a
              className="text-[0.85rem]"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a className="text-[0.85rem]" href="/trabaja-con-nosotros">
              Trabaja con nosotros
            </a>
            <span className="footer-legal-links block text-[0.85rem] my-[9px] mx-0">
              <a
                className="text-[0.85rem]"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="text-[0.85rem]"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="text-white tracking-[0px] mt-[2px] mr-0 mb-[17px] ml-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
              Recursos
            </h3>
            <a
              className="text-[0.85rem]"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e3b-1e18-79be-a1e2-8c6d0c5e25b9"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="text-[0.85rem]"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="text-[0.85rem]"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a className="text-[0.85rem]" href="/lp/partner">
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
              className="place-items-center"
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
              className="place-items-center"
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
              className="place-items-center"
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
              className="place-items-center"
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
