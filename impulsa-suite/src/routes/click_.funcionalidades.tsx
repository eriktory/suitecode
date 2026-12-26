import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/click.funcionalidades.css?raw";

export const Route = createFileRoute("/click_/funcionalidades")({
  head: () => ({
    meta: [
      {
        title:
          "Funcionalidades de IMPULSA Click | Email marketing y pruebas A/B",
      },
      {
        name: "description",
        content:
          "Funcionalidades de IMPULSA Click | Email marketing y pruebas A/B",
      },
      {
        property: "og:title",
        content:
          "Funcionalidades de IMPULSA Click | Email marketing y pruebas A/B",
      },
      {
        property: "og:description",
        content:
          "Funcionalidades de IMPULSA Click | Email marketing y pruebas A/B",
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
            <a className="is-active" aria-current="page" href="#">
              Producto
            </a>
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
                data-site-import-responsive="453"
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
            <a href="/click/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e3b-1f0f-704f-b1e5-70ea54e8e6c1"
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
      <main className="overflow-hidden">
        <ImportedSectionTodoLoQueNecesitas />
        <nav
          className="click-features-nav bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffffff0] sticky z-20 [backdrop-filter:blur(12px)] [border-bottom:1px_solid_rgb(233,228,220)] [border-top:1px_solid_rgb(241,237,229)]"
          id="funcionalidades"
          aria-label="Áreas de funcionalidades"
        >
          <div className="click-shell flex gap-[clamp(20px,4vw,50px)] overflow-auto [scrollbar-width:thin] [@media(max-width:620px)]:py-0 [@media(max-width:620px)]:px-[16px]">
            <a
              data-site-import-scroll-header={
                '{"mobile":{"added":["is-active"],"removed":[],"threshold":2532}}'
              }
              href="#crear"
            >
              Crear campañas
            </a>
            <a
              data-site-import-scroll-header={
                '{"mobile":{"added":["is-active"],"removed":[],"threshold":4431}}'
              }
              href="#captar"
            >
              Captar y segmentar
            </a>
            <a
              data-site-import-scroll-header={
                '{"mobile":{"added":["is-active"],"removed":[],"threshold":5697}}'
              }
              href="#optimizar"
            >
              Optimizar
            </a>
            <a
              className="is-active"
              data-site-import-scroll-header={
                '{"mobile":{"added":[],"removed":["is-active"],"threshold":2532}}'
              }
              href="#cliente"
            >
              Entender al cliente
            </a>
          </div>
        </nav>
        <ImportedSectionMarketingConectadoConLa />
        <ImportedSectionCreaComunicacionesProfesionalesSin />
        <ImportedSectionLaInformaciNCorrecta />
        <ImportedSectionDecideConDatosNo />
        <ImportedSectionCadaInteracciNDe />
        <section className="click-final-cta [background:radial-gradient(circle_at_82%_28%,rgba(240,165,42,0.2),transparent_35%),rgb(255,250,242)] py-[clamp(76px,10vw,125px)] px-0">
          <div className="click-shell max-w-[790px] text-center">
            <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] justify-center tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
              Conversemos
            </span>
            <h2>
              Convierte tus campañas en <span>información útil</span> para tu
              equipo.
            </h2>
            <p className="max-w-[635px]">
              Te ayudamos a organizar tus contactos, crear campañas y conectar
              los resultados con tu proceso comercial.
            </p>
            <div className="click-actions flex-wrap gap-[12px] mt-[29px]">
              <a
                className="click-button [@media(max-width:390px)]:flex-1"
                href="/contacto"
              >
                Solicitar demostración{" "}
                <svg>
                  <use {...({ href: "#c-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="click-button click-button--secondary [@media(max-width:390px)]:flex-1"
                href="/click"
              >
                Volver a IMPULSA Click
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
        id="batBeacon975427266270"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon559479196307"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionTodoLoQueNecesitas() {
  return (
    <section className="click-features-hero [background:radial-gradient(48%_72%_at_75%_23%,rgba(240,165,42,0.24),transparent_67%),radial-gradient(36%_56%_at_10%_55%,rgba(41,132,146,0.12),transparent_68%),rgb(255,250,242)] overflow-hidden relative">
      <div
        className="inset-0 opacity-45 absolute [background-image:linear-gradient(rgba(216,134,2,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(216,134,2,0.06)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:radial-gradient(70%_72%_at_65%_28%,rgb(0,0,0),transparent_78%)]"
        aria-hidden="true"
      />
      <div className="click-shell click-features-hero__grid items-center grid gap-[clamp(38px,7vw,85px)] relative">
        <div className="click-features-hero__copy [@media(max-width:900px)]:text-center">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Funcionalidades · IMPULSA Click
          </span>
          <h1 className="text-(--click-ink) tracking-[-0.06em] m-0 max-w-[650px]">
            Todo lo que necesitas para{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              crear, probar y medir
            </span>{" "}
            tus campañas.
          </h1>
          <p className="text-(--click-text) text-[1.08rem] leading-[1.75] max-w-[565px]">
            Diseña campañas de email, crea landing pages, segmenta contactos y
            analiza cada interacción para mejorar continuamente tu comunicación.
          </p>
          <div className="click-actions flex-wrap gap-[12px] mt-[29px]">
            <a
              className="click-button [@media(max-width:390px)]:flex-1"
              href="/contacto"
            >
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="click-button click-button--secondary [@media(max-width:390px)]:flex-1"
              href="#funcionalidades"
            >
              Explorar funcionalidades
            </a>
          </div>
        </div>
        <div
          className="pt-[14px] pr-[6px] pb-[30px] pl-[6px] relative [@media(max-width:900px)]:m-auto [@media(max-width:900px)]:w-[min(650px,100%)]"
          role="img"
          aria-label="Mockup ilustrativo del dashboard de campañas de IMPULSA Click"
        >
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#8b652233] rounded-[16px] [box-shadow:rgba(64,43,13,0.18)_0px_24px_62px] overflow-hidden">
            <div className="items-center text-[#374446] flex justify-between py-[13px] px-[17px] [border-bottom:1px_solid_rgb(238,233,223)] [font:600_0.71rem_Poppins,sans-serif]">
              <b>
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-grad) rounded-[3px] inline-block h-[10px] mr-[5px] w-[10px]" />
                IMPULSA Click
              </b>
              <span className="text-[#788381] text-[0.63rem]">
                Panel de campañas
              </span>
            </div>
            <div className="click-campaign-mockup__main">
              <div className="click-campaign-mockup__title flex gap-[10px] justify-between">
                <div>
                  <small className="tracking-[0.11em] [font:700_0.57rem_Poppins,sans-serif]">
                    CAMPAÑA ACTIVA
                  </small>
                  <h2 className="text-[#2e3c3e] mt-[3px] mr-0 mb-0 ml-0 [font:700_1.15rem_Poppins,sans-serif]">
                    Lanzamiento julio
                  </h2>
                </div>
                <em className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6ea] rounded-[99px] text-[#5e8e56] h-max py-[4px] px-[7px] [font:600_0.56rem_Poppins,sans-serif]">
                  Programada
                </em>
              </div>
              <div className="click-campaign-mockup__stats grid gap-[9px] grid-cols-[repeat(3,1fr)] mt-[18px] mr-0 mb-[12px] ml-0">
                <div className="border border-solid border-[#eee9e1] rounded-[8px]">
                  <small className="block text-[0.59rem]">Enviados</small>
                  <b className="block">12.480</b>
                </div>
                <div className="border border-solid border-[#eee9e1] rounded-[8px]">
                  <small className="block text-[0.59rem]">Apertura</small>
                  <b className="block">41,2%</b>
                </div>
                <div className="border border-solid border-[#eee9e1] rounded-[8px]">
                  <small className="block text-[0.59rem]">Clics</small>
                  <b className="block">8,7%</b>
                </div>
              </div>
              <div className="click-campaign-mockup__bottom grid gap-[10px]">
                <div className="click-campaign-mockup__ab border border-solid border-[#eee9e1] rounded-[8px] p-[11px]">
                  <b className="block">Prueba A/B</b>
                  <span className="text-(--click-primary-dark) block text-[0.61rem] mt-[5px]">
                    Variante B ganadora
                  </span>
                  <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-grad) rounded-[8px] block h-[5px] mt-[8px] w-[82%]" />
                </div>
                <div className="click-campaign-mockup__template border border-solid border-[#eee9e1] rounded-[8px] p-[11px] [@media(max-width:620px)]:hidden">
                  <small className="tracking-[0.11em] [font:700_0.57rem_Poppins,sans-serif]">
                    Plantilla
                  </small>
                  <b className="block">Boletín mensual</b>
                </div>
              </div>
            </div>
          </div>
          <div className="click-features-hero__event items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-background border border-solid border-[#d8860230] rounded-[10px] bottom-0 [box-shadow:rgba(70,49,16,0.14)_0px_11px_26px] flex gap-[9px] py-[10px] px-[13px] z-2 [@media(max-width:390px)]:mt-[-4px] [@media(max-width:390px)]:mr-auto [@media(max-width:390px)]:mb-0 [@media(max-width:390px)]:ml-auto [@media(max-width:390px)]:w-max">
            <svg className="text-(--click-primary-dark) fill-none h-[18px] stroke-current w-[18px] [stroke-width:2]">
              <use {...({ href: "#c-clock" } as any)} />
            </svg>
            <span>
              <small className="block text-[0.57rem]">
                Timeline actualizado
              </small>
              <b className="block">Email abierto por Camila</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMarketingConectadoConLa() {
  return (
    <section className="click-feature-overview py-[clamp(72px,9vw,110px)] px-0">
      <div className="click-shell">
        <div className="click-feature-overview__head mt-0 mr-auto mb-[45px] ml-auto max-w-[700px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Una plataforma, cuatro áreas
          </span>
          <h2 className="text-(--click-ink) tracking-[-0.045em] m-0 [font:700_clamp(2rem,3.8vw,3.1rem)/1.13_Poppins,sans-serif]">
            Marketing conectado con la{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              información de cada cliente
            </span>
            .
          </h2>
        </div>
        <div className="click-feature-overview__grid grid gap-[15px]">
          <a
            className={"flex-col [&:hover]:[transform:translateY(-4px)]"}
            href="#crear"
          >
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[10px] text-(--click-primary-dark) grid h-[42px] place-items-center w-[42px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-mail" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) mt-[17px] mr-0 mb-[7px] ml-0 [font:700_1.05rem_Poppins,sans-serif]">
              Crear campañas
            </h3>
            <p className="text-(--click-text) text-[0.88rem] leading-[1.62] m-0">
              Diseña emails, landing pages y contenidos reutilizables desde una
              sola plataforma.
            </p>
            <b className="items-center flex gap-[5px] mt-auto pt-[17px]">
              Explorar{" "}
              <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </b>
          </a>
          <a
            className={"flex-col [&:hover]:[transform:translateY(-4px)]"}
            href="#captar"
          >
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[10px] text-(--click-primary-dark) grid h-[42px] place-items-center w-[42px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-users" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) mt-[17px] mr-0 mb-[7px] ml-0 [font:700_1.05rem_Poppins,sans-serif]">
              Captar y segmentar
            </h3>
            <p className="text-(--click-text) text-[0.88rem] leading-[1.62] m-0">
              Organiza contactos y audiencias para enviar comunicaciones
              relevantes.
            </p>
            <b className="items-center flex gap-[5px] mt-auto pt-[17px]">
              Explorar{" "}
              <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </b>
          </a>
          <a
            className={"flex-col [&:hover]:[transform:translateY(-4px)]"}
            href="#optimizar"
          >
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[10px] text-(--click-primary-dark) grid h-[42px] place-items-center w-[42px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-chart" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) mt-[17px] mr-0 mb-[7px] ml-0 [font:700_1.05rem_Poppins,sans-serif]">
              Optimizar resultados
            </h3>
            <p className="text-(--click-text) text-[0.88rem] leading-[1.62] m-0">
              Compara variantes y analiza el desempeño de cada campaña.
            </p>
            <b className="items-center flex gap-[5px] mt-auto pt-[17px]">
              Explorar{" "}
              <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </b>
          </a>
          <a
            className={"flex-col [&:hover]:[transform:translateY(-4px)]"}
            href="#cliente"
          >
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[10px] text-(--click-primary-dark) grid h-[42px] place-items-center w-[42px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-clock" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) mt-[17px] mr-0 mb-[7px] ml-0 [font:700_1.05rem_Poppins,sans-serif]">
              Entender al cliente
            </h3>
            <p className="text-(--click-text) text-[0.88rem] leading-[1.62] m-0">
              Consulta el historial de interacciones y conecta marketing con
              ventas.
            </p>
            <b className="items-center flex gap-[5px] mt-auto pt-[17px]">
              Explorar{" "}
              <svg className="fill-none h-[16px] stroke-current w-[16px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]">
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </b>
          </a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCreaComunicacionesProfesionalesSin() {
  return (
    <section className="click-feature-domain" id="crear">
      <div className="click-shell">
        <div className="click-feature-domain__head mt-0 mr-auto mb-[clamp(44px,6vw,68px)] ml-auto max-w-[760px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Creación de campañas
          </span>
          <h2 className="text-(--click-ink) tracking-[-0.045em] m-0 [font:700_clamp(2rem,3.8vw,3.1rem)/1.13_Poppins,sans-serif]">
            Crea comunicaciones profesionales{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              sin comenzar desde cero
            </span>
            .
          </h2>
          <p className="text-[1.05rem] leading-[1.72] mt-[17px] mr-auto mb-0 ml-auto max-w-[650px]">
            Diseña y envía campañas profesionales utilizando contenidos,
            audiencias y configuraciones centralizadas.
          </p>
        </div>
        <div className="click-feature-row items-center grid gap-[clamp(38px,8vw,105px)]">
          <div className="click-feature-row__copy">
            <h3 className="text-(--click-ink) tracking-[-0.04em] m-0">
              Campañas de email que se adaptan a tu operación.
            </h3>
            <p className="text-[1rem] leading-[1.72] mt-[15px] mr-0 mb-0 ml-0">
              Prepara contenido, define destinatarios y configura cada envío
              desde un flujo claro y reutilizable.
            </p>
            <ul className="grid gap-[10px] list-none mt-[23px] mr-0 mb-0 ml-0 p-0">
              <li className="pl-[24px]">Creación de campañas.</li>
              <li className="pl-[24px]">Contenido de email adaptable.</li>
              <li className="pl-[24px]">Vista previa antes del envío.</li>
              <li className="pl-[24px]">
                Configuración de destinatarios y remitente.
              </li>
            </ul>
          </div>
          <div
            className="click-email-builder [box-shadow:var(--click-shadow)] overflow-hidden"
            role="img"
            aria-label="Mockup ilustrativo del editor de email"
          >
            <div className="click-email-builder__top items-center flex justify-between py-[14px] px-[17px]">
              <b>Nueva campaña</b>
              <span className="text-[0.61rem]">Guardado</span>
            </div>
            <div className="click-email-builder__content grid min-h-[285px]">
              <aside className="flex-col text-[0.62rem] gap-[5px] py-[17px] px-[9px]">
                <span className="is-active p-[7px]">Contenido</span>
                <span className="p-[7px]">Audiencia</span>
                <span className="p-[7px]">Envío</span>
              </aside>
              <div className="p-[20px]">
                <small className="block tracking-[0.12em]">ASUNTO</small>
                <b className="block mt-[5px] mr-0 mb-[15px] ml-0">
                  Una novedad para tu equipo
                </b>
                <article className="text-[0.7rem] p-[17px]">
                  <strong>Hola, Camila</strong>
                  <p className="my-[11px] mx-0">
                    Descubre las novedades que preparamos para acompañar tus
                    próximos pasos.
                  </p>
                  <em className="inline-block text-[0.6rem] not-italic py-[6px] px-[10px]">
                    Conocer más
                  </em>
                </article>
              </div>
            </div>
          </div>
        </div>
        <div className="click-feature-row click-feature-row--reverse items-center grid gap-[clamp(38px,8vw,105px)]">
          <div
            className="click-template-mockup [box-shadow:var(--click-shadow)] overflow-hidden"
            role="img"
            aria-label="Mockup ilustrativo de plantillas, duplicación y programación de campañas"
          >
            <div className="click-template-mockup__top items-center flex justify-between py-[14px] px-[17px]">
              <b>Plantillas</b>
              <span className="text-(--click-primary-dark) text-[0.61rem]">
                + Nueva
              </span>
            </div>
            <div className="click-template-mockup__cards grid grid-cols-[repeat(3,1fr)]">
              <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdf9] border border-solid border-[#ece6dc] rounded-[8px] p-[9px]">
                <i className="[background:linear-gradient(145deg,rgb(248,211,145),rgb(255,243,223))] rounded-[5px] block mb-[8px]" />
                <b className="block overflow-hidden text-ellipsis whitespace-nowrap">
                  Boletín mensual
                </b>
                <small className="block mt-[3px] overflow-hidden text-ellipsis whitespace-nowrap">
                  Última edición
                </small>
              </div>
              <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdf9] border border-solid border-[#ece6dc] rounded-[8px] p-[9px]">
                <i className="[background:linear-gradient(145deg,rgb(194,224,223),rgb(239,250,250))] rounded-[5px] block mb-[8px]" />
                <b className="block overflow-hidden text-ellipsis whitespace-nowrap">
                  Lanzamiento
                </b>
                <small className="block mt-[3px] overflow-hidden text-ellipsis whitespace-nowrap">
                  Campaña
                </small>
              </div>
              <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdf9] border border-solid border-[#ece6dc] rounded-[8px] p-[9px]">
                <i className="[background:linear-gradient(145deg,rgb(248,211,145),rgb(255,243,223))] rounded-[5px] block mb-[8px]" />
                <b className="block overflow-hidden text-ellipsis whitespace-nowrap">
                  Invitación
                </b>
                <small className="block mt-[3px] overflow-hidden text-ellipsis whitespace-nowrap">
                  Evento
                </small>
              </div>
            </div>
            <div className="flex flex-wrap gap-[8px] mt-0 mr-[17px] mb-[17px] ml-[17px]">
              <span className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff4df] rounded-[7px] text-(--click-primary-dark) flex gap-[5px] p-[8px] [font:600_0.62rem_Poppins,sans-serif]">
                <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                  <use {...({ href: "#c-copy" } as any)} />
                </svg>
                Duplicar campaña
              </span>
              <span className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff4df] rounded-[7px] text-(--click-primary-dark) flex gap-[5px] p-[8px] [font:600_0.62rem_Poppins,sans-serif]">
                <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                  <use {...({ href: "#c-clock" } as any)} />
                </svg>
                Programar envío
              </span>
            </div>
          </div>
          <div className="click-feature-row__copy">
            <h3 className="text-(--click-ink) tracking-[-0.04em] m-0">
              Plantillas, duplicación y programación.
            </h3>
            <p className="text-[1rem] leading-[1.72] mt-[15px] mr-0 mb-0 ml-0">
              Crea y reutiliza plantillas para mantener consistencia visual y
              acelerar nuevas campañas. Duplica campañas anteriores para
              reutilizar su estructura, configuración y contenido.
            </p>
            <ul className="grid gap-[10px] list-none mt-[23px] mr-0 mb-0 ml-0 p-0">
              <li className="pl-[24px]">Plantillas reutilizables.</li>
              <li className="pl-[24px]">Duplicación de campañas.</li>
              <li className="pl-[24px]">Programación de envíos.</li>
              <li className="pl-[24px]">Personalización de contenidos.</li>
            </ul>
          </div>
        </div>
        <div className="click-feature-support grid gap-[18px] mt-[clamp(55px,7vw,82px)]">
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffb8] border border-solid border-[#d886022b] rounded-[13px]">
            <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex text-[0.65rem]! gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
              Landing pages
            </span>
            <h3 className="text-(--click-ink) m-0 [font:700_1.15rem/1.35_Poppins,sans-serif]">
              Páginas para cada campaña y comunicación.
            </h3>
            <p className="text-(--click-text) text-[0.9rem] leading-[1.65] mt-[9px] mr-0 mb-0 ml-0">
              Construye páginas para campañas, captación de contactos y
              comunicaciones específicas sin depender de desarrollos externos.
            </p>
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffb8] border border-solid border-[#d886022b] rounded-[13px]">
            <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex text-[0.65rem]! gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
              Asistencia con IA
            </span>
            <h3 className="text-(--click-ink) m-0 [font:700_1.15rem/1.35_Poppins,sans-serif]">
              Apoyo para crear y mejorar contenidos.
            </h3>
            <p className="text-(--click-text) text-[0.9rem] leading-[1.65] mt-[9px] mr-0 mb-0 ml-0">
              Utiliza inteligencia artificial para apoyar la creación y mejora
              de contenidos de email y landing pages.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaInformaciNCorrecta() {
  return (
    <section
      className="click-feature-domain bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff9ef]"
      id="captar"
    >
      <div className="click-shell">
        <div className="click-feature-domain__head mt-0 mr-auto mb-[clamp(44px,6vw,68px)] ml-auto max-w-[760px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Contactos y audiencias
          </span>
          <h2 className="text-(--click-ink) tracking-[-0.045em] m-0 [font:700_clamp(2rem,3.8vw,3.1rem)/1.13_Poppins,sans-serif]">
            La información correcta para{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              cada comunicación
            </span>
            .
          </h2>
          <p className="text-[1.05rem] leading-[1.72] mt-[17px] mr-auto mb-0 ml-auto max-w-[650px]">
            Centraliza contactos y la información necesaria para organizar
            audiencias y dar seguimiento a sus interacciones.
          </p>
        </div>
        <div className="click-feature-row click-feature-row--reverse items-center grid gap-[clamp(38px,8vw,105px)]">
          <div
            className="click-contact-mockup [box-shadow:var(--click-shadow)] overflow-hidden"
            role="img"
            aria-label="Mockup ilustrativo de contactos y audiencias"
          >
            <div className="click-contact-mockup__bar items-center flex justify-between py-[14px] px-[17px]">
              <b>Contactos</b>
              <span className="text-(--click-primary-dark) text-[0.61rem]">
                1.284 en audiencia
              </span>
            </div>
            <div className="flex flex-wrap gap-[6px] py-[12px] px-[15px] [border-bottom:1px_solid_rgb(238,232,222)]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f6f3ee] rounded-[99px] text-[#617071] text-[0.59rem] py-[5px] px-[7px]">
                Clientes activos
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f6f3ee] rounded-[99px] text-[#617071] text-[0.59rem] py-[5px] px-[7px]">
                Interés: productos
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f6f3ee] rounded-[99px] text-[#617071] text-[0.59rem] py-[5px] px-[7px]">
                Región: Chile
              </span>
            </div>
            <div className="click-contact-mockup__list py-[4px] px-[15px]">
              <div className="items-center grid gap-[8px] grid-cols-[30px_1fr_auto] py-[10px] px-0 [border-bottom:1px_solid_rgb(240,236,230)]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff0d6] rounded-[50%] text-(--click-primary-dark) grid h-[28px] place-items-center w-[28px] [font:700_0.57rem_Poppins,sans-serif]">
                  CM
                </i>
                <span>
                  <b className="block">Camila Muñoz</b>
                  <small className="block">camila@ejemplo.cl</small>
                </span>
                <em className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6ea] rounded-[99px] text-[#5c8e56] text-[0.52rem] not-italic py-[3px] px-[5px]">
                  Interesada
                </em>
              </div>
              <div className="items-center grid gap-[8px] grid-cols-[30px_1fr_auto] py-[10px] px-0 [border-bottom:1px_solid_rgb(240,236,230)]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff0d6] rounded-[50%] text-(--click-primary-dark) grid h-[28px] place-items-center w-[28px] [font:700_0.57rem_Poppins,sans-serif]">
                  FR
                </i>
                <span>
                  <b className="block">Felipe Rojas</b>
                  <small className="block">felipe@ejemplo.cl</small>
                </span>
                <em className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6ea] rounded-[99px] text-[#5c8e56] text-[0.52rem] not-italic py-[3px] px-[5px]">
                  Cliente
                </em>
              </div>
              <div className="items-center grid gap-[8px] grid-cols-[30px_1fr_auto] py-[10px] px-0 [border-bottom:1px_solid_rgb(240,236,230)]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff0d6] rounded-[50%] text-(--click-primary-dark) grid h-[28px] place-items-center w-[28px] [font:700_0.57rem_Poppins,sans-serif]">
                  AP
                </i>
                <span>
                  <b className="block">Ana Pérez</b>
                  <small className="block">ana@ejemplo.cl</small>
                </span>
                <em className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6ea] rounded-[99px] text-[#5c8e56] text-[0.52rem] not-italic py-[3px] px-[5px]">
                  Prospecto
                </em>
              </div>
            </div>
            <div className="click-contact-mockup__foot items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff6e8] rounded-[7px] flex gap-[9px] my-[12px] mx-[15px] p-[10px]">
              <svg className="text-(--click-primary-dark) fill-none h-[18px] stroke-current w-[18px] [stroke-width:2]">
                <use {...({ href: "#c-page" } as any)} />
              </svg>
              <span>
                <b className="block">Formulario recibido</b>
                <small className="block">
                  Contacto incorporado a la audiencia
                </small>
              </span>
            </div>
          </div>
          <div className="click-feature-row__copy">
            <h3 className="text-(--click-ink) tracking-[-0.04em] m-0">
              Contactos, captura y segmentación.
            </h3>
            <p className="text-[1rem] leading-[1.72] mt-[15px] mr-0 mb-0 ml-0">
              Define audiencias utilizando la información disponible de
              contactos y clientes para dar contexto a cada comunicación.
            </p>
            <ul className="grid gap-[10px] list-none mt-[23px] mr-0 mb-0 ml-0 p-0">
              <li className="pl-[24px]">Registros de contactos.</li>
              <li className="pl-[24px]">Listas y audiencias.</li>
              <li className="pl-[24px]">
                Información para segmentar campañas.
              </li>
              <li className="pl-[24px]">Seguimiento de interacciones.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDecideConDatosNo() {
  return (
    <section className="click-feature-domain" id="optimizar">
      <div className="click-shell">
        <div className="click-feature-domain__head mt-0 mr-auto mb-[clamp(44px,6vw,68px)] ml-auto max-w-[760px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Optimización y analítica
          </span>
          <h2 className="text-(--click-ink) tracking-[-0.045em] m-0 [font:700_clamp(2rem,3.8vw,3.1rem)/1.13_Poppins,sans-serif]">
            Decide con datos, no con{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              suposiciones
            </span>
            .
          </h2>
          <p className="text-[1.05rem] leading-[1.72] mt-[17px] mr-auto mb-0 ml-auto max-w-[650px]">
            Consulta una visión consolidada de campañas, envíos e interacciones
            para entender la actividad general de marketing.
          </p>
        </div>
        <div className="click-feature-row items-center grid gap-[clamp(38px,8vw,105px)]">
          <div className="click-feature-row__copy">
            <h3 className="text-(--click-ink) tracking-[-0.04em] m-0">
              Pruebas A/B y resultados comparables.
            </h3>
            <p className="text-[1rem] leading-[1.72] mt-[15px] mr-0 mb-0 ml-0">
              Compara variantes de tus campañas para identificar qué asunto,
              contenido o llamado a la acción genera mejores resultados.
            </p>
            <ul className="grid gap-[10px] list-none mt-[23px] mr-0 mb-0 ml-0 p-0">
              <li className="pl-[24px]">Comparación de variantes.</li>
              <li className="pl-[24px]">Métricas por versión.</li>
              <li className="pl-[24px]">Resultados de apertura y clics.</li>
              <li className="pl-[24px]">
                Identificación de variante ganadora.
              </li>
            </ul>
          </div>
          <div
            className="click-ab-mockup [box-shadow:var(--click-shadow)] overflow-hidden"
            role="img"
            aria-label="Mockup ilustrativo de prueba A B con variante B ganadora"
          >
            <div className="click-ab-mockup__top items-center flex justify-between py-[14px] px-[17px]">
              <b>Prueba A/B · Lanzamiento julio</b>
              <span className="text-(--click-primary-dark) text-[0.61rem]">
                Resultados
              </span>
            </div>
            <div className="click-ab-mockup__variants grid">
              <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdfa] border border-solid border-[#eee8de] rounded-[9px] relative">
                <small className="tracking-widest [font:700_0.57rem_Poppins,sans-serif]">
                  VARIANTE A
                </small>
                <b className="block">Conoce la novedad</b>
                <p className="text-[#798380] flex text-[0.62rem] justify-between mt-[9px] mr-0 mb-[3px] ml-0">
                  Apertura <strong className="text-[#4b595a]">35,4%</strong>
                </p>
                <i
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#aababb] rounded-[8px] block h-[6px]"
                  style={{ width: "69%" }}
                />
                <p className="text-[#798380] flex text-[0.62rem] justify-between mt-[9px] mr-0 mb-[3px] ml-0">
                  Clics <strong className="text-[#4b595a]">6,2%</strong>
                </p>
                <i
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#aababb] rounded-[8px] block h-[6px]"
                  style={{ width: "53%" }}
                />
              </article>
              <article className="is-winner bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff9ed] border border-solid border-[#eee8de] border-[#efc975]! rounded-[9px] relative">
                <small className="tracking-widest [font:700_0.57rem_Poppins,sans-serif]">
                  VARIANTE B
                </small>
                <b className="block">Una novedad para ti</b>
                <p className="text-[#798380] flex text-[0.62rem] justify-between mt-[9px] mr-0 mb-[3px] ml-0">
                  Apertura <strong className="text-[#4b595a]">41,2%</strong>
                </p>
                <i
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-[8px] block h-[6px]"
                  style={{ width: "84%" }}
                />
                <p className="text-[#798380] flex text-[0.62rem] justify-between mt-[9px] mr-0 mb-[3px] ml-0">
                  Clics <strong className="text-[#4b595a]">8,7%</strong>
                </p>
                <i
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-[8px] block h-[6px]"
                  style={{ width: "72%" }}
                />
                <em className="text-(--click-primary-dark) block mt-[14px] [font:700_0.58rem_Poppins,sans-serif]">
                  Variante ganadora: B
                </em>
              </article>
            </div>
          </div>
        </div>
        <div
          className="click-dashboard-mockup [box-shadow:var(--click-shadow)] mt-[clamp(45px,6vw,73px)] overflow-hidden"
          role="img"
          aria-label="Mockup ilustrativo de dashboard de campañas"
        >
          <div className="click-dashboard-mockup__heading items-start flex justify-between">
            <div>
              <small className="block text-[0.59rem]">RESUMEN GENERAL</small>
              <b className="block mt-[2px]">Actividad de campañas</b>
            </div>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8f4ed] rounded-[99px] text-[#798280] text-[0.56rem] py-[4px] px-[6px]">
              Últimos 30 días
            </span>
          </div>
          <div className="click-dashboard-mockup__numbers grid grid-cols-[repeat(3,1fr)] my-[16px] mx-0">
            <div className="border border-solid border-[#ece6dc] rounded-[7px]">
              <small className="block text-[0.59rem]">Campañas</small>
              <b className="block">16</b>
            </div>
            <div className="border border-solid border-[#ece6dc] rounded-[7px]">
              <small className="block text-[0.59rem]">Enviados</small>
              <b className="block">46.280</b>
            </div>
            <div className="border border-solid border-[#ece6dc] rounded-[7px]">
              <small className="block text-[0.59rem]">Apertura</small>
              <b className="block">39,8%</b>
            </div>
          </div>
          <div className="items-end bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fcfaf6] rounded-[8px] flex gap-[9px] h-[75px] p-[12px]">
            <span className="self-start text-[#7e8784] text-[0.59rem] mr-auto">
              Actividad
            </span>
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d2e3e2] rounded-tl-[4px] rounded-tr-[4px] rounded-br-none rounded-bl-none h-[22%] w-[7%]" />
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d2e3e2] rounded-tl-[4px] rounded-tr-[4px] rounded-br-none rounded-bl-none h-[45%] w-[7%]" />
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d2e3e2] rounded-tl-[4px] rounded-tr-[4px] rounded-br-none rounded-bl-none h-[38%] w-[7%]" />
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f1bd55] rounded-tl-[4px] rounded-tr-[4px] rounded-br-none rounded-bl-none h-[71%] w-[7%]" />
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d2e3e2] rounded-tl-[4px] rounded-tr-[4px] rounded-br-none rounded-bl-none h-[55%] w-[7%]" />
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-tl-[4px] rounded-tr-[4px] rounded-br-none rounded-bl-none h-[87%] w-[7%]" />
          </div>
          <p className="text-[#71807f] text-[0.68rem] leading-[1.55] mt-[14px] mr-0 mb-0 ml-0">
            Analiza envíos, aperturas, clics y otras interacciones disponibles
            para evaluar cada campaña.
          </p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCadaInteracciNDe() {
  return (
    <section
      className="click-feature-domain click-feature-domain--dark bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#21393a] text-white"
      id="cliente"
    >
      <div className="click-shell">
        <div className="click-feature-domain__head mt-0 mr-auto mb-[clamp(44px,6vw,68px)] ml-auto max-w-[760px]">
          <span className="click-eyebrow items-center text-[#f3bc63] inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Visión del cliente
          </span>
          <h2 className="text-white tracking-[-0.045em] m-0 [font:700_clamp(2rem,3.8vw,3.1rem)/1.13_Poppins,sans-serif]">
            Cada interacción de marketing en el{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              contexto del contacto
            </span>
            .
          </h2>
          <p className="text-[1.05rem] leading-[1.72] mt-[17px] mr-auto mb-0 ml-auto max-w-[650px]">
            Conecta IMPULSA Click con IMPULSA CRM para utilizar información
            comercial y conservar las interacciones de marketing en el contexto
            del cliente.
          </p>
        </div>
        <div className="click-feature-row items-center grid gap-[clamp(38px,8vw,105px)]">
          <div className="click-feature-row__copy">
            <h3 className="text-(--click-ink) tracking-[-0.04em] m-0">
              Timeline e historial del contacto.
            </h3>
            <p className="text-[1rem] leading-[1.72] mt-[15px] mr-0 mb-0 ml-0">
              Mantén una vista unificada de las comunicaciones recibidas y de
              las interacciones generadas por cada contacto.
            </p>
            <ul className="grid gap-[10px] list-none mt-[23px] mr-0 mb-0 ml-0 p-0">
              <li className="pl-[24px]">Campañas enviadas.</li>
              <li className="pl-[24px]">Aperturas y clics.</li>
              <li className="pl-[24px]">Historial por contacto.</li>
              <li className="pl-[24px]">Conexión con la gestión comercial.</li>
            </ul>
            <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffff0f] text-[0.84rem]! leading-[1.72] mt-[15px] mr-0 mb-0 ml-0 py-[12px] px-[14px] [border-left:3px_solid_var(--click-primary)]">
              IMPULSA CRM es un producto separado; la disponibilidad de
              integración depende del plan o alcance de la implementación.
            </p>
          </div>
          <div
            className="click-timeline-mockup [box-shadow:var(--click-shadow)] overflow-hidden"
            role="img"
            aria-label="Mockup ilustrativo de timeline del cliente"
          >
            <div className="click-timeline-mockup__head items-center flex gap-[10px] pb-[15px] [border-bottom:1px_solid_rgba(25,52,52,0.1)]">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff0d6] rounded-[50%] text-(--click-primary-dark) grid h-[37px] place-items-center w-[37px] [font:700_0.73rem_Poppins,sans-serif]">
                CM
              </i>
              <span>
                <b className="block">Camila Muñoz</b>
                <small className="block">Contacto</small>
              </span>
            </div>
            <ol className="list-none mt-[17px] mr-0 mb-0 ml-0 p-0">
              <li className="grid gap-[10px] grid-cols-[30px_1fr] pb-[17px]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff2dc] rounded-[50%] text-(--click-primary-dark) grid h-[29px] place-items-center w-[29px] z-1">
                  <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                    <use {...({ href: "#c-mail" } as any)} />
                  </svg>
                </i>
                <span>
                  <small className="block text-[0.55rem]">10:30</small>
                  <b className="block my-px mx-0">Campaña enviada</b>
                  <em className="text-[#808b87] block text-[0.6rem] not-italic">
                    Lanzamiento julio
                  </em>
                </span>
              </li>
              <li className="grid gap-[10px] grid-cols-[30px_1fr] pb-[17px]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff2dc] rounded-[50%] text-(--click-primary-dark) grid h-[29px] place-items-center w-[29px] z-1">
                  <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                    <use {...({ href: "#c-mail" } as any)} />
                  </svg>
                </i>
                <span>
                  <small className="block text-[0.55rem]">11:42</small>
                  <b className="block my-px mx-0">Email abierto</b>
                  <em className="text-[#808b87] block text-[0.6rem] not-italic">
                    Campaña de lanzamiento
                  </em>
                </span>
              </li>
              <li className="grid gap-[10px] grid-cols-[30px_1fr] pb-[17px]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff2dc] rounded-[50%] text-(--click-primary-dark) grid h-[29px] place-items-center w-[29px] z-1">
                  <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                    <use {...({ href: "#c-link" } as any)} />
                  </svg>
                </i>
                <span>
                  <small className="block text-[0.55rem]">11:45</small>
                  <b className="block my-px mx-0">
                    Clic en “Solicitar información”
                  </b>
                  <em className="text-[#808b87] block text-[0.6rem] not-italic">
                    Landing page
                  </em>
                </span>
              </li>
              <li className="grid gap-[10px] grid-cols-[30px_1fr] pb-[17px]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff2dc] rounded-[50%] text-(--click-primary-dark) grid h-[29px] place-items-center w-[29px] z-1">
                  <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                    <use {...({ href: "#c-users" } as any)} />
                  </svg>
                </i>
                <span>
                  <small className="block text-[0.55rem]">12:10</small>
                  <b className="block my-px mx-0">Contacto actualizado</b>
                  <em className="text-[#808b87] block text-[0.6rem] not-italic">
                    Información comercial
                  </em>
                </span>
              </li>
            </ol>
          </div>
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
              <span className="text-white pl-[9px] [border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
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
            <span className="footer-legal-links text-[#b7d1d0] block text-[0.85rem] my-[9px] mx-0">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e3b-1f0f-704f-b1e5-70ea54e8e6c1"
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
