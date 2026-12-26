import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/crm.jerarquia.css?raw";

export const Route = createFileRoute("/crm_/jerarquia")({
  head: () => ({
    meta: [
      { title: "Roles, jerarquías y permisos comerciales | IMPULSA CRM" },
      {
        name: "description",
        content: "Roles, jerarquías y permisos comerciales | IMPULSA CRM",
      },
      {
        property: "og:title",
        content: "Roles, jerarquías y permisos comerciales | IMPULSA CRM",
      },
      {
        property: "og:description",
        content: "Roles, jerarquías y permisos comerciales | IMPULSA CRM",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "crm-page" },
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
          <symbol id="i-cal" viewBox="0 0 24 24">
            <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
            <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
          </symbol>
          <symbol id="i-doc" viewBox="0 0 24 24">
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h5" />
          </symbol>
          <symbol id="i-box" viewBox="0 0 24 24">
            <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
            <path d="M3 8l9 5 9-5M12 13v8" />
          </symbol>
          <symbol id="i-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </symbol>
          <symbol id="i-image" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.8" />
            <path d="M21 16l-5-5L4 20" />
          </symbol>
          <symbol id="i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.5 2" />
          </symbol>
          <symbol id="i-tag" viewBox="0 0 24 24">
            <path d="M3.5 12.5 11 5h7.5V12.5L11 20z" />
            <circle cx="15.5" cy="9" r="1.3" />
          </symbol>
          <symbol id="i-refresh" viewBox="0 0 24 24">
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8M21 4v4h-4M3 20v-4h4" />
          </symbol>
          <symbol id="i-case" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="13" rx="2.5" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12.5h18" />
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
          <a aria-label="IMPULSA CRM" href="/crm">
            <img
              className="logo-img"
              style={{ height: "30px" }}
              width={200}
              height={46}
              src="/site-assets/faac205b258e3e76.png"
              alt="IMPULSA CRM"
            />
          </a>
          <div className="nav-links" id="navLinks">
            <a href="/">Inicio</a>
            <a href="/crm">CRM</a>
            <a className="active" aria-current="page" href="/crm/producto">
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
                aria-controls="crmSolutionsMenu"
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
                id="crmSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="410"
              >
                <div className="solutions-menu__column">
                  <p>Plataforma</p>
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="/crm"
                  >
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
            <a href="/crm/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a2a0a2-41e6-7c9c-b142-ad5f07a6643a"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
          </div>
          <div className="nav-right">
            <a className="nav-cta" href="/contacto?producto=crm">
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
      <main className="crm-hierarchy-page">
        <ImportedSectionCadaPersonaAccedeA />
        <ImportedSectionNoTodosLosIntegrantes />
        <ImportedSectionDeLaEstructuraOrganizacional />
        <ImportedSectionUnaMismaOperaciN />
        <ImportedSectionConfiguraQuPuedeConsultar />
        <ImportedSectionReduceCrucesDeResponsabilidad />
        <section className="section crm-hierarchy-ecosystem relative [background:rgb(244,251,250)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head max-w-[720px] text-center">
              <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                Una estructura aplicada a todo el CRM
              </span>
              <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
                Los roles y permisos acompañan la gestión comercial completa.
              </h2>
            </header>
            <div className="crm-hierarchy-links flex flex-wrap gap-[9px] justify-center">
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/clientes"
              >
                Clientes y contactos
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/embudos"
              >
                Embudos comerciales
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/actividades"
              >
                Actividades y calendario
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/cotizaciones"
              >
                Cotizaciones
              </a>
            </div>
          </div>
        </section>
        <section className="section crm-hierarchy-governance relative [background:var(--grad-dark)] [color:rgb(255,255,255)]">
          <div className={"\x63ontainer max-w-[820px]"}>
            <div>
              <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
                Control y gobierno
              </span>
              <h2 className="[font-size:clamp(2rem,3.5vw,3rem)]">
                Los permisos ayudan a ordenar el acceso, pero requieren una
                configuración responsable.
              </h2>
              <p className="[color:rgb(204,227,225)] [line-height:1.65]">
                La empresa debe revisar periódicamente usuarios, roles,
                responsables y accesos para mantener la configuración alineada
                con su estructura organizacional.
              </p>
              <p className="crm-hierarchy-note [background:rgba(255,255,255,0.08)] [border-left:3px_solid_var(--ch)] [color:rgb(255,255,255)] [font-size:0.82rem] [line-height:1.65]">
                La disponibilidad de registros de auditoría y controles
                específicos depende de las capacidades y alcance contratado.
              </p>
            </div>
          </div>
        </section>
        <ImportedSectionVisibilidadAdaptableParaDistintas />
        <ImportedSectionConfiguramosIMPULSASegN />
        <section className="section crm-hierarchy-cta relative text-center [background:var(--teal-soft)]">
          <div className={"\x63ontainer max-w-[760px]"}>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Conversemos
            </span>
            <h2 className="[font-size:clamp(2rem,3.5vw,3rem)]">
              Organiza la visibilidad del CRM según tu estructura comercial.
            </h2>
            <p className="max-w-[650px] [line-height:1.65]">
              Revisamos cómo se distribuyen equipos, clientes y
              responsabilidades para mostrarte una configuración aplicable a tu
              operación.
            </p>
            <a
              className={
                "btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/contacto?producto=crm"
            >
              Solicitar demostración{" "}
              <svg className="h-[18px] w-[18px]">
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
        id="batBeacon699931167750"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon543324477991"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionCadaPersonaAccedeA() {
  return (
    <section className="section crm-atmospheric-hero--product crm-hierarchy-hero isolate relative [overflow:hidden]">
      <div
        className="pointer-events-none absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_58%)] [inset:0px] [z-index:0]"
        aria-hidden="true"
      />
      <div
        className={"\x63ontainer relative [max-width:var(--max)] [z-index:1]"}
      >
        <a
          className={
            "crm-hierarchy-back [font:600_0.8rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
          }
          href="/crm/producto"
        >
          ← Volver a funcionalidades de CRM
        </a>
        <div className="crm-hierarchy-hero__grid items-center grid gap-[clamp(34px,7vw,90px)]">
          <div className="reveal in">
            <span className="feat-tag items-center inline-flex gap-[8px] uppercase [color:var(--c)] [font-family:Poppins] [font-size:0.76rem] [font-weight:700] [letter-spacing:0.12em]">
              Roles, jerarquías y permisos
            </span>
            <h1 className="[font-size:clamp(2.4rem,5vw,4.25rem)]">
              Cada persona accede a{" "}
              <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
                la información que necesita
              </span>{" "}
              para vender y gestionar.
            </h1>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Organiza la visibilidad de clientes, oportunidades, actividades,
              reportes, módulos y acciones de acuerdo con las gerencias,
              jefaturas, equipos y ejecutivos de tu empresa.
            </p>
            <div className="crm-hierarchy-actions flex">
              <a
                className={
                  "btn btn-secondary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="#informacion-segun-rol"
              >
                Explorar niveles de visibilidad{" "}
                <svg className="h-[18px] w-[18px]">
                  <use {...({ href: "#i-arrow" } as any)} />
                </svg>
              </a>
            </div>
          </div>
          <div
            className="crm-hierarchy-tree reveal in rounded-[18px] [background:rgb(255,255,255)] [border:1px_solid_rgb(204,229,225)]"
            role="img"
            aria-label="Jerarquía comercial ilustrativa"
          >
            <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
              <b>Organización comercial</b>
              <span className="[color:var(--muted)] [font-size:0.58rem]">
                Datos ilustrativos
              </span>
            </header>
            <ol className="grid gap-[7px] list-none">
              <li className="grid gap-[3px] [background:rgb(243,250,249)] [border-left:3px_solid_var(--ch)] [border-radius:0px_8px_8px_0px]">
                <b className="[font-size:0.68rem]">Gerencia comercial</b>
                <small className="[color:var(--muted)] [font-size:0.56rem]">
                  Visión consolidada
                </small>
              </li>
              <li className="grid gap-[3px] [background:rgb(243,250,249)] [border-left:3px_solid_var(--ch)] [border-radius:0px_8px_8px_0px]">
                <b className="[font-size:0.68rem]">Jefatura de ventas</b>
                <small className="[color:var(--muted)] [font-size:0.56rem]">
                  Equipo y carteras asignadas
                </small>
              </li>
              <li className="grid gap-[3px] [background:rgb(243,250,249)] [border-left:3px_solid_var(--ch)] [border-radius:0px_8px_8px_0px]">
                <b className="[font-size:0.68rem]">Ejecutivo comercial</b>
                <small className="[color:var(--muted)] [font-size:0.56rem]">
                  Clientes y oportunidades bajo su responsabilidad
                </small>
              </li>
            </ol>
            <footer className="grid gap-[6px]">
              <p className="flex justify-between [border-top:1px_solid_rgb(226,238,236)] [font-size:0.6rem]">
                <span>Clientes</span>
                <b className="[color:var(--chd)]">Ver equipo</b>
              </p>
              <p className="flex justify-between [border-top:1px_solid_rgb(226,238,236)] [font-size:0.6rem]">
                <span>Oportunidades</span>
                <b className="[color:var(--chd)]">Crear y editar</b>
              </p>
              <p className="flex justify-between [border-top:1px_solid_rgb(226,238,236)] [font-size:0.6rem]">
                <span>Reportes</span>
                <b className="[color:var(--chd)]">Consultar</b>
              </p>
              <p className="flex justify-between [border-top:1px_solid_rgb(226,238,236)] [font-size:0.6rem]">
                <span>Configuración</span>
                <b className="[color:var(--chd)]">Sin acceso</b>
              </p>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNoTodosLosIntegrantes() {
  return (
    <section
      className="section crm-hierarchy-intro relative [scroll-margin-top:110px]"
      id="informacion-segun-rol"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header className="section-head max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Información según cada función
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            No todos los integrantes necesitan ver ni modificar lo mismo.
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            IMPULSA CRM permite estructurar la experiencia de cada usuario según
            sus responsabilidades, manteniendo la información necesaria para
            trabajar y limitando módulos o acciones que no corresponden a su
            función.
          </p>
        </header>
        <div className="crm-hierarchy-grid grid gap-[14px]">
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Responsabilidad clara</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Roles, jerarquías y responsables ayudan a organizar cómo se
              distribuye la gestión comercial.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Información relevante</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Cada nivel puede disponer de un alcance de información definido
              según la estructura configurada.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Acciones controladas</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Los módulos y acciones disponibles se alinean con las capacidades
              de cada rol.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Colaboración contextual</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Las áreas autorizadas consultan el contexto necesario para
              continuar la relación comercial.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDeLaEstructuraOrganizacional() {
  return (
    <section
      className="section crm-hierarchy-how relative [background:var(--gray-50)]"
      id="como-funciona"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header className="section-head max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Cómo funciona
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            De la estructura organizacional a la operación comercial.
          </h2>
        </header>
        <ol className="crm-hierarchy-steps grid gap-[14px] list-none">
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--ch)]">
            <b className="[color:var(--ch)] [font:700_0.68rem_Poppins,sans-serif]">
              01
            </b>
            <h3>Define los niveles</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Identifica gerencias, jefaturas, equipos y ejecutivos que
              participan en la operación.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--ch)]">
            <b className="[color:var(--ch)] [font:700_0.68rem_Poppins,sans-serif]">
              02
            </b>
            <h3>Asigna responsables</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Relaciona clientes, oportunidades y actividades con los
              responsables definidos.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--ch)]">
            <b className="[color:var(--ch)] [font:700_0.68rem_Poppins,sans-serif]">
              03
            </b>
            <h3>Configura la visibilidad</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Establece el alcance de información que requiere cada nivel para
              cumplir su función.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--ch)]">
            <b className="[color:var(--ch)] [font:700_0.68rem_Poppins,sans-serif]">
              04
            </b>
            <h3>Habilita capacidades</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Define módulos, registros o acciones disponibles de acuerdo con
              los roles configurados.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--ch)]">
            <b className="[color:var(--ch)] [font:700_0.68rem_Poppins,sans-serif]">
              05
            </b>
            <h3>Revisa y ajusta</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Actualiza la configuración cuando cambian equipos, carteras o
              responsabilidades.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionUnaMismaOperaciN() {
  return (
    <section className="section crm-hierarchy-roles relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="crm-hierarchy-split items-center grid gap-[clamp(34px,7vw,90px)]">
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Roles, jerarquías y permisos
            </span>
            <h2 className="[font-size:clamp(2rem,3.5vw,3rem)]">
              Una misma operación puede necesitar distintas vistas del mismo
              proceso comercial.
            </h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              La gerencia puede requerir información consolidada, la jefatura
              una vista de su equipo y cada ejecutivo una cartera enfocada. La
              disponibilidad se define según la configuración de la empresa.
            </p>
            <dl className="crm-hierarchy-definitions grid gap-[9px]">
              <div className="rounded-[8px] [background:rgb(244,250,249)]">
                <dt className="[color:var(--chd)] [font:700_0.7rem_Poppins,sans-serif]">
                  Rol
                </dt>
                <dd className="[color:var(--text)] [font-size:0.78rem] [line-height:1.5]">
                  Conjunto de capacidades y responsabilidades asignadas a un
                  tipo de usuario.
                </dd>
              </div>
              <div className="rounded-[8px] [background:rgb(244,250,249)]">
                <dt className="[color:var(--chd)] [font:700_0.7rem_Poppins,sans-serif]">
                  Jerarquía
                </dt>
                <dd className="[color:var(--text)] [font-size:0.78rem] [line-height:1.5]">
                  Relación organizacional entre gerencias, jefaturas, equipos y
                  ejecutivos.
                </dd>
              </div>
              <div className="rounded-[8px] [background:rgb(244,250,249)]">
                <dt className="[color:var(--chd)] [font:700_0.7rem_Poppins,sans-serif]">
                  Permiso
                </dt>
                <dd className="[color:var(--text)] [font-size:0.78rem] [line-height:1.5]">
                  Definición de módulos, registros o acciones que un usuario
                  puede utilizar.
                </dd>
              </div>
              <div className="rounded-[8px] [background:rgb(244,250,249)]">
                <dt className="[color:var(--chd)] [font:700_0.7rem_Poppins,sans-serif]">
                  Alcance de visibilidad
                </dt>
                <dd className="[color:var(--text)] [font-size:0.78rem] [line-height:1.5]">
                  Información que una persona puede consultar según la
                  configuración.
                </dd>
              </div>
            </dl>
          </div>
          <div
            className="crm-hierarchy-scopes rounded-[18px] grid gap-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgb(204,229,225)]"
            role="img"
            aria-label="Alcances de visibilidad ilustrativos"
          >
            <article className="rounded-[8px] grid gap-[3px] [background:rgb(244,250,249)]">
              <b className="[font-size:0.72rem]">Gerencia comercial</b>
              <span className="[color:var(--muted)] [font-size:0.6rem]">
                Información consolidada cuando se configura
              </span>
            </article>
            <article className="rounded-[8px] grid gap-[3px] [background:rgb(244,250,249)]">
              <b className="[font-size:0.72rem]">Jefatura de ventas</b>
              <span className="[color:var(--muted)] [font-size:0.6rem]">
                Equipo y carteras bajo responsabilidad
              </span>
            </article>
            <article className="rounded-[8px] grid gap-[3px] [background:rgb(244,250,249)]">
              <b className="[font-size:0.72rem]">Ejecutivo comercial</b>
              <span className="[color:var(--muted)] [font-size:0.6rem]">
                Gestión de clientes y oportunidades asignadas
              </span>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConfiguraQuPuedeConsultar() {
  return (
    <section className="section crm-hierarchy-permissions relative [background:rgb(244,251,250)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="crm-hierarchy-split crm-hierarchy-split--reverse items-center grid gap-[clamp(34px,7vw,90px)]">
          <div
            className="crm-hierarchy-matrix rounded-[18px] [background:rgb(255,255,255)] [border:1px_solid_rgb(204,229,225)]"
            role="img"
            aria-label="Matriz ilustrativa de permisos"
          >
            <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
              <b>Capacidades por rol</b>
              <span className="[color:var(--muted)] [font-size:0.58rem]">
                Datos ilustrativos
              </span>
            </header>
            <div className="grid gap-[8px] [border-bottom:1px_solid_rgb(225,236,234)] [color:var(--muted)] [font-weight:700]">
              <b>Módulo o acción</b>
              <b>Gerencia</b>
              <b>Jefatura</b>
              <b>Ejecutivo</b>
            </div>
            <div className="grid gap-[8px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <span>Clientes</span>
              <span>Consultar</span>
              <span>Equipo</span>
              <span>Asignados</span>
            </div>
            <div className="grid gap-[8px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <span>Oportunidades</span>
              <span>Consultar</span>
              <span>Gestionar</span>
              <span>Gestionar</span>
            </div>
            <div className="grid gap-[8px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <span>Reportes</span>
              <span>Según rol</span>
              <span>Según rol</span>
              <span>Según rol</span>
            </div>
          </div>
          <div>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Módulos y acciones
            </span>
            <h2 className="[font-size:clamp(2rem,3.5vw,3rem)]">
              Configura qué puede consultar o gestionar cada rol.
            </h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Los permisos ayudan a ordenar el acceso a módulos, registros y
              acciones disponibles sin perder el contexto necesario para
              colaborar.
            </p>
            <p className="crm-hierarchy-note [background:var(--gray-50)] [border-left:3px_solid_var(--ch)] [color:var(--text)] [font-size:0.82rem] [line-height:1.58]">
              La disponibilidad de permisos específicos, reportes y acciones
              depende de la configuración y alcance contratado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionReduceCrucesDeResponsabilidad() {
  return (
    <section className="section crm-hierarchy-portfolios relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header className="section-head max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Carteras y responsabilidades
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Reduce cruces de responsabilidad y cambios accidentales.
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Al definir responsables, alcances y acciones disponibles, los
            equipos pueden trabajar con mayor claridad sobre quién gestiona cada
            cliente y qué información corresponde a su función.
          </p>
        </header>
        <div className="crm-hierarchy-grid grid gap-[14px]">
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Propiedad definida</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Clientes y oportunidades mantienen responsables identificados
              según el proceso configurado.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Menos interferencias</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Los usuarios trabajan sobre el alcance correspondiente sin
              modificar innecesariamente la gestión de otros equipos.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Escalamiento claro</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Las jefaturas pueden intervenir o reasignar cuando el proceso y
              sus permisos lo permiten.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Información compartida donde corresponde</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Las áreas autorizadas consultan el contexto necesario para
              colaborar.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionVisibilidadAdaptableParaDistintas() {
  return (
    <section className="section crm-hierarchy-use-cases relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header className="section-head max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Casos de uso
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Visibilidad adaptable para distintas estructuras comerciales.
          </h2>
        </header>
        <div className="crm-hierarchy-grid crm-hierarchy-grid--five grid gap-[14px]">
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Equipo comercial pequeño</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Separa funciones administrativas y comerciales sin complejidad
              innecesaria.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Varias jefaturas</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Combina visión consolidada de gerencia con vistas de equipo.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Fuerzas territoriales</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Organiza carteras por zonas o sucursales cuando se configura.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Líneas de negocio</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Diferencia equipos o clientes según unidades comerciales
              implementadas.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Postventa</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Permite a áreas autorizadas continuar el contexto posterior al
              cierre.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConfiguramosIMPULSASegN() {
  return (
    <section className="section crm-hierarchy-implementation relative [background:linear-gradient(rgb(244,251,250)_0%,rgb(255,255,255)_100%)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="crm-hierarchy-implementation__panel grid gap-[clamp(28px,5vw,70px)] [background:linear-gradient(135deg,rgba(234,249,247,0.92),rgb(255,255,255)_62%)]">
          <div className="crm-hierarchy-implementation__intro">
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Implementación y acompañamiento
            </span>
            <h2 className="[font-size:clamp(2rem,3.5vw,3rem)]">
              Configuramos IMPULSA según la estructura real de tu equipo.
            </h2>
            <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.68]">
              Revisamos roles, niveles jerárquicos, carteras, módulos y acciones
              para definir una experiencia alineada con las responsabilidades de
              cada usuario.
            </p>
            <p className="crm-hierarchy-implementation__note [background:rgba(255,255,255,0.78)] [border-left:3px_solid_var(--ch)] [color:var(--text)] [font-size:0.8rem] [line-height:1.58]">
              La personalización, permisos especiales, migraciones e
              integraciones se definen según el plan y alcance contratado.
            </p>
          </div>
          <ol className="crm-hierarchy-implementation__steps grid gap-[12px] list-none">
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--ch)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                01
              </span>
              <div>
                <h3>Entendemos la organización</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Revisamos gerencias, jefaturas, equipos, ejecutivos y
                  responsabilidades comerciales.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--ch)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                02
              </span>
              <div>
                <h3>Definimos la visibilidad</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Acordamos qué información y registros necesita consultar cada
                  nivel.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--ch)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                03
              </span>
              <div>
                <h3>Configuramos módulos y acciones</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Asignamos las capacidades disponibles de acuerdo con los roles
                  definidos.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--ch)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                04
              </span>
              <div>
                <h3>Validamos y capacitamos</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Probamos accesos con usuarios representativos y preparamos al
                  equipo.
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a2a0a2-41e6-7c9c-b142-ad5f07a6643a"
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
