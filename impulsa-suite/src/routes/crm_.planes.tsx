import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/crm.planes.css?raw";

export const Route = createFileRoute("/crm_/planes")({
  head: () => ({
    meta: [
      { title: "Planes y precios de IMPULSA CRM" },
      { name: "description", content: "Planes y precios de IMPULSA CRM" },
      { property: "og:title", content: "Planes y precios de IMPULSA CRM" },
      {
        property: "og:description",
        content: "Planes y precios de IMPULSA CRM",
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
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileMenuOpen(false);
            mobileMenuButton.current?.focus();
          }
        }}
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
            <a href="/crm/producto">Producto</a>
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
                data-site-import-responsive="636"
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
            <a className="active" aria-current="page" href="#">
              Planes
            </a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e32-cc49-7ee6-86ca-bbcfb7eaa5e1"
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
              aria-controls="navLinks"
              aria-expanded={mobileMenuOpen}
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
      <section
        className="section section-tight crm-atmospheric-hero--plans isolate relative [overflow:hidden]"
        style={{ paddingTop: "clamp(40px, 6vw, 64px)" }}
      >
        <div
          className="pointer-events-none absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_58%)] [inset:0px] [z-index:0]"
          aria-hidden="true"
        />
        <div
          className={"\x63ontainer relative [max-width:var(--max)] [z-index:1]"}
        >
          <div className="crm-pricing-hero-inner reveal in max-w-[760px] text-center">
            <span
              className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]"
              style={{ justifyContent: "center" }}
            >
              Planes IMPULSA CRM
            </span>
            <h1
              style={{
                fontSize: "clamp(2rem, 4.2vw, 3rem)",
                lineHeight: "1.1",
                margin: "0px 0px 16px",
              }}
            >
              El plan correcto para ordenar y escalar tu{" "}
              <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
                gestión comercial
              </span>
            </h1>
            <p
              className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]"
              style={{ margin: "0px auto" }}
            >
              Combina tecnología, acompañamiento y una plataforma preparada para
              ventas, cotizaciones, clientes, inventario y automatización.
            </p>
            <div className="crm-pricing-hero-ctas flex flex-wrap gap-[14px] justify-center">
              <a
                className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
                href="#crm-pricing-plans"
              >
                Conocer los planes{" "}
                <svg className="h-[18px] w-[18px]">
                  <use {...({ href: "#i-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="btn btn-secondary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
                href="/contacto?producto=crm"
              >
                Agendar diagnóstico
              </a>
            </div>
          </div>
        </div>
      </section>
      <ImportedSectionEligeElPlanQue />
      <ImportedSectionQuPlanCorrespondeA />
      <ImportedSectionTodoLoQueTrae />
      <ImportedSectionComplementaIMPULSACRMSeg />
      <ImportedSectionDiferenciasClaveEntrePlanes />
      <section className="section crm-contact-cta relative text-center [background:var(--grad-dark)] [color:rgb(255,255,255)]">
        <div className={"\x63ontainer max-w-[760px]"}>
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Conversemos
          </span>
          <h2 className="[font-size:clamp(2rem,4vw,3.4rem)]">
            Conoce cómo IMPULSA CRM puede adaptarse a tu operación.
          </h2>
          <p className="max-w-[620px] [color:rgb(214,236,233)] [line-height:1.65]">
            Agenda una demostración enfocada en los procesos de tu equipo
            comercial.
          </p>
          <a
            className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
            href="/contacto?producto=crm"
          >
            Solicitar demostración{" "}
            <svg className="h-[18px] w-[18px]" aria-hidden="true">
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </a>
        </div>
      </section>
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
        id="batBeacon905900332857"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon429660511930"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionEligeElPlanQue() {
  return (
    <section className="section section-tight relative" id="crm-pricing-plans">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span
            className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]"
            style={{ justifyContent: "center" }}
          >
            Planes
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Elige el plan que acompaña tu etapa comercial
          </h2>
          <p
            className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]"
            style={{ margin: "16px auto 0px" }}
          >
            Los tres planes comparten la misma base de IMPULSA CRM. La
            diferencia está en el nivel de control, automatización y
            acompañamiento que necesita tu equipo.
          </p>
        </div>
        <div
          className="product-pricing-period flex flex-wrap justify-center"
          role="group"
          aria-label="Modalidad de pago"
        >
          <button
            className={
              "items-center rounded-[999px] inline-flex gap-[7px] [background:var(--grad-brand)] [border:1px_solid_var(--gray-200)] [border-color:transparent]! [color:rgb(255,255,255)] [cursor:pointer] [&:focus-visible]:[outline:3px_solid_color-mix(in_srgb,var(--teal)_35%,transparent)] [&:focus-visible]:[outline-offset:3px]"
            }
            type="button"
            aria-pressed="true"
          >
            Mensual
          </button>
          <button
            className={
              "items-center rounded-[999px] inline-flex gap-[7px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-200)] [color:var(--text-dark)] [cursor:pointer] [&:focus-visible]:[outline:3px_solid_color-mix(in_srgb,var(--teal)_35%,transparent)] [&:focus-visible]:[outline-offset:3px]"
            }
            type="button"
            aria-pressed="false"
          >
            Semestral <span className="[font-size:0.7rem]">−7%</span>
          </button>
          <button
            className={
              "items-center rounded-[999px] inline-flex gap-[7px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-200)] [color:var(--text-dark)] [cursor:pointer] [&:focus-visible]:[outline:3px_solid_color-mix(in_srgb,var(--teal)_35%,transparent)] [&:focus-visible]:[outline-offset:3px]"
            }
            type="button"
            aria-pressed="false"
          >
            Anual <span className="[font-size:0.7rem]">−15%</span>
          </button>
        </div>
        <p className="product-pricing-period-note max-w-[650px] text-center [color:var(--muted)] [font-size:0.82rem] [line-height:1.5]">
          Los descuentos por periodo se aplican al valor base de la plataforma y
          a los usuarios adicionales. Complementos, integraciones y servicios se
          cotizan por separado.
        </p>
        <div className="crm-pricing-grid reveal in items-stretch grid gap-[24px] [@media(max-width:980px)]:max-w-[520px]">
          <article
            className="crm-pricing-card flex flex-col relative [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r-lg)] [overflow:hidden] [transition:transform_0.3s,box-shadow_0.3s,border-color_0.3s]"
            aria-labelledby="plan-esencial-title"
          >
            <div className="h-[4px] absolute [background:var(--gray-200)] [left:0px] [right:0px] [top:0px]" />
            <span className="crm-pricing-kicker items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.1em]">
              Esencial
            </span>
            <h3 id="plan-esencial-title">
              La base para ordenar tu proceso comercial
            </h3>
            <p className="crm-pricing-card-desc [color:var(--text)] [font-size:0.92rem] [line-height:1.55]">
              Para empresas que necesitan centralizar clientes, oportunidades,
              seguimiento, cotizaciones e inventario en una sola plataforma.
            </p>
            <ul className="crm-pricing-features flex flex-1 flex-col gap-[11px] list-none">
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Puesta en marcha dedicada
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Embudo comercial de principio a fin
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Cotizador
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Inventario
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Cartera de clientes y contactos
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Tareas y seguimiento comercial
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Reportes esenciales
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Jerarquía de roles
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                5 usuarios
              </li>
            </ul>
            <div className="product-pricing-commercial flex flex-col [gap:0px]">
              <div className="flex flex-col">
                <div className="crm-pricing-price items-baseline flex gap-[8px] [border:0px]">
                  <span className="crm-pricing-price-amount [font-family:Poppins,sans-serif] [font-weight:800] [line-height:1.15]">
                    USD 190
                  </span>
                  <span className="crm-pricing-price-period [font-size:0.86rem]">
                    / mes
                  </span>
                </div>
                <p className="product-pricing-additional [color:var(--muted)] [font-size:0.82rem] [line-height:1.35]">
                  Usuario adicional:{" "}
                  <strong className="[color:var(--text-dark)] [font-weight:700]">
                    <span>USD 29</span> / mes
                  </strong>
                </p>
                <div
                  className="product-pricing-billing flex flex-col gap-[2px] [color:var(--muted)] [font-size:0.82rem] [line-height:1.35]"
                  aria-live="polite"
                >
                  <p className="product-pricing-detail [line-height:1.35]">
                    Facturación mensual
                  </p>
                  <p
                    className={
                      "product-pricing-additional-detail [line-height:1.35] [&[hidden]]:hidden"
                    }
                    hidden
                  />
                </div>
              </div>
            </div>
            <a
              className={
                "btn btn-secondary crm-pricing-cta items-center gap-[9px] justify-center whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/contacto?producto=crm"
            >
              Evaluar Esencial
            </a>
          </article>
          <article
            className="crm-pricing-card crm-pricing-card--featured flex flex-col relative [background:linear-gradient(180deg,var(--teal-soft)_0%,#fff_40%)] [border:1px_solid_var(--gray-100)] [border-color:transparent]! [border-radius:var(--r-lg)] [overflow:hidden] [transition:transform_0.3s,box-shadow_0.3s,border-color_0.3s] [@media(min-width:981px)]:[z-index:1]"
            aria-labelledby="plan-pro-title"
          >
            <span className="crm-pricing-badge items-center rounded-[999px] inline-flex gap-[6px] absolute right-[20px] uppercase top-[20px] [background:var(--grad-brand)] [font-family:Poppins,sans-serif] [font-size:0.7rem] [font-weight:700] [letter-spacing:0.05em]">
              Más elegido
            </span>
            <div className="h-[6px] absolute [background:var(--grad-brand)] [left:0px] [right:0px] [top:0px]" />
            <span className="crm-pricing-kicker items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.1em]">
              Pro
            </span>
            <h3 id="plan-pro-title">Más control, automatización y gestión</h3>
            <p className="crm-pricing-card-desc [color:var(--text)] [font-size:0.92rem] [line-height:1.55]">
              Para equipos comerciales que necesitan operar con más procesos,
              reglas, seguimiento y visibilidad gerencial.
            </p>
            <ul className="crm-pricing-features flex flex-1 flex-col gap-[11px] list-none">
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Todo lo incluido en Esencial
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Asesoría CRM Pro
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Listas de precio
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Tipos de stock
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Múltiples embudos
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Sucursales
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Aprobaciones
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Reglas comerciales
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Metas de ventas
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Automatizaciones
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Tickets
              </li>
            </ul>
            <div className="product-pricing-commercial flex flex-col [gap:0px]">
              <div className="flex flex-col">
                <div className="crm-pricing-price items-baseline flex gap-[8px] [border:0px]">
                  <span className="crm-pricing-price-amount [font-family:Poppins,sans-serif] [font-weight:800] [line-height:1.15]">
                    USD 390
                  </span>
                  <span className="crm-pricing-price-period [font-size:0.86rem]">
                    / mes
                  </span>
                </div>
                <p className="product-pricing-additional [color:var(--muted)] [font-size:0.82rem] [line-height:1.35]">
                  Usuario adicional:{" "}
                  <strong className="[color:var(--text-dark)] [font-weight:700]">
                    <span>USD 39</span> / mes
                  </strong>
                </p>
                <div
                  className="product-pricing-billing flex flex-col gap-[2px] [color:var(--muted)] [font-size:0.82rem] [line-height:1.35]"
                  aria-live="polite"
                >
                  <p className="product-pricing-detail [line-height:1.35]">
                    Facturación mensual
                  </p>
                  <p
                    className={
                      "product-pricing-additional-detail [line-height:1.35] [&[hidden]]:hidden"
                    }
                    hidden
                  />
                </div>
              </div>
            </div>
            <a
              className={
                "btn btn-primary crm-pricing-cta items-center gap-[9px] justify-center whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/contacto?producto=crm"
            >
              Elegir Pro
            </a>
          </article>
          <article
            className="crm-pricing-card flex flex-col relative [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r-lg)] [overflow:hidden] [transition:transform_0.3s,box-shadow_0.3s,border-color_0.3s]"
            aria-labelledby="plan-corp-title"
          >
            <div className="h-[4px] absolute [background:var(--gray-200)] [left:0px] [right:0px] [top:0px]" />
            <span className="crm-pricing-kicker items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.1em]">
              Avanzado
            </span>
            <h3 id="plan-corp-title">Tecnología y servicio personalizado</h3>
            <p className="crm-pricing-card-desc [color:var(--text)] [font-size:0.92rem] [line-height:1.55]">
              Para operaciones con integraciones, automatizaciones, mayor
              volumen, reportería ejecutiva o requerimientos específicos.
            </p>
            <ul className="crm-pricing-features flex flex-1 flex-col gap-[11px] list-none">
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Servicio personalizado
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Integraciones a medida
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Automatizaciones a medida
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Mayor capacidad
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Reportería personalizada
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Soporte prioritario
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Alcance, soporte y SLA según necesidad
              </li>
              <li className="items-start flex gap-[11px] [color:var(--text-dark)] [font-size:0.92rem] [line-height:1.4]">
                <span className="ck rounded-[7px] grid h-[22px] place-items-center w-[22px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [flex-shrink:0]">
                  <svg className="fill-none h-[13px] w-[13px] [stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>
                Consultor CRM dedicado
              </li>
            </ul>
            <div className="product-pricing-corporate [border-top:1px_solid_var(--gray-100)]">
              <div className="crm-pricing-price items-baseline flex gap-[8px] [border:0px]">
                <span className="crm-pricing-price-amount [font-family:Poppins,sans-serif] [font-weight:800] [line-height:1.15]">
                  Cotización personalizada
                </span>
              </div>
              <p className="product-pricing-additional [color:var(--muted)] [font-size:0.82rem] [line-height:1.35]">
                Usuarios adicionales: según propuesta
              </p>
              <p className="product-pricing-detail [line-height:1.35]">
                Condiciones de facturación definidas en la propuesta
              </p>
            </div>
            <a
              className={
                "btn btn-secondary crm-pricing-cta items-center gap-[9px] justify-center whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/contacto?producto=crm"
            >
              Agendar diagnóstico
            </a>
          </article>
        </div>
        <p className="crm-pricing-note max-w-[640px] text-center [color:var(--muted)] [font-size:0.84rem] [line-height:1.55]">
          <a href="/planes?enfoque=crm">
            <strong>Explorar todos los planes de IMPULSA Suite →</strong>
          </a>
        </p>
        <p className="crm-pricing-note max-w-[640px] text-center [color:var(--muted)] [font-size:0.84rem] [line-height:1.55]">
          Valores referenciales desde 5 usuarios. El precio final puede variar
          según cantidad de usuarios, módulos, integraciones, volumen y nivel de
          servicio.
        </p>
      </div>
    </section>
  );
}

function ImportedSectionQuPlanCorrespondeA() {
  return (
    <section
      className="section section-tight relative"
      style={{ background: "var(--gray-50)" }}
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span
            className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]"
            style={{ justifyContent: "center" }}
          >
            Guía rápida
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            ¿Qué plan corresponde a tu empresa?
          </h2>
        </div>
        <div className="crm-pricing-guide-grid reveal in grid gap-[20px] [@media(max-width:900px)]:max-w-[520px]">
          <div
            className={
              "crm-pricing-guide-card [background:rgb(255,255,255)] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
            }
          >
            <h3 className="items-center flex gap-[10px]">
              <span className="ic rounded-[10px] grid h-[34px] place-items-center w-[34px] [background:var(--teal-soft)] [flex-shrink:0]">
                <svg className="fill-none h-[18px] w-[18px] [stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-check" } as any)} />
                </svg>
              </span>
              Elige Esencial si…
            </h3>
            <ul className="flex flex-col gap-[9px] list-none">
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Estás ordenando tu gestión comercial.
              </li>
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Necesitas cotizar y hacer seguimiento.
              </li>
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Buscas reemplazar planillas o procesos dispersos.
              </li>
            </ul>
          </div>
          <div
            className={
              "crm-pricing-guide-card [background:rgb(255,255,255)] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
            }
          >
            <h3 className="items-center flex gap-[10px]">
              <span className="ic rounded-[10px] grid h-[34px] place-items-center w-[34px] [background:var(--teal-soft)] [flex-shrink:0]">
                <svg className="fill-none h-[18px] w-[18px] [stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-cog" } as any)} />
                </svg>
              </span>
              Elige Pro si…
            </h3>
            <ul className="flex flex-col gap-[9px] list-none">
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Tienes un equipo comercial en crecimiento.
              </li>
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Necesitas automatizaciones, aprobaciones o sucursales.
              </li>
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Buscas más control gerencial y operacional.
              </li>
            </ul>
          </div>
          <div
            className={
              "crm-pricing-guide-card [background:rgb(255,255,255)] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
            }
          >
            <h3 className="items-center flex gap-[10px]">
              <span className="ic rounded-[10px] grid h-[34px] place-items-center w-[34px] [background:var(--teal-soft)] [flex-shrink:0]">
                <svg className="fill-none h-[18px] w-[18px] [stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-globe" } as any)} />
                </svg>
              </span>
              Elige Avanzado si…
            </h3>
            <ul className="flex flex-col gap-[9px] list-none">
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Necesitas integración con ERP, SAP u otros sistemas.
              </li>
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Tienes requerimientos, reportería o procesos propios.
              </li>
              <li className="items-start flex gap-[10px] [color:var(--text)] [font-size:0.9rem] [line-height:1.45]">
                Necesitas mayor capacidad, soporte o SLA.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTodoLoQueTrae() {
  return (
    <section className="section section-tight relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span
            className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]"
            style={{ justifyContent: "center" }}
          >
            Capacidades
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Todo lo que trae IMPULSA CRM
          </h2>
          <p
            className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]"
            style={{ margin: "16px auto 0px" }}
          >
            La disponibilidad y los límites de cada capacidad pueden variar
            según el plan contratado.
          </p>
        </div>
        <div className="crm-pricing-capgrid reveal in grid gap-[18px]">
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Servicio</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Onboarding y puesta en marcha
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Soporte según plan
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Academia y recursos
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Acompañamiento comercial
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Negocios</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Embudos de prospectos
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Embudos de oportunidades
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Procesos de postventa
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Cotizaciones PDF
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Inventario de productos
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Clientes</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Cartera de clientes
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Contactos
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Asignación de cartera
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Historial comercial
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Capacidad según plan
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Gestión</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Calendario de actividades
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Minutas de reuniones
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Comentarios
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Archivos adjuntos
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Importación Excel
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Reportería</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Dashboard inicial
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Indicadores comerciales
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Reportes Excel
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Indicadores dinámicos según plan
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Integraciones</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Formularios web
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Email y calendario
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                API según plan
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Integraciones con soluciones IMPULSA
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Personalización</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Campos personalizados
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Campos obligatorios
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Control de módulos
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Logo y color de la empresa
              </li>
            </ul>
          </div>
          <div className="crm-pricing-cap-card [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [border-radius:var(--r)]">
            <h3 className="uppercase">Plataforma</h3>
            <ul className="flex flex-col gap-[8px] list-none">
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                CRM 100% en la nube
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Acceso desde navegador
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Actualizaciones continuas
              </li>
              <li className="[color:var(--text)] [font-size:0.86rem] [line-height:1.45]">
                Escalabilidad por etapa
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionComplementaIMPULSACRMSeg() {
  return (
    <section
      className="section section-tight relative"
      style={{ background: "var(--gray-50)" }}
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span
            className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]"
            style={{ justifyContent: "center" }}
          >
            Complementos
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Complementa IMPULSA CRM según tu operación
          </h2>
          <p
            className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]"
            style={{ margin: "16px auto 0px" }}
          >
            Agrega nuevas capacidades sin cambiar de plataforma ni fragmentar la
            información comercial.
          </p>
        </div>
        <div className="crm-addon-row reveal in flex flex-wrap gap-[22px] justify-center">
          <article className="crm-addon-card flex flex-[1_1_280px] flex-col max-w-[320px] [background:rgb(255,255,255)] [transition:transform_0.25s,box-shadow_0.25s,border-color_0.25s]">
            <span className="crm-addon-label self-start rounded-[999px] uppercase [background:var(--teal-soft)] [font-family:Poppins,sans-serif] [font-size:0.66rem] [font-weight:700] [letter-spacing:0.06em]">
              Complemento
            </span>
            <div className="crm-addon-icon rounded-[12px] grid h-[46px] place-items-center w-[46px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg className="fill-none h-[22px] w-[22px] [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]">
                <use {...({ href: "#i-phone" } as any)} />
              </svg>
            </div>
            <h3>Telefonía CRM</h3>
            <p className="crm-addon-desc [color:var(--text)] [font-size:0.88rem] [line-height:1.5]">
              Gestiona llamadas comerciales desde el CRM y conserva su
              trazabilidad.
            </p>
            <ul className="crm-addon-list flex flex-1 flex-col gap-[8px] list-none">
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Llamadas entrantes y salientes
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Registro automático
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Grabación y trazabilidad
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Analítica e IA según configuración
              </li>
            </ul>
            <a
              className={
                "feat-more items-center self-start gap-[8px] [font-family:Poppins] [font-size:0.9rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/complementos/telefonia-crm"
            >
              Conocer complemento{" "}
              <svg
                className="fill-none h-[15px] w-[15px] [stroke:currentcolor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="crm-addon-card flex flex-[1_1_280px] flex-col max-w-[320px] [background:rgb(255,255,255)] [transition:transform_0.25s,box-shadow_0.25s,border-color_0.25s]">
            <span className="crm-addon-label self-start rounded-[999px] uppercase [background:var(--teal-soft)] [font-family:Poppins,sans-serif] [font-size:0.66rem] [font-weight:700] [letter-spacing:0.06em]">
              Complemento
            </span>
            <div className="crm-addon-icon rounded-[12px] grid h-[46px] place-items-center w-[46px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg className="fill-none h-[22px] w-[22px] [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]">
                <use {...({ href: "#i-box" } as any)} />
              </svg>
            </div>
            <h3>E-commerce CRM</h3>
            <p className="crm-addon-desc [color:var(--text)] [font-size:0.88rem] [line-height:1.5]">
              Publica un catálogo B2B conectado con clientes, productos y
              cotizaciones.
            </p>
            <ul className="crm-addon-list flex flex-1 flex-col gap-[8px] list-none">
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Catálogo comercial B2B
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Productos y precios
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Solicitud de cotización
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Información centralizada en el CRM
              </li>
            </ul>
            <a
              className={
                "feat-more items-center self-start gap-[8px] [font-family:Poppins] [font-size:0.9rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/complementos/e-commerce-crm"
            >
              Conocer complemento{" "}
              <svg
                className="fill-none h-[15px] w-[15px] [stroke:currentcolor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="crm-addon-card flex flex-[1_1_280px] flex-col max-w-[320px] [background:rgb(255,255,255)] [transition:transform_0.25s,box-shadow_0.25s,border-color_0.25s]">
            <span className="crm-addon-label self-start rounded-[999px] uppercase [background:var(--teal-soft)] [font-family:Poppins,sans-serif] [font-size:0.66rem] [font-weight:700] [letter-spacing:0.06em]">
              Complemento
            </span>
            <div className="crm-addon-icon rounded-[12px] grid h-[46px] place-items-center w-[46px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg className="fill-none h-[22px] w-[22px] [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]">
                <use {...({ href: "#i-cal" } as any)} />
              </svg>
            </div>
            <h3>Agendamiento de citas</h3>
            <p className="crm-addon-desc [color:var(--text)] [font-size:0.88rem] [line-height:1.5]">
              Permite que clientes y prospectos agenden reuniones según
              disponibilidad.
            </p>
            <ul className="crm-addon-list flex flex-1 flex-col gap-[8px] list-none">
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Agenda online
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Disponibilidad de ejecutivos
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Recordatorios
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Registro en el CRM
              </li>
            </ul>
            <a
              className={
                "feat-more items-center self-start gap-[8px] [font-family:Poppins] [font-size:0.9rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/complementos/agendamiento-de-citas"
            >
              Conocer complemento{" "}
              <svg
                className="fill-none h-[15px] w-[15px] [stroke:currentcolor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="crm-addon-card flex flex-[1_1_280px] flex-col max-w-[320px] [background:rgb(255,255,255)] [transition:transform_0.25s,box-shadow_0.25s,border-color_0.25s]">
            <span className="crm-addon-label self-start rounded-[999px] uppercase [background:var(--teal-soft)] [font-family:Poppins,sans-serif] [font-size:0.66rem] [font-weight:700] [letter-spacing:0.06em]">
              Complemento
            </span>
            <div className="crm-addon-icon rounded-[12px] grid h-[46px] place-items-center w-[46px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg className="fill-none h-[22px] w-[22px] [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]">
                <use {...({ href: "#i-chat" } as any)} />
              </svg>
            </div>
            <h3>Videollamada CRM</h3>
            <p className="crm-addon-desc [color:var(--text)] [font-size:0.88rem] [line-height:1.5]">
              Genera transcripciones y minutas personalizadas a partir de
              reuniones conectadas con clientes y oportunidades.
            </p>
            <ul className="crm-addon-list flex flex-1 flex-col gap-[8px] list-none">
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Reuniones autorizadas
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Minutas con IA
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Acuerdos y próximos pasos
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Disponibilidad según cotización
              </li>
            </ul>
            <a
              className={
                "feat-more items-center self-start gap-[8px] [font-family:Poppins] [font-size:0.9rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/complementos/videollamada-crm"
            >
              Conocer complemento{" "}
              <svg
                className="fill-none h-[15px] w-[15px] [stroke:currentcolor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="crm-addon-card flex flex-[1_1_280px] flex-col max-w-[320px] [background:rgb(255,255,255)] [transition:transform_0.25s,box-shadow_0.25s,border-color_0.25s]">
            <span className="crm-addon-label self-start rounded-[999px] uppercase [background:var(--teal-soft)] [font-family:Poppins,sans-serif] [font-size:0.66rem] [font-weight:700] [letter-spacing:0.06em]">
              Complemento
            </span>
            <div className="crm-addon-icon rounded-[12px] grid h-[46px] place-items-center w-[46px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg className="fill-none h-[22px] w-[22px] [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]">
                <use {...({ href: "#i-mail" } as any)} />
              </svg>
            </div>
            <h3>Email marketing</h3>
            <p className="crm-addon-desc [color:var(--text)] [font-size:0.88rem] [line-height:1.5]">
              Crea campañas y automatizaciones de email conectadas con tu base
              comercial.
            </p>
            <ul className="crm-addon-list flex flex-1 flex-col gap-[8px] list-none">
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Campañas segmentadas
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Plantillas
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Métricas de apertura y clic
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Automatizaciones y pruebas A/B según plan
              </li>
            </ul>
            <a
              className={
                "feat-more items-center self-start gap-[8px] [font-family:Poppins] [font-size:0.9rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/contacto?producto=crm"
            >
              Consultar complemento{" "}
              <svg
                className="fill-none h-[15px] w-[15px] [stroke:currentcolor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </article>
          <article className="crm-addon-card flex flex-[1_1_280px] flex-col max-w-[320px] [background:rgb(255,255,255)] [transition:transform_0.25s,box-shadow_0.25s,border-color_0.25s]">
            <span className="crm-addon-label self-start rounded-[999px] uppercase [background:var(--teal-soft)] [font-family:Poppins,sans-serif] [font-size:0.66rem] [font-weight:700] [letter-spacing:0.06em]">
              Opcional
            </span>
            <div className="crm-addon-icon rounded-[12px] grid h-[46px] place-items-center w-[46px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg className="fill-none h-[22px] w-[22px] [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]">
                <use {...({ href: "#i-wa" } as any)} />
              </svg>
            </div>
            <h3>WhatsApp API</h3>
            <p className="crm-addon-desc [color:var(--text)] [font-size:0.88rem] [line-height:1.5]">
              Centraliza la atención y las ventas por WhatsApp con múltiples
              agentes e inteligencia artificial.
            </p>
            <ul className="crm-addon-list flex flex-1 flex-col gap-[8px] list-none">
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                API oficial de WhatsApp
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Atención multiagente
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                Bots y automatizaciones
              </li>
              <li className="items-start flex gap-[9px] [color:var(--text-dark)] [font-size:0.84rem] [line-height:1.4]">
                IA para atención y ventas
              </li>
            </ul>
            <a
              className={
                "feat-more items-center self-start gap-[8px] [font-family:Poppins] [font-size:0.9rem] [font-weight:600] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/sac"
            >
              Conocer complemento{" "}
              <svg
                className="fill-none h-[15px] w-[15px] [stroke:currentcolor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDiferenciasClaveEntrePlanes() {
  return (
    <section className="section section-tight relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span
            className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]"
            style={{ justifyContent: "center" }}
          >
            Comparativa
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Diferencias clave entre planes
          </h2>
        </div>
        <div className="crm-pricing-compare-wrap reveal in [border:1px_solid_var(--gray-100)] [border-radius:var(--r-lg)] [overflow-x:auto]">
          <table className="crm-pricing-compare border-collapse min-w-[640px] [font-size:0.88rem] [width:100%]">
            <caption className="text-left [color:var(--muted)] [font-size:0.8rem]">
              Resumen comparativo referencial. El alcance final se ajusta en el
              diagnóstico según usuarios, módulos e integraciones.
            </caption>
            <thead>
              <tr>
                <th
                  className="sticky text-left [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-family:Poppins,sans-serif] [font-weight:700] [top:0px]"
                  scope="col"
                >
                  Criterio
                </th>
                <th
                  className="sticky text-center [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-family:Poppins,sans-serif] [font-weight:700] [top:0px]"
                  scope="col"
                >
                  Esencial
                </th>
                <th
                  className="sticky text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-family:Poppins,sans-serif] [font-weight:700] [top:0px]"
                  scope="col"
                >
                  Pro
                </th>
                <th
                  className="sticky text-center [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-family:Poppins,sans-serif] [font-weight:700] [top:0px]"
                  scope="col"
                >
                  Avanzado
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Usuarios incluidos
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)]">
                  5
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)]">
                  5+
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--mustard)] [font-weight:600]">
                  Personalizado
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Embudo comercial
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Cotizador e inventario
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Múltiples embudos
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Sucursales
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Aprobaciones
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Automatizaciones
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--mustard)] [font-weight:600]">
                  Personalizado
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Metas de venta
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Integraciones a medida
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Reportería ejecutiva
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  Soporte prioritario
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
              <tr>
                <th
                  className="text-left whitespace-nowrap [border-bottom:1px_solid_var(--gray-100)] [border-bottom-color:currentcolor] [border-bottom-style:none] [border-bottom-width:medium] [color:var(--text-dark)] [font-weight:600]"
                  scope="row"
                >
                  SLA personalizado
                </th>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [border-bottom-color:currentcolor] [border-bottom-style:none] [border-bottom-width:medium] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [background:var(--teal-soft)] [border-bottom:1px_solid_var(--gray-100)] [border-bottom-color:currentcolor] [border-bottom-style:none] [border-bottom-width:medium] [color:var(--gray-300)]">
                  No incluido
                </td>
                <td className="text-center [border-bottom:1px_solid_var(--gray-100)] [border-bottom-color:currentcolor] [border-bottom-style:none] [border-bottom-width:medium] [color:var(--teal-dark)] [font-weight:600]">
                  Incluido
                </td>
              </tr>
            </tbody>
          </table>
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
              <span className="[border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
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
            <span className="footer-legal-links block [font-size:0.85rem]">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e32-cc49-7ee6-86ca-bbcfb7eaa5e1"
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
