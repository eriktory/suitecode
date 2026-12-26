import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/sac.omnicanal.css?raw";

export const Route = createFileRoute("/sac_/omnicanal")({
  head: () => ({
    meta: [
      {
        title:
          "Atención omnicanal para WhatsApp, Instagram y Facebook | IMPULSA SAC",
      },
      {
        name: "description",
        content:
          "Atención omnicanal para WhatsApp, Instagram y Facebook | IMPULSA SAC",
      },
      {
        property: "og:title",
        content:
          "Atención omnicanal para WhatsApp, Instagram y Facebook | IMPULSA SAC",
      },
      {
        property: "og:description",
        content:
          "Atención omnicanal para WhatsApp, Instagram y Facebook | IMPULSA SAC",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "sac-omnicanal-page" },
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
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![menuRoot0.current].some((root) =>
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
      <svg
        style={{ position: "absolute" }}
        width="0"
        height="0"
        aria-hidden="true"
      >
        <defs>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="M20 6 9 17l-5-5" />
          </symbol>
          <symbol id="i-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </symbol>
          <symbol id="i-arrow-l" viewBox="0 0 24 24">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </symbol>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </symbol>
          <symbol id="i-bolt" viewBox="0 0 24 24">
            <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
          </symbol>
          <symbol id="i-chat" viewBox="0 0 24 24">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
          </symbol>
          <symbol id="i-kanban" viewBox="0 0 24 24">
            <rect x="3.5" y="3" width="5" height="11" rx="1.5" />
            <rect x="9.5" y="3" width="5" height="7" rx="1.5" />
            <rect x="15.5" y="3" width="5" height="14" rx="1.5" />
          </symbol>
          <symbol id="i-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="i-users" viewBox="0 0 24 24">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
          </symbol>
          <symbol id="i-sparkle" viewBox="0 0 24 24">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
          </symbol>
          <symbol id="i-shield" viewBox="0 0 24 24">
            <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
          </symbol>
          <symbol id="i-headset" viewBox="0 0 24 24">
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <path d="M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
            <path d="M18 19a4 4 0 0 1-4 3h-2" />
          </symbol>
          <symbol id="i-phone" viewBox="0 0 24 24">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </symbol>
          <symbol id="i-pin" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </symbol>
          <symbol id="i-globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
          </symbol>
          <symbol id="i-rocket" viewBox="0 0 24 24">
            <path d="M5 13c-2 1-3 5-3 5s4-1 5-3M12 15l-3-3a13 13 0 0 1 8-9 13 13 0 0 1-9 8z" />
            <circle cx="15" cy="9" r="1.5" />
          </symbol>
          <symbol id="i-cog" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.5 14H3a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V10a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.2 1z" />
          </symbol>
          <symbol id="i-star" viewBox="0 0 24 24">
            <path d="M12 2l3 6.9 7.6.6-5.8 4.9 1.8 7.4L12 18l-6.4 3.8 1.8-7.4L1.6 9.5l7.6-.6z" />
          </symbol>
          <symbol id="i-target" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.4" />
          </symbol>
          <symbol id="i-chart" viewBox="0 0 24 24">
            <path d="M3 3v18h18" />
            <path d="M7 14l3-4 3 3 4-6" />
          </symbol>
          <symbol id="i-chev" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" />
          </symbol>
          <symbol id="i-dollar" viewBox="0 0 24 24">
            <path d="M12 2v20" />
            <path d="M17 5.5H9.75a3.25 3.25 0 0 0 0 6.5h4.5a3.25 3.25 0 0 1 0 6.5H6" />
          </symbol>
          <symbol id="i-wa" viewBox="0 0 24 24">
            <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zM12.04 20.15h-.004a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14-.01-.31-.01-.48-.01s-.43.06-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
          </symbol>
          <symbol id="i-bot" viewBox="0 0 24 24">
            <rect x="4" y="8" width="16" height="11" rx="3" />
            <path d="M12 8V4.5" />
            <circle cx="12" cy="3" r="1.2" />
            <circle cx="9.5" cy="13" r="1.1" />
            <circle cx="14.5" cy="13" r="1.1" />
            <path d="M9.5 16.4h5" />
          </symbol>
        </defs>
      </svg>
      <nav
        className={mobileMenuOpen ? "nav menu-open" : "nav"}
        id="nav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["scrolled"],"removed":[],"threshold":648},"mobile":{"added":["scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="nav-inner">
          <a aria-label="IMPULSA SAC" href="/sac">
            <img
              className="logo-img"
              style={{ height: "34px" }}
              width={200}
              height={45}
              src="/site-assets/1398d24835db656e.png"
              alt="IMPULSA SAC"
            />
          </a>
          <div className="nav-links" id="navLinks">
            <a href="/">Inicio</a>
            <a href="/sac">SAC</a>
            <a className="active" aria-current="page" href="/sac/producto">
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
                aria-controls="sacSolutionsMenu"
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
                  menuRoot0.current = node;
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
                id="sacSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="465"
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
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="/sac"
                  >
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
            <a href="/sac/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a2a569-7b5f-7f08-8dc8-8404b8720999"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
          </div>
          <div className="nav-right">
            <a className="nav-cta" href="/contacto?producto=sac">
              Agenda tu demo
            </a>
            <button
              className="nav-burger"
              id="navBurger"
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
              aria-controls="navLinks"
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <main>
        <ImportedSectionWhatsAppInstagramYFacebook />
        <section
          className="section sac-omnicanal-intro relative [scroll-margin-top:110px]"
          id="operacion-omnicanal"
        >
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head text-center">
              <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                Una sola operación para todos tus canales
              </span>
              <h2>
                El canal cambia. La forma de trabajar de tu equipo permanece
                organizada.
              </h2>
              <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                IMPULSA SAC reúne las conversaciones compatibles en una bandeja
                central para que los equipos mantengan responsables, estados,
                contexto y próximos pasos bajo una misma lógica operacional.
              </p>
            </header>
            <div className="sac-omnicanal-value-grid grid gap-[16px]">
              <article className="[background:rgb(255,255,255)]">
                <h3>Menos cambio de contexto</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  El equipo atiende desde una plataforma sin mantener varias
                  pestañas abiertas durante toda la jornada.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Una operación consistente</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Aplica criterios comunes de asignación, derivación y
                  seguimiento en los canales compatibles.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Responsabilidad visible</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Cada conversación puede mantener un equipo, agente y estado
                  según la configuración disponible.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Humanos e IA coordinados</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Los agentes humanos y de IA pueden participar de acuerdo con
                  el canal, caso y reglas implementadas.
                </p>
              </article>
            </div>
          </div>
        </section>
        <ImportedSectionDesdeElMensajeEn />
        <ImportedSectionTodasLasConversacionesEn />
        <ImportedSectionCentralizarNoSignificaPerder />
        <section className="section sac-omnicanal-rules relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="sac-omnicanal-split items-center grid gap-[clamp(32px,6vw,88px)]">
              <div>
                <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                  Reglas operacionales
                </span>
                <h2>
                  Aplica una misma lógica de atención a los canales compatibles.
                </h2>
                <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                  Organiza responsables, equipos, estados y derivaciones
                  utilizando criterios comunes, sin construir una operación
                  distinta para cada aplicación.
                </p>
                <p className="sac-omnicanal-note [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
                  Las reglas disponibles y su aplicación pueden variar según el
                  canal y la configuración implementada.
                </p>
              </div>
              <div
                className="sac-omnicanal-rules-card content-center rounded-[17px] grid gap-[11px] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
                role="group"
                aria-label="Reglas operacionales ilustrativas"
              >
                <b className="rounded-[9px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.82rem]">
                  Conversación entrante
                </b>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Canal y estado disponibles
                </span>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Equipo o agente responsable
                </span>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Asignación o derivación habilitada
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="section sac-omnicanal-multiagent relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="sac-omnicanal-split sac-omnicanal-split--reverse items-center grid gap-[clamp(32px,6vw,88px)]">
              <div>
                <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                  Multiagente en todos tus canales
                </span>
                <h2>
                  Organiza personas y áreas alrededor de una sola bandeja.
                </h2>
                <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                  Distintos agentes y equipos pueden atender las conversaciones
                  correspondientes a ventas, servicio, soporte o postventa según
                  sus responsabilidades.
                </p>
                <a
                  className="sac-omnicanal-link"
                  href="/sac/whatsapp-multiagente"
                >
                  Conocer WhatsApp Multiagente
                </a>
              </div>
              <div
                className="sac-omnicanal-people-card content-center rounded-[17px] grid gap-[11px] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
                role="group"
                aria-label="Roles ilustrativos de una operación omnicanal"
              >
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Agente · conversaciones asignadas
                </span>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Supervisor · operación bajo su alcance
                </span>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Administrador · configuración disponible
                </span>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionEntregaCadaConversaciN />
        <section className="section sac-omnicanal-collaboration relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="sac-omnicanal-split sac-omnicanal-split--reverse items-center grid gap-[clamp(32px,6vw,88px)]">
              <div>
                <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                  Colaboración entre áreas
                </span>
                <h2>
                  El cliente no debería reconstruir su historia cada vez que
                  cambia el responsable.
                </h2>
                <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                  Cuando una conversación pasa de ventas a soporte o postventa,
                  los usuarios autorizados pueden continuar desde los mensajes y
                  antecedentes disponibles.
                </p>
              </div>
              <div
                className="sac-omnicanal-collaboration-card content-center rounded-[17px] grid gap-[11px] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
                role="group"
                aria-label="Continuidad ilustrativa entre equipos"
              >
                <b className="rounded-[9px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.82rem]">
                  Ventas
                </b>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Derivación con canal y contexto disponibles
                </span>
                <b className="rounded-[9px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.82rem]">
                  Soporte o postventa
                </b>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionCombinaAutomatizaciNY />
        <section className="section sac-omnicanal-history relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="sac-omnicanal-split items-center grid gap-[clamp(32px,6vw,88px)]">
              <div>
                <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                  Historial y contexto
                </span>
                <h2>
                  Cada conversación aporta información a la relación con el
                  cliente.
                </h2>
                <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                  Los usuarios autorizados pueden consultar los mensajes,
                  responsables, estados y antecedentes disponibles antes de
                  continuar la atención.
                </p>
                <p className="sac-omnicanal-note [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
                  La relación entre identidades y registros de cliente depende
                  de los datos e integración implementada.
                </p>
              </div>
              <div
                className="sac-omnicanal-history-card content-center rounded-[17px] grid gap-[11px] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
                role="group"
                aria-label="Contexto de conversación ilustrativo"
              >
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Canal de origen e historial disponible
                </span>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Responsable, equipo y estado
                </span>
                <span className="rounded-[9px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
                  Antecedentes asociados según integración
                </span>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionComprendeLaAtenciN />
        <section className="section sac-omnicanal-workspace relative [background:rgb(246,251,254)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head text-center">
              <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                Una sola plataforma de trabajo
              </span>
              <h2>Menos pestañas abiertas. Más continuidad en la atención.</h2>
              <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                El equipo puede revisar, responder, asignar y derivar
                conversaciones desde una misma interfaz, reduciendo cambios
                innecesarios entre herramientas.
              </p>
            </header>
          </div>
        </section>
        <section className="section sac-omnicanal-areas relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head text-center">
              <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                Una operación para distintas áreas
              </span>
              <h2>La omnicanalidad conecta todo el recorrido de atención.</h2>
            </header>
            <div className="sac-omnicanal-use-grid grid gap-[14px]">
              <article className="[background:rgb(255,255,255)]">
                <h3>Ventas</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Recibe consultas, asigna ejecutivos y continúa el seguimiento
                  desde el canal elegido por el prospecto.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Atención al cliente</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Organiza solicitudes, responsables y estados dentro de una
                  bandeja compartida.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Soporte</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Deriva casos hacia especialistas conservando los antecedentes
                  disponibles.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Postventa</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Mantén seguimientos y nuevas solicitudes relacionados con
                  clientes existentes.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section sac-omnicanal-meta relative [background:rgb(246,251,254)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head text-center">
              <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                Canales de Meta
              </span>
              <h2>
                Conecta los canales empresariales mediante las integraciones
                disponibles.
              </h2>
              <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
                IMPULSA SAC utiliza las conexiones oficiales disponibles para
                incorporar WhatsApp, Instagram y Facebook dentro de la operación
                contratada.
              </p>
              <p className="sac-omnicanal-note [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
                La habilitación, permisos, cuentas, plantillas, costos y
                políticas dependen de Meta, de cada canal y del alcance
                contratado.
              </p>
            </header>
          </div>
        </section>
        <section className="section sac-omnicanal-use-cases relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head text-center">
              <h2>Atención omnicanal para distintos modelos de operación.</h2>
            </header>
            <div className="sac-omnicanal-use-grid grid gap-[14px]">
              <article className="[background:rgb(255,255,255)]">
                <h3>Venta consultiva</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Centraliza consultas provenientes de distintos canales y
                  distribúyelas entre los ejecutivos correspondientes.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Servicio al cliente</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Organiza solicitudes por estados, responsables y equipos de
                  atención.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Soporte técnico</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Deriva conversaciones hacia especialistas manteniendo el
                  contexto disponible.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Postventa</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Gestiona nuevas consultas y seguimientos de clientes después
                  del cierre.
                </p>
              </article>
              <article className="[background:rgb(255,255,255)]">
                <h3>Operación humano–IA</h3>
                <p className="[font-size:0.9rem] [line-height:1.6]">
                  Combina agentes de IA y personas según el canal y tipo de
                  conversación.
                </p>
              </article>
            </div>
          </div>
        </section>
        <ImportedSectionConfiguramosLaOperaciN />
        <section className="section sac-omnicanal-cta relative text-center [background:rgb(244,249,252)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Conversemos
            </span>
            <h2>
              Centraliza WhatsApp, Instagram y Facebook en una sola operación.
            </h2>
            <p className="max-w-[660px] [line-height:1.65]">
              Revisamos tus canales, equipos y reglas de atención para mostrarte
              una configuración omnicanal alineada con tu empresa.
            </p>
            <a
              className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
              href="/contacto?producto=sac"
            >
              Solicitar demostración{" "}
              <svg className="h-[18px] w-[18px]" aria-hidden="true">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <ImportedFooter />
      <a
        className="wa-float place-items-center [z-index:200]"
        aria-label="Escríbenos por WhatsApp"
        href="https://wa.me/13022795523?text=Hola%2C%20me%20interesan%20las%20soluciones%20de%20IMPULSA%20Suite"
        rel="noopener"
        target="_blank"
      >
        <svg className="[fill:rgb(255,255,255)]" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.748-.983zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon428642107093"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon211668989267"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionWhatsAppInstagramYFacebook() {
  return (
    <section className="section sac-atmospheric-hero sac-omnicanal-hero isolate relative [overflow:hidden]">
      <div
        className="absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_82%)] [inset:0px] [z-index:-2]"
        aria-hidden="true"
      />
      <div
        className="sac-atmospheric-hero__grid absolute [background-image:linear-gradient(rgba(47,128,176,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(47,128,176,0.08)_1px,transparent_1px)] [background-size:42px_42px] [inset:0px] [mask-image:linear-gradient(rgb(0,0,0)_0%,transparent_76%)] [z-index:-1]"
        aria-hidden="true"
      />
      <div
        className={"\x63ontainer relative [max-width:var(--max)] [z-index:1]"}
      >
        <a
          className="sac-omnicanal-back [font-size:0.88rem]"
          href="/sac/producto"
        >
          ← Volver a funcionalidades de SAC
        </a>
        <div className="sac-omnicanal-hero__grid items-center grid gap-[clamp(32px,6vw,88px)]">
          <div>
            <span className="feat-tag items-center inline-flex gap-[8px] uppercase [color:var(--c)] [font-family:Poppins] [font-size:0.76rem] [font-weight:700] [letter-spacing:0.12em]">
              Atención omnicanal
            </span>
            <h1>
              WhatsApp, Instagram y Facebook en{" "}
              <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
                una sola operación de atención
              </span>
              .
            </h1>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Centraliza conversaciones, equipos, asignaciones, reglas y agentes
              de IA para gestionar tus canales sin cambiar constantemente de
              pestaña o aplicación.
            </p>
            <a
              className="btn btn-secondary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
              href="#operacion-omnicanal"
            >
              Explorar la operación omnicanal{" "}
              <svg className="h-[18px] w-[18px]" aria-hidden="true">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
          <div
            className="sac-omnicanal-operation rounded-[20px] grid gap-[10px] [background:rgb(255,255,255)] [border:1px_solid_rgb(216,232,241)]"
            role="group"
            aria-label="Bandeja omnicanal ilustrativa con conversaciones de WhatsApp, Instagram y Facebook"
          >
            <header className="flex gap-[10px] justify-between [border-bottom:1px_solid_rgb(230,238,243)] [font-family:Poppins,sans-serif] [font-size:0.8rem]">
              <b className="block [font-size:0.8rem]">Bandeja omnicanal</b>
              <span className="[color:var(--muted)] [font-size:0.66rem]">
                Datos ilustrativos
              </span>
            </header>
            <article className="items-center grid gap-[10px] [background:rgb(248,251,253)]">
              <span className="sac-omnicanal-channel items-center rounded-[999px] inline-flex justify-center whitespace-nowrap [background:rgb(231,248,237)] [color:rgb(24,122,60)] [font-family:Poppins,sans-serif] [font-size:0.61rem] [font-weight:700]">
                WhatsApp
              </span>
              <div>
                <b className="block [font-size:0.8rem]">
                  Solicitud de cotización
                </b>
                <small className="block [color:var(--muted)] [font-size:0.68rem]">
                  Equipo comercial · Agente humano
                </small>
              </div>
              <em className="not-italic [color:var(--blue)] [font-size:0.66rem] [font-weight:700] [@media(max-width:620px)]:justify-self-start">
                En atención
              </em>
            </article>
            <article className="items-center grid gap-[10px] [background:rgb(248,251,253)]">
              <span className="sac-omnicanal-channel items-center rounded-[999px] inline-flex justify-center whitespace-nowrap [background:rgb(251,234,247)] [color:rgb(158,54,127)] [font-family:Poppins,sans-serif] [font-size:0.61rem] [font-weight:700]">
                Instagram
              </span>
              <div>
                <b className="block [font-size:0.8rem]">
                  Consulta por un producto
                </b>
                <small className="block [color:var(--muted)] [font-size:0.68rem]">
                  Agente IA · Primera atención
                </small>
              </div>
              <em className="not-italic [color:var(--blue)] [font-size:0.66rem] [font-weight:700] [@media(max-width:620px)]:justify-self-start">
                Pendiente
              </em>
            </article>
            <article className="items-center grid gap-[10px] [background:rgb(248,251,253)]">
              <span className="sac-omnicanal-channel items-center rounded-[999px] inline-flex justify-center whitespace-nowrap [background:rgb(231,240,252)] [color:rgb(40,102,180)] [font-family:Poppins,sans-serif] [font-size:0.61rem] [font-weight:700]">
                Facebook
              </span>
              <div>
                <b className="block [font-size:0.8rem]">
                  Solicitud de postventa
                </b>
                <small className="block [color:var(--muted)] [font-size:0.68rem]">
                  Equipo de servicio · Agente humano
                </small>
              </div>
              <em className="not-italic [color:var(--blue)] [font-size:0.66rem] [font-weight:700] [@media(max-width:620px)]:justify-self-start">
                Asignada
              </em>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDesdeElMensajeEn() {
  return (
    <section
      className="section sac-omnicanal-how relative [background:rgb(246,251,254)]"
      id="como-funciona"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header className="section-head text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Cómo funciona
          </span>
          <h2>
            Desde el mensaje en cualquier canal hasta el equipo que debe
            atenderlo.
          </h2>
        </header>
        <ol className="sac-omnicanal-steps grid gap-[13px] list-none">
          <li className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_rgb(223,234,240)]">
            <b className="rounded-[50%] grid h-[34px] place-items-center w-[34px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.75rem]">
              01
            </b>
            <h3>El cliente utiliza su canal</h3>
            <p className="[font-size:0.82rem] [line-height:1.55]">
              La conversación ingresa desde WhatsApp, Instagram o Facebook
              mediante la conexión correspondiente.
            </p>
          </li>
          <li className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_rgb(223,234,240)]">
            <b className="rounded-[50%] grid h-[34px] place-items-center w-[34px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.75rem]">
              02
            </b>
            <h3>IMPULSA identifica el canal y contexto</h3>
            <p className="[font-size:0.82rem] [line-height:1.55]">
              La bandeja muestra el origen y los datos disponibles para orientar
              la atención.
            </p>
          </li>
          <li className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_rgb(223,234,240)]">
            <b className="rounded-[50%] grid h-[34px] place-items-center w-[34px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.75rem]">
              03
            </b>
            <h3>Se aplican las reglas operacionales</h3>
            <p className="[font-size:0.82rem] [line-height:1.55]">
              La conversación puede asignarse o derivarse mediante las opciones
              habilitadas para ese canal.
            </p>
          </li>
          <li className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_rgb(223,234,240)]">
            <b className="rounded-[50%] grid h-[34px] place-items-center w-[34px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.75rem]">
              04
            </b>
            <h3>Un humano o agente de IA atiende</h3>
            <p className="[font-size:0.82rem] [line-height:1.55]">
              El responsable continúa la conversación desde la plataforma según
              el modelo configurado.
            </p>
          </li>
          <li className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_rgb(223,234,240)]">
            <b className="rounded-[50%] grid h-[34px] place-items-center w-[34px] [background:var(--blue)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.75rem]">
              05
            </b>
            <h3>El resultado queda disponible</h3>
            <p className="[font-size:0.82rem] [line-height:1.55]">
              El canal, historial, responsable y estado permanecen disponibles
              para seguimiento y supervisión.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionTodasLasConversacionesEn() {
  return (
    <section className="section sac-omnicanal-inbox relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-omnicanal-split items-center grid gap-[clamp(32px,6vw,88px)]">
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Bandeja omnicanal
            </span>
            <h2>Todas las conversaciones en una sola vista operacional.</h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Consulta y gestiona WhatsApp, Instagram y Facebook sin separar el
              trabajo del equipo en distintas aplicaciones.
            </p>
          </div>
          <div
            className="sac-omnicanal-inbox-card rounded-[16px] [background:rgb(255,255,255)] [border:1px_solid_rgb(220,233,240)] [overflow:hidden]"
            role="group"
            aria-label="Bandeja omnicanal ilustrativa"
          >
            <header className="flex gap-[10px] justify-between [border-bottom:1px_solid_rgb(230,238,243)] [font-family:Poppins,sans-serif] [font-size:0.8rem]">
              <b>Conversaciones</b>
              <span className="[color:var(--muted)] [font-size:0.66rem]">
                Datos ilustrativos
              </span>
            </header>
            <div className="sac-omnicanal-inbox-card__body grid min-h-[270px]">
              <aside className="content-start grid gap-[7px] [background:rgb(241,247,251)] [font-size:0.67rem] [font-weight:700] [@media(max-width:620px)]:grid-cols-[repeat(2,1fr)]">
                <span className="rounded-[7px] [background:rgb(255,255,255)]">
                  Todos los canales
                </span>
                <span className="rounded-[7px] [background:rgb(255,255,255)]">
                  Abiertas
                </span>
                <span className="rounded-[7px] [background:rgb(255,255,255)]">
                  Asignadas
                </span>
                <span className="rounded-[7px] [background:rgb(255,255,255)]">
                  Pendientes
                </span>
              </aside>
              <div className="sac-omnicanal-inbox-card__list content-start grid [gap:1px]">
                <p className="rounded-[7px] grid gap-[3px] [background:rgb(234,244,251)] [font-size:0.67rem]">
                  <b>WhatsApp</b>
                  <span className="[color:var(--muted)]">
                    Solicitud de cotización
                  </span>
                </p>
                <p className="rounded-[7px] grid gap-[3px] [font-size:0.67rem]">
                  <b>Instagram</b>
                  <span className="[color:var(--muted)]">
                    Consulta por un producto
                  </span>
                </p>
                <p className="rounded-[7px] grid gap-[3px] [font-size:0.67rem]">
                  <b>Facebook</b>
                  <span className="[color:var(--muted)]">
                    Solicitud de postventa
                  </span>
                </p>
              </div>
              <article>
                <b>Consulta por un producto</b>
                <small className="block [color:var(--muted)] [font-size:0.65rem]">
                  Origen: Instagram · Responsable: Equipo comercial
                </small>
                <p className="rounded-[9px] [background:rgb(237,246,251)] [font-size:0.74rem]">
                  Necesito conocer las opciones disponibles.
                </p>
                <em className="not-italic [color:var(--blue)] [font-size:0.67rem] [font-weight:700]">
                  Estado: en atención
                </em>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCentralizarNoSignificaPerder() {
  return (
    <section className="section sac-omnicanal-origin relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-omnicanal-split sac-omnicanal-split--reverse items-center grid gap-[clamp(32px,6vw,88px)]">
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Cada canal conserva su identidad
            </span>
            <h2>
              Centralizar no significa perder el origen de la conversación.
            </h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Cada atención mantiene identificado el canal desde el cual
              escribió el cliente para que el equipo comprenda el contexto y
              utilice las acciones disponibles.
            </p>
            <p className="sac-omnicanal-note [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
              Las capacidades, ventanas de atención y políticas dependen de cada
              canal y de Meta.
            </p>
          </div>
          <div
            className="sac-omnicanal-origin-card content-center rounded-[17px] grid gap-[11px] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
            role="group"
            aria-label="Canales compatibles de la operación omnicanal"
          >
            <span className="sac-omnicanal-channel items-center rounded-[999px] inline-flex justify-center justify-self-center whitespace-nowrap [background:rgb(231,248,237)] [color:rgb(24,122,60)] [font-family:Poppins,sans-serif] [font-size:0.75rem] [font-weight:700]">
              WhatsApp · Business Platform
            </span>
            <span className="sac-omnicanal-channel items-center rounded-[999px] inline-flex justify-center justify-self-center whitespace-nowrap [background:rgb(251,234,247)] [color:rgb(158,54,127)] [font-family:Poppins,sans-serif] [font-size:0.75rem] [font-weight:700]">
              Instagram · mensajes compatibles
            </span>
            <span className="sac-omnicanal-channel items-center rounded-[999px] inline-flex justify-center justify-self-center whitespace-nowrap [background:rgb(231,240,252)] [color:rgb(40,102,180)] [font-family:Poppins,sans-serif] [font-size:0.75rem] [font-weight:700]">
              Facebook · Messenger compatible
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEntregaCadaConversaciN() {
  return (
    <section className="section sac-omnicanal-routing relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-omnicanal-split items-center grid gap-[clamp(32px,6vw,88px)]">
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Asignación y derivación
            </span>
            <h2>Entrega cada conversación al equipo que puede resolverla.</h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Asigna o transfiere conversaciones entre agentes y áreas
              manteniendo el canal, estado e historial disponible.
            </p>
            <p className="sac-omnicanal-note [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
              Ejemplo ilustrativo. Las opciones de distribución dependen de la
              configuración implementada.
            </p>
          </div>
          <div
            className="sac-omnicanal-routing-card content-center rounded-[17px] grid gap-[11px] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
            role="group"
            aria-label="Flujos ilustrativos de asignación"
          >
            <span className="rounded-[9px] grid gap-[7px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
              Instagram · Consulta comercial{" "}
              <b className="rounded-[9px] [background:rgb(234,244,251)] [color:var(--blue)] [font-family:Poppins,sans-serif] [font-size:0.72rem]">
                Equipo Ventas
              </b>
            </span>
            <span className="rounded-[9px] grid gap-[7px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
              Facebook · Solicitud técnica{" "}
              <b className="rounded-[9px] [background:rgb(234,244,251)] [color:var(--blue)] [font-family:Poppins,sans-serif] [font-size:0.72rem]">
                Equipo Soporte
              </b>
            </span>
            <span className="rounded-[9px] grid gap-[7px] [background:rgb(255,255,255)] [font-size:0.78rem] [font-weight:700]">
              WhatsApp · Seguimiento de cliente{" "}
              <b className="rounded-[9px] [background:rgb(234,244,251)] [color:var(--blue)] [font-family:Poppins,sans-serif] [font-size:0.72rem]">
                Postventa
              </b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCombinaAutomatizaciNY() {
  return (
    <section className="section sac-omnicanal-human-ai relative [background:rgb(246,251,254)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header className="section-head text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Agentes humanos + agentes de IA
          </span>
          <h2>
            Combina automatización y atención humana dentro de la operación
            omnicanal.
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Los agentes de IA pueden participar en los canales y escenarios
            habilitados, mientras las personas intervienen cuando una
            conversación requiere criterio, negociación o una gestión
            especializada.
          </p>
        </header>
        <div className="sac-omnicanal-value-grid grid gap-[16px]">
          <article className="[background:rgb(255,255,255)]">
            <h3>IA como primera atención</h3>
            <p className="[font-size:0.9rem] [line-height:1.6]">
              Atiende consultas iniciales en los canales compatibles y deriva
              según la configuración disponible.
            </p>
          </article>
          <article className="[background:rgb(255,255,255)]">
            <h3>IA fuera de horario</h3>
            <p className="[font-size:0.9rem] [line-height:1.6]">
              Mantiene una atención configurada cuando el equipo humano no se
              encuentra disponible.
            </p>
          </article>
          <article className="[background:rgb(255,255,255)]">
            <h3>Atención humana</h3>
            <p className="[font-size:0.9rem] [line-height:1.6]">
              Los agentes continúan las conversaciones que requieren análisis,
              negociación o resolución especializada.
            </p>
          </article>
          <article className="[background:rgb(255,255,255)]">
            <h3>Handoff humano–IA</h3>
            <p className="[font-size:0.9rem] [line-height:1.6]">
              La conversación puede cambiar de responsable manteniendo el
              historial disponible cuando esa capacidad está habilitada.
            </p>
          </article>
        </div>
        <p className="sac-omnicanal-note sac-omnicanal-note--center max-w-[720px] text-center [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
          Las capacidades de IA, canales disponibles y consumo dependen del plan
          y configuración contratados.
        </p>
      </div>
    </section>
  );
}

function ImportedSectionComprendeLaAtenciN() {
  return (
    <section className="section sac-omnicanal-supervision relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-omnicanal-split sac-omnicanal-split--reverse items-center grid gap-[clamp(32px,6vw,88px)]">
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Visibilidad operacional
            </span>
            <h2>
              Comprende la atención completa sin revisar cada aplicación por
              separado.
            </h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Supervisores y responsables pueden consultar conversaciones,
              estados, equipos y canales dentro del alcance definido para su
              perfil.
            </p>
            <p className="sac-omnicanal-note [color:var(--muted)] [font-size:0.86rem] [line-height:1.65]">
              Los indicadores y filtros disponibles dependen del plan y de la
              configuración implementada.
            </p>
          </div>
          <div
            className="sac-omnicanal-kpis content-center rounded-[17px] grid gap-[11px] grid-cols-[repeat(3,1fr)] text-center [background:linear-gradient(145deg,rgb(234,245,251),rgb(255,255,255))] [border:1px_solid_rgb(216,232,241)]"
            role="group"
            aria-label="Indicadores operacionales ilustrativos"
          >
            <header className="flex gap-[10px] justify-between [border-bottom:1px_solid_rgb(230,238,243)] [font-family:Poppins,sans-serif] [font-size:0.8rem] [grid-column:1/-1]">
              <b>Resumen operacional</b>
              <span className="[color:var(--muted)] [font-size:0.66rem]">
                Datos ilustrativos
              </span>
            </header>
            <span className="rounded-[10px] grid gap-[4px] [background:rgb(255,255,255)] [font-size:0.7rem]">
              <b className="[color:var(--blue)] [font-family:Poppins,sans-serif] [font-size:1.4rem]">
                12
              </b>{" "}
              abiertas
            </span>
            <span className="rounded-[10px] grid gap-[4px] [background:rgb(255,255,255)] [font-size:0.7rem]">
              <b className="[color:var(--blue)] [font-family:Poppins,sans-serif] [font-size:1.4rem]">
                4
              </b>{" "}
              pendientes
            </span>
            <span className="rounded-[10px] grid gap-[4px] [background:rgb(255,255,255)] [font-size:0.7rem]">
              <b className="[color:var(--blue)] [font-family:Poppins,sans-serif] [font-size:1.4rem]">
                3
              </b>{" "}
              sin asignar
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConfiguramosLaOperaciN() {
  return (
    <section className="section sac-omnicanal-implementation relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-omnicanal-implementation__panel rounded-[22px] grid gap-[clamp(25px,5vw,70px)] [background:rgb(23,58,84)] [color:rgb(255,255,255)]">
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Implementación y acompañamiento
            </span>
            <h2>
              Configuramos la operación omnicanal según tus canales, equipos y
              procesos.
            </h2>
            <p className="lead max-w-[620px] [color:rgb(217,237,248)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Revisamos cuentas, usuarios, áreas, reglas, horarios, inteligencia
              artificial y objetivos de atención para diseñar una operación
              centralizada.
            </p>
            <p className="sac-omnicanal-note [color:rgb(217,237,248)] [font-size:0.86rem] [line-height:1.65]">
              Canales, cuentas, usuarios, mensajes, agentes de IA,
              automatizaciones, costos de Meta e integraciones dependen del plan
              y alcance contratado.
            </p>
          </div>
          <ol className="grid gap-[14px] list-none">
            <li className="rounded-[12px] flex gap-[12px] [background:rgba(255,255,255,0.1)]">
              <b className="rounded-[50%] grid flex-[0_0_31px] h-[31px] place-items-center [background:rgb(255,255,255)] [color:var(--blue)] [font-size:0.68rem]">
                01
              </b>
              <div>
                <h3>Entendemos los canales</h3>
                <p className="[font-size:0.78rem] [line-height:1.5]">
                  Revisamos las cuentas, tipos de conversación, volumen y áreas
                  que participan.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] flex gap-[12px] [background:rgba(255,255,255,0.1)]">
              <b className="rounded-[50%] grid flex-[0_0_31px] h-[31px] place-items-center [background:rgb(255,255,255)] [color:var(--blue)] [font-size:0.68rem]">
                02
              </b>
              <div>
                <h3>Diseñamos la operación</h3>
                <p className="[font-size:0.78rem] [line-height:1.5]">
                  Definimos equipos, responsables, estados, visibilidad y
                  criterios de distribución.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] flex gap-[12px] [background:rgba(255,255,255,0.1)]">
              <b className="rounded-[50%] grid flex-[0_0_31px] h-[31px] place-items-center [background:rgb(255,255,255)] [color:var(--blue)] [font-size:0.68rem]">
                03
              </b>
              <div>
                <h3>Conectamos y validamos</h3>
                <p className="[font-size:0.78rem] [line-height:1.5]">
                  Configuramos los canales compatibles y probamos los flujos
                  antes de la puesta en marcha.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] flex gap-[12px] [background:rgba(255,255,255,0.1)]">
              <b className="rounded-[50%] grid flex-[0_0_31px] h-[31px] place-items-center [background:rgb(255,255,255)] [color:var(--blue)] [font-size:0.68rem]">
                04
              </b>
              <div>
                <h3>Capacitamos y acompañamos</h3>
                <p className="[font-size:0.78rem] [line-height:1.5]">
                  Formamos al equipo y revisamos ajustes a medida que evoluciona
                  la operación.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer [background:rgb(6,55,61)] [color:rgb(209,229,229)] [font-family:Roboto,Arial,sans-serif]">
      <div className="suite-container">
        <div className="footer-grid grid">
          <div className="[@media(max-width:560px)]:[grid-column:1/-1] [@media(max-width:860px)]:[grid-column:1/-1]">
            <img
              className="footer-brand w-[180px] [height:auto]"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="[color:rgb(168,199,198)] [font-size:0.88rem] [line-height:1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex flex-wrap gap-[9px]">
              <img
                className="max-h-[30px] object-contain [filter:brightness(0)_invert(1)]"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="[border-left:1px_solid_rgba(255,255,255,0.2)] [color:rgb(255,255,255)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
                Meta
                <br />
                <small className="[color:rgb(168,199,198)] [font-weight:400]">
                  Business Partner
                </small>
              </span>
            </div>
          </div>
          <div>
            <h3>Productos</h3>
            <a className="[font-size:0.85rem]" href="/crm">
              IMPULSA CRM
            </a>
            <a className="[font-size:0.85rem]" href="/sac">
              IMPULSA SAC
            </a>
            <a className="[font-size:0.85rem]" href="/complementos">
              Complementos
            </a>
            <a className="[font-size:0.85rem]" href="/metodologia">
              Metodología
            </a>
          </div>
          <div>
            <h3>Empresa</h3>
            <a className="[font-size:0.85rem]" href="/nosotros">
              Nosotros
            </a>
            <a
              className="[font-size:0.85rem]"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a className="[font-size:0.85rem]" href="/trabaja-con-nosotros">
              Trabaja con nosotros
            </a>
            <span className="footer-legal-links block [color:rgb(183,209,208)] [font-size:0.85rem]">
              <a
                className="[font-size:0.85rem]"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="[font-size:0.85rem]"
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
              className="[font-size:0.85rem]"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a2a569-7b5f-7f08-8dc8-8404b8720999"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="[font-size:0.85rem]"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="[font-size:0.85rem]"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a className="[font-size:0.85rem]" href="/lp/partner">
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom flex-wrap gap-[20px] justify-between [border-top:1px_solid_rgba(255,255,255,0.13)] [color:rgb(151,185,184)] [font-size:0.75rem] [@media(max-width:560px)]:[line-height:1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials items-center gap-[12px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex-row! [@media(max-width:560px)]:flex-nowrap"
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
                className="h-[16px] w-[16px] [fill:currentcolor]"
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
                className="h-[16px] w-[16px] [fill:currentcolor]"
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
                className="h-[16px] w-[16px] [fill:currentcolor]"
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
                className="h-[16px] w-[16px] [fill:currentcolor]"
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
