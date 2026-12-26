import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/sac.producto.css?raw";

export const Route = createFileRoute("/sac_/producto")({
  head: () => ({
    meta: [
      {
        title:
          "Funcionalidades de WhatsApp Multiagente y Atención Omnicanal | IMPULSA SAC",
      },
      {
        name: "description",
        content:
          "Funcionalidades de WhatsApp Multiagente y Atención Omnicanal | IMPULSA SAC",
      },
      {
        property: "og:title",
        content:
          "Funcionalidades de WhatsApp Multiagente y Atención Omnicanal | IMPULSA SAC",
      },
      {
        property: "og:description",
        content:
          "Funcionalidades de WhatsApp Multiagente y Atención Omnicanal | IMPULSA SAC",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "sac-producto-page" },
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
            <a className="active" aria-current="page" href="#">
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
                data-site-import-responsive="627"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e32-cc84-7268-b913-55bccdf81f20"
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
      <main className="[overflow:clip]">
        <section
          className="sac-product-hero isolate relative [overflow:hidden]"
          aria-labelledby="sac-product-title"
        >
          <div
            className="absolute [background:radial-gradient(70%_66%_at_50%_0px,rgba(77,194,239,0.25),transparent_60%),radial-gradient(55%_50%_at_8%_20%,rgba(19,112,196,0.13),transparent_58%),linear-gradient(rgb(233,248,255)_0%,rgb(255,255,255)_80%)] [inset:0px] [z-index:-2]"
            aria-hidden="true"
          />
          <div
            className="sac-product-hero__grid absolute [inset:0px] [mask-image:radial-gradient(78%_72%_at_50%_20%,rgb(0,0,0),transparent_75%)] [z-index:-1]"
            aria-hidden="true"
          />
          <div
            className={
              "\x63ontainer relative text-center [max-width:var(--max)]"
            }
          >
            <div className="sac-product-hero__copy max-w-[850px]">
              <span className="feat-tag sac-product-hero__eyebrow items-center gap-[8px] justify-center uppercase [color:var(--c)] [font-family:Poppins] [font-size:0.76rem] [font-weight:700] [letter-spacing:0.12em]">
                Producto · IMPULSA SAC
              </span>
              <h1 className="max-w-[820px]" id="sac-product-title">
                Convierte cada conversación en una atención{" "}
                <span className="[color:var(--blue)]">
                  ordenada, visible y escalable.
                </span>
              </h1>
              <p className="lead max-w-[710px] [color:var(--text)] [font-size:clamp(1rem,1.35vw,1.18rem)] [line-height:1.7]">
                Centraliza tus canales, distribuye conversaciones entre
                personas, equipos e IA, conserva el contexto y gestiona la
                operación desde una sola plataforma.
              </p>
              <div className="sac-product-hero__actions flex-wrap gap-[12px] justify-center [@media(max-width:560px)]:grid-cols-[1fr]">
                <a
                  className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600]"
                  href="#capacidades"
                >
                  Explorar capacidades{" "}
                  <svg
                    className="fill-none h-[18px] w-[18px] [stroke:currentcolor] [stroke-width:2]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#i-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionUnSoloNMero />
        <section className="sac-products-cta section relative text-center [background:linear-gradient(135deg,rgb(231,244,255),rgb(249,252,255))] [border-block:1px_solid_rgba(19,112,196,0.1)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <span className="eyebrow items-center gap-[8px]">
              Conversemos sobre tu operación
            </span>
            <h2>
              Diseña una atención más ordenada para tu equipo y tus clientes.
            </h2>
            <p>
              Revisemos tus canales, equipos, volúmenes y reglas de atención
              para definir una configuración adecuada de IMPULSA SAC.
            </p>
            <a
              className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600] [@media(max-width:820px)]:justify-center"
              href="/contacto?producto=sac"
            >
              Solicitar demostración{" "}
              <svg
                className="fill-none h-[18px] w-[18px] [stroke:currentcolor] [stroke-width:2]"
                aria-hidden="true"
              >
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
        id="batBeacon709433153681"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon917263780430"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionUnSoloNMero() {
  return (
    <section className="sac-products-list section relative" id="capacidades">
      <div
        className={
          "\x63ontainer grid gap-[clamp(66px,10vw,138px)] [max-width:var(--max)]"
        }
      >
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>WhatsApp Multiagente</span>
            <h2>
              Un solo número, múltiples agentes y una atención con continuidad.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Centraliza las conversaciones de WhatsApp Business Platform en una
              bandeja compartida. Asigna responsables, deriva casos y conserva
              el historial para que el cliente no tenga que comenzar nuevamente
              cuando cambia de ejecutivo.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/whatsapp-multiagente"
            >
              Conocer WhatsApp Multiagente{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="WhatsApp corporativo atendido por un equipo, con una responsable actual y el historial disponible."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-multiagent grid flex-1 gap-[12px] [min-height:0px]">
                <aside className="sac-product-multiagent__team content-center rounded-[15px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <strong className="[color:rgb(31,94,133)] [font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.85vw,0.8rem)]">
                    Equipo disponible
                  </strong>
                  <span className="items-center gap-[7px] [color:rgb(41,67,79)] [font-size:clamp(0.65rem,0.76vw,0.72rem)] [font-weight:600] [line-height:1.3]">
                    <i
                      className="flex-[0_0_27px] not-italic place-items-center [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:800]"
                      aria-hidden="true"
                    >
                      C
                    </i>
                    Camila · Ventas
                  </span>
                  <span className="items-center gap-[7px] [color:rgb(41,67,79)] [font-size:clamp(0.65rem,0.76vw,0.72rem)] [font-weight:600] [line-height:1.3]">
                    <i
                      className="flex-[0_0_27px] not-italic place-items-center [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:800]"
                      aria-hidden="true"
                    >
                      D
                    </i>
                    Daniel · Servicio
                  </span>
                  <span className="items-center gap-[7px] [color:rgb(41,67,79)] [font-size:clamp(0.65rem,0.76vw,0.72rem)] [font-weight:600] [line-height:1.3]">
                    <i
                      className="flex-[0_0_27px] not-italic place-items-center [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:800]"
                      aria-hidden="true"
                    >
                      IA
                    </i>
                    Agente IA
                  </span>
                </aside>
                <div className="sac-product-multiagent__conversation rounded-[15px] flex flex-col [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)] [min-width:0px]">
                  <header className="items-center flex gap-[8px] justify-between [border-bottom:1px_solid_rgb(231,238,242)]">
                    <span className="sac-product-channel-badge sac-product-channel-badge--whatsapp items-center not-italic justify-center [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.65rem] [font-weight:800] [line-height:1]">
                      WhatsApp
                    </span>
                    <b className="[font-size:clamp(0.65rem,0.76vw,0.73rem)]">
                      Responsable: Camila
                    </b>
                  </header>
                  <div className="sac-product-multiagent__messages content-center grid flex-1 gap-[8px] [background:rgb(247,250,252)]">
                    <p className="[background:rgb(255,255,255)]! [border-radius:10px_10px_10px_3px] [color:rgb(41,67,79)]! [font-size:clamp(0.65rem,0.76vw,0.73rem)]! [line-height:1.4]! [max-width:80%]">
                      Hola, necesito información para mi empresa.
                    </p>
                    <p className="justify-self-end [background:rgb(223,241,251)]! [border-radius:10px_10px_3px] [color:rgb(41,67,79)]! [font-size:clamp(0.65rem,0.76vw,0.73rem)]! [line-height:1.4]! [max-width:80%]">
                      Claro, te ayudo con las alternativas disponibles.
                    </p>
                  </div>
                  <footer className="items-center flex gap-[8px] justify-between [border-top:1px_solid_rgb(231,238,242)] [color:var(--muted)] [font-size:clamp(0.65rem,0.76vw,0.73rem)]">
                    <span>Equipo: Ventas</span>
                    <strong className="[color:rgb(31,94,133)]">
                      Estado: En atención
                    </strong>
                  </footer>
                </div>
                <p className="sac-product-multiagent__history rounded-[10px] text-center [background:rgb(31,94,133)] [color:rgb(255,255,255)]! [font-size:clamp(0.65rem,0.76vw,0.73rem)]! [font-weight:700] [line-height:1.35]!">
                  Historial disponible para el equipo
                </p>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Operación omnicanal</span>
            <h2>Reúne tus canales digitales en una sola operación.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Gestiona WhatsApp y, cuando estén habilitados, Instagram y
              Facebook desde una misma plataforma. El equipo identifica el
              canal, el responsable y el estado de cada conversación sin cambiar
              de herramienta.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/omnicanal"
            >
              Conocer la atención omnicanal{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="WhatsApp, Instagram y Facebook convergen en una bandeja compartida para el equipo de atención digital."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-omnichannel items-center grid flex-1 gap-[12px]">
                <div className="sac-product-omnichannel__channels grid gap-[9px]">
                  <span className="items-center rounded-[12px] gap-[9px] [border:1px_solid_rgba(47,128,176,0.16)] [font-size:clamp(0.68rem,0.82vw,0.78rem)]">
                    <i
                      className="sac-product-channel-badge sac-product-channel-badge--whatsapp items-center not-italic justify-center [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.65rem] [font-weight:800] [line-height:1]"
                      aria-hidden="true"
                    >
                      W
                    </i>
                    <b>WhatsApp</b>
                  </span>
                  <span className="items-center rounded-[12px] gap-[9px] [border:1px_solid_rgba(47,128,176,0.16)] [font-size:clamp(0.68rem,0.82vw,0.78rem)]">
                    <i
                      className="sac-product-channel-badge sac-product-channel-badge--instagram items-center not-italic justify-center [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.65rem] [font-weight:800] [line-height:1]"
                      aria-hidden="true"
                    >
                      I
                    </i>
                    <b>Instagram</b>
                  </span>
                  <span className="items-center rounded-[12px] gap-[9px] [border:1px_solid_rgba(47,128,176,0.16)] [font-size:clamp(0.68rem,0.82vw,0.78rem)]">
                    <i
                      className="sac-product-channel-badge sac-product-channel-badge--facebook items-center not-italic justify-center [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.65rem] [font-weight:800] [line-height:1]"
                      aria-hidden="true"
                    >
                      F
                    </i>
                    <b>Facebook</b>
                  </span>
                </div>
                <div
                  className="sac-product-omnichannel__connectors gap-[24px]"
                  aria-hidden="true"
                >
                  <i />
                  <i />
                  <i />
                </div>
                <div className="sac-product-omnichannel__inbox rounded-[18px] grid gap-[8px] min-h-[170px] place-content-center text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.25)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.68rem] [font-weight:800] [letter-spacing:0.08em]">
                    Una sola operación
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.95rem,1.3vw,1.18rem)]">
                    Bandeja compartida
                  </strong>
                  <span className="[color:var(--muted)] [font-size:clamp(0.65rem,0.76vw,0.73rem)]">
                    Conversaciones centralizadas
                  </span>
                </div>
                <p className="sac-product-omnichannel__team rounded-[11px] text-center [background:rgb(223,241,251)] [color:rgb(31,94,133)]! [font-size:clamp(0.68rem,0.82vw,0.78rem)]! [line-height:1.35]!">
                  Equipo responsable: <b>Atención digital</b>
                </p>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>Agentes de IA</span>
            <h2>
              Combina atención humana e IA según el momento de la conversación.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Configura agentes de IA para responder consultas, orientar al
              cliente o recopilar antecedentes según la información y las reglas
              definidas. Cuando corresponde, la conversación puede continuar con
              un agente humano conservando el contexto.
            </p>
            <p className="sac-products-row__note [border-left:3px_solid_var(--blue)] [color:var(--muted)]! [font-size:0.9rem]! [line-height:1.7]">
              Disponible según el plan y la configuración contratados.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/ia"
            >
              Conocer los agentes de IA{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una consulta pasa del cliente al agente de IA y luego a un agente humano con el contexto reunido."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-ai-flow items-stretch grid flex-1">
                <section className="rounded-[15px] flex flex-col gap-[9px] justify-center [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)] [min-width:0px] [@media(max-width:560px)]:min-h-[106px]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    Paso 1
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.95vw,0.9rem)]">
                    Cliente
                  </strong>
                  <p className="[color:rgb(41,67,79)]! [font-size:clamp(0.65rem,0.75vw,0.72rem)]! [line-height:1.45]!">
                    “Necesito saber qué alternativa corresponde a mi empresa.”
                  </p>
                </section>
                <i
                  className="sac-product-flow-arrow self-center not-italic [color:rgb(47,128,176)] [font-size:1.25rem] [font-weight:800]"
                  aria-hidden="true"
                >
                  →
                </i>
                <section className="rounded-[15px] flex flex-col gap-[9px] justify-center [background:rgb(245,251,255)]! [border:1px_solid_rgba(47,128,176,0.16)] [border-color:rgba(47,128,176,0.38)]! [min-width:0px] [@media(max-width:560px)]:min-h-[106px]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    Paso 2
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.95vw,0.9rem)]">
                    Agente IA
                  </strong>
                  <span className="rounded-[8px] [color:rgb(31,94,133)] [font-size:clamp(0.65rem,0.74vw,0.7rem)] [font-weight:700] [line-height:1.3]">
                    Consulta identificada
                  </span>
                  <span className="rounded-[8px] [color:rgb(31,94,133)] [font-size:clamp(0.65rem,0.74vw,0.7rem)] [font-weight:700] [line-height:1.3]">
                    Antecedentes recopilados
                  </span>
                </section>
                <i
                  className="sac-product-flow-arrow self-center not-italic [color:rgb(47,128,176)] [font-size:1.25rem] [font-weight:800]"
                  aria-hidden="true"
                >
                  →
                </i>
                <section className="sac-product-ai-flow__human rounded-[15px] flex flex-col gap-[9px] justify-center [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)] [min-width:0px] [@media(max-width:560px)]:min-h-[106px]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    Paso 3
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.95vw,0.9rem)]">
                    Agente humano
                  </strong>
                  <span className="rounded-[8px] [color:rgb(31,94,133)] [font-size:clamp(0.65rem,0.74vw,0.7rem)] [font-weight:700] [line-height:1.3]">
                    Contexto entregado
                  </span>
                  <span className="rounded-[8px] [color:rgb(31,94,133)] [font-size:clamp(0.65rem,0.74vw,0.7rem)] [font-weight:700] [line-height:1.3]">
                    Continúa la atención
                  </span>
                </section>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Automatización</span>
            <h2>
              Define qué debe ocurrir cuando llega una nueva conversación.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Aplica reglas para identificar el motivo de contacto y dirigir
              cada conversación al equipo, ejecutivo, chatbot o agente de IA
              correspondiente, según la configuración de la operación.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/automatizacion"
            >
              Conocer las automatizaciones{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una conversación activa condiciones configuradas y acciones de asignación o atención con IA."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-automation-flow items-center grid flex-1">
                <section className="content-center rounded-[14px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    Cuando
                  </small>
                  <strong className="[font-size:clamp(0.74rem,0.9vw,0.84rem)] [line-height:1.4]">
                    Llega una nueva conversación
                  </strong>
                </section>
                <i
                  className="not-italic text-center [color:rgb(47,128,176)] [font-size:1.2rem]"
                  aria-hidden="true"
                >
                  ↓
                </i>
                <section className="sac-product-automation-flow__conditions content-center rounded-[14px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    Si cumple estas condiciones
                  </small>
                  <div className="grid gap-[7px]">
                    <span className="rounded-[8px] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                      Motivo: <b>Soporte</b>
                    </span>
                    <span className="rounded-[8px] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                      Horario: <b>Fuera de atención</b>
                    </span>
                  </div>
                </section>
                <i
                  className="not-italic text-center [color:rgb(47,128,176)] [font-size:1.2rem]"
                  aria-hidden="true"
                >
                  ↓
                </i>
                <section className="sac-product-automation-flow__results content-center rounded-[14px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    Entonces
                  </small>
                  <div className="grid gap-[7px]">
                    <strong className="rounded-[8px] [border-left:3px_solid_rgb(47,128,176)] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                      Asignar a equipo de soporte
                    </strong>
                    <strong className="rounded-[8px] [border-left:3px_solid_rgb(47,128,176)] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                      Activar agente IA
                    </strong>
                  </div>
                </section>
                <p className="text-center [color:var(--muted)]! [font-size:0.65rem]! [line-height:1.35]!">
                  La acción depende de las reglas configuradas.
                </p>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>Asignación de conversaciones</span>
            <h2>Distribuye la carga entre equipos y responsables.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Organiza la asignación de conversaciones según equipos, roles y
              reglas definidas. La operación puede considerar responsables
              específicos o los mecanismos de distribución disponibles en la
              configuración contratada.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/asignacion"
            >
              Conocer la asignación{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una cola de conversaciones se distribuye según la disponibilidad del equipo y deja visible a la persona responsable."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-assignment-board items-center grid flex-1 gap-[10px]">
                <section className="sac-product-assignment-board__queue content-center rounded-[14px] grid gap-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)] [height:100%]">
                  <strong className="[color:rgb(31,94,133)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.86vw,0.82rem)]">
                    Conversaciones entrantes
                  </strong>
                  <span className="rounded-[9px] [border:1px_solid_rgba(47,128,176,0.3)] [font-size:clamp(0.65rem,0.74vw,0.71rem)] [font-weight:700] [line-height:1.3]">
                    Consulta comercial
                  </span>
                  <span className="rounded-[9px] [font-size:clamp(0.65rem,0.74vw,0.71rem)] [line-height:1.3]">
                    Solicitud de soporte
                  </span>
                  <span className="rounded-[9px] [font-size:clamp(0.65rem,0.74vw,0.71rem)] [line-height:1.3]">
                    Seguimiento
                  </span>
                </section>
                <div
                  className="sac-product-assignment-board__move place-items-center [color:rgb(47,128,176)] [@media(max-width:560px)]:gap-[7px] [@media(max-width:560px)]:justify-center"
                  aria-hidden="true"
                >
                  <i />
                  <b className="[font-size:1.25rem]">→</b>
                </div>
                <section className="sac-product-assignment-board__capacity content-center rounded-[14px] grid gap-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)] [height:100%]">
                  <strong className="[color:rgb(31,94,133)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.86vw,0.82rem)]">
                    Capacidad del equipo
                  </strong>
                  <span className="rounded-[9px] [font-size:clamp(0.65rem,0.74vw,0.71rem)] [line-height:1.3]">
                    <b>Camila</b> · Disponible
                  </span>
                  <span className="rounded-[9px] [font-size:clamp(0.65rem,0.74vw,0.71rem)] [line-height:1.3]">
                    <b>Daniel</b> · En atención
                  </span>
                  <span className="rounded-[9px] [font-size:clamp(0.65rem,0.74vw,0.71rem)] [line-height:1.3]">
                    <b>Equipo Soporte</b> · Disponible
                  </span>
                </section>
                <p className="sac-product-assignment-board__outcome items-center rounded-[10px] flex gap-[12px] justify-between [background:rgb(31,94,133)] [color:rgb(255,255,255)]! [font-size:clamp(0.65rem,0.76vw,0.73rem)]! [line-height:1.35]!">
                  <span>Consulta comercial → Camila</span>
                  <strong className="rounded-[999px] [background:rgb(255,255,255)] [color:rgb(31,94,133)]">
                    Asignada
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Supervisión</span>
            <h2>
              Da visibilidad a las conversaciones de acuerdo con cada rol.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Organiza una estructura jerárquica u horizontal para que líderes y
              equipos consulten las conversaciones disponibles según sus
              permisos. Esto permite revisar la atención y apoyar la gestión
              comercial o de servicio sin depender únicamente del agente
              asignado.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/supervision"
            >
              Conocer la supervisión{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una conversación central puede ser consultada por agente, líder o supervisor según sus permisos."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-supervision-scope grid flex-1 gap-[12px] relative">
                <section className="sac-product-supervision-scope__role sac-product-supervision-scope__role--agent content-center rounded-[14px] grid gap-[6px] relative text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.17)] [z-index:1]">
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.87vw,0.83rem)]">
                    Agente
                  </strong>
                  <span className="[color:var(--muted)] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                    Ve sus conversaciones asignadas
                  </span>
                </section>
                <section className="sac-product-supervision-scope__conversation content-center self-center rounded-[14px] grid gap-[6px] relative text-center [background:rgb(31,94,133)] [border:1px_solid_rgba(47,128,176,0.17)] [border-color:rgba(47,128,176,0.4)]! [color:rgb(255,255,255)] [z-index:1] [@media(max-width:560px)]:[order:-1]">
                  <small className="uppercase [font-size:0.65rem] [font-weight:700] [letter-spacing:0.06em]">
                    Conversación activa
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.87vw,0.83rem)]">
                    Solicitud de servicio
                  </strong>
                  <span className="[color:rgb(223,241,251)] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                    Responsable y estado visibles
                  </span>
                </section>
                <section className="sac-product-supervision-scope__role sac-product-supervision-scope__role--leader content-center self-center rounded-[14px] grid gap-[6px] relative text-center [background:rgb(223,241,251)] [border:1px_solid_rgba(47,128,176,0.17)] [z-index:1]">
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.87vw,0.83rem)]">
                    Líder de equipo
                  </strong>
                  <span className="[color:var(--muted)] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                    Ve las conversaciones de su equipo
                  </span>
                </section>
                <section className="sac-product-supervision-scope__role sac-product-supervision-scope__role--supervisor content-center rounded-[14px] grid gap-[6px] relative text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.17)] [z-index:1]">
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.87vw,0.83rem)]">
                    Supervisor
                  </strong>
                  <span className="[color:var(--muted)] [font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.35]">
                    Visibilidad según permisos
                  </span>
                </section>
                <div
                  className="rounded-[40%] absolute [border:2px_dashed_rgba(47,128,176,0.35)] [inset:24%_18%] [z-index:0] [@media(max-width:560px)]:hidden"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>Colaboración</span>
            <h2>Deriva conversaciones sin perder el contexto del cliente.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Transfiere una atención a otro ejecutivo o equipo, agrega notas
              internas y conserva el historial para que la siguiente persona
              continúe desde el punto correcto.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/colaboracion"
            >
              Conocer las herramientas de colaboración{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una conversación se deriva de Ventas a Servicio junto con una nota interna y su contexto."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-collaboration-handoff items-stretch grid flex-1">
                <section className="content-center rounded-[14px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.88vw,0.84rem)]">
                    Camila · Ventas
                  </strong>
                  <p className="[color:rgb(41,67,79)]! [font-size:clamp(0.65rem,0.74vw,0.71rem)]! [line-height:1.4]!">
                    Cliente necesita apoyo después de la compra.
                  </p>
                  <span className="[color:var(--muted)] [font-size:0.65rem]">
                    Conversación iniciada
                  </span>
                </section>
                <section className="sac-product-collaboration-handoff__action content-center! rounded-[14px] grid gap-[9px] place-content-center text-center [background:rgb(223,241,251)]! [border:1px_solid_rgba(47,128,176,0.16)]">
                  <b className="[color:rgb(31,94,133)] [font-size:clamp(0.69rem,0.8vw,0.77rem)]">
                    Derivar a Servicio
                  </b>
                  <span className="[font-size:0.65rem] [line-height:1.35]">
                    Nota interna añadida
                  </span>
                  <i
                    className="not-italic [color:rgb(47,128,176)] [font-size:1.3rem]"
                    aria-hidden="true"
                  >
                    →
                  </i>
                </section>
                <section className="sac-product-collaboration-handoff__target content-center rounded-[14px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.88vw,0.84rem)]">
                    Daniel · Servicio
                  </strong>
                  <dl className="grid gap-[6px]">
                    <div className="rounded-[7px] grid gap-[5px] grid-cols-[0.8fr_1.2fr] [background:rgb(242,247,250)] [font-size:0.65rem] [line-height:1.3]">
                      <dt className="[font-weight:700]">Motivo</dt>
                      <dd className="[color:var(--muted)]">
                        Solicitud postventa
                      </dd>
                    </div>
                    <div className="rounded-[7px] grid gap-[5px] grid-cols-[0.8fr_1.2fr] [background:rgb(242,247,250)] [font-size:0.65rem] [line-height:1.3]">
                      <dt className="[font-weight:700]">Historial</dt>
                      <dd className="[color:var(--muted)]">Disponible</dd>
                    </div>
                    <div className="rounded-[7px] grid gap-[5px] grid-cols-[0.8fr_1.2fr] [background:rgb(242,247,250)] [font-size:0.65rem] [line-height:1.3]">
                      <dt className="[font-weight:700]">Próximo paso</dt>
                      <dd className="[color:var(--muted)]">
                        Contactar al cliente
                      </dd>
                    </div>
                  </dl>
                </section>
                <p className="rounded-[10px] text-center [background:rgb(31,94,133)] [color:rgb(255,255,255)]! [font-size:clamp(0.65rem,0.76vw,0.73rem)]! [font-weight:700] [line-height:1.35]!">
                  La conversación continúa con contexto
                </p>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Productividad</span>
            <h2>
              Responde con mayor consistencia usando recursos preparados por tu
              equipo.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Utiliza respuestas rápidas, plantillas, botones, listas y enlaces
              para resolver consultas frecuentes sin redactar cada mensaje desde
              cero. La disponibilidad de cada recurso depende del canal y de la
              configuración implementada.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/productividad"
            >
              Conocer las herramientas de productividad{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="El equipo selecciona recursos preparados para responder al cliente de forma consistente."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-productivity-composer grid flex-1 gap-[11px]">
                <p className="sac-product-productivity-composer__incoming rounded-[11px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)] [color:rgb(41,67,79)]! [font-size:clamp(0.66rem,0.78vw,0.74rem)]! [line-height:1.4]!">
                  <b>Cliente:</b> Necesito información del servicio.
                </p>
                <div className="sac-product-productivity-composer__resources content-center grid gap-[8px]">
                  <button
                    className="rounded-[10px] text-left [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.18)] [color:rgb(41,67,79)] [font:700_clamp(0.65rem,0.75vw,0.72rem)/1.3_Poppins,sans-serif] [width:100%]"
                    type="button"
                    tabIndex={-1}
                  >
                    Respuesta rápida
                  </button>
                  <button
                    className="rounded-[10px] text-left [background:rgb(223,241,251)] [border:1px_solid_rgba(47,128,176,0.18)] [border-color:rgb(47,128,176)]! [color:rgb(31,94,133)] [font:700_clamp(0.65rem,0.75vw,0.72rem)/1.3_Poppins,sans-serif] [width:100%]"
                    type="button"
                    tabIndex={-1}
                    aria-pressed="true"
                  >
                    Plantilla con botones
                  </button>
                  <button
                    className="rounded-[10px] text-left [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.18)] [color:rgb(41,67,79)] [font:700_clamp(0.65rem,0.75vw,0.72rem)/1.3_Poppins,sans-serif] [width:100%]"
                    type="button"
                    tabIndex={-1}
                  >
                    Lista de opciones
                  </button>
                </div>
                <section className="sac-product-productivity-composer__preview content-center rounded-[15px] grid gap-[9px] [background:rgb(255,255,255)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.06em]">
                    Respuesta preparada
                  </small>
                  <p className="[color:rgb(41,67,79)]! [font-size:clamp(0.65rem,0.75vw,0.72rem)]! [line-height:1.4]!">
                    Tenemos información para ayudarte a elegir el servicio.
                  </p>
                  <div className="grid gap-[7px]">
                    <span className="rounded-[8px] text-center [border:1px_solid_rgb(145,198,226)] [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:700]">
                      Ver información
                    </span>
                    <span className="rounded-[8px] text-center [border:1px_solid_rgb(145,198,226)] [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:700]">
                      Hablar con un ejecutivo
                    </span>
                  </div>
                </section>
                <strong className="sac-product-productivity-composer__note rounded-[9px] text-center [background:rgb(237,247,252)] [color:rgb(31,94,133)] [font-size:0.65rem]">
                  Recursos preparados por el equipo
                </strong>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>Campañas</span>
            <h2>Activa comunicaciones por WhatsApp y revisa su resultado.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Gestiona campañas con plantillas aprobadas, botones y llamadas a
              la acción. Revisa los estados disponibles de envío y respuesta de
              acuerdo con la información registrada en la plataforma.
            </p>
            <p className="sac-products-row__note [border-left:3px_solid_var(--blue)] [color:var(--muted)]! [font-size:0.9rem]! [line-height:1.7]">
              La aprobación de plantillas, los límites, las categorías y los
              cargos externos dependen de las condiciones de WhatsApp Business
              Platform y del alcance contratado.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/campanas"
            >
              Conocer las campañas{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una campaña avanza desde la configuración y la plantilla aprobada hasta sus estados de entrega y respuesta."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-campaign-flow items-center grid flex-1">
                <section className="sac-product-campaign-flow__setup content-center rounded-[14px] grid gap-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.05em]">
                    1 · Configuración
                  </small>
                  <span className="rounded-[8px] [font-size:0.65rem] [font-weight:700] [line-height:1.3]">
                    Plantilla aprobada
                  </span>
                  <span className="rounded-[8px] [font-size:0.65rem] [font-weight:700] [line-height:1.3]">
                    Segmento seleccionado
                  </span>
                </section>
                <i
                  className="not-italic [color:rgb(47,128,176)] [font-size:1.2rem] [font-weight:800] [@media(max-width:560px)]:text-center"
                  aria-hidden="true"
                >
                  →
                </i>
                <section className="sac-product-campaign-flow__message content-center rounded-[14px] grid gap-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.05em]">
                    2 · Vista previa
                  </small>
                  <strong className="[font-size:clamp(0.72rem,0.85vw,0.8rem)]">
                    Novedades para tu empresa
                  </strong>
                  <p className="[color:rgb(41,67,79)]! [font-size:0.65rem]! [line-height:1.4]!">
                    Conoce la información disponible para tu operación.
                  </p>
                  <span className="rounded-[8px] text-center [color:rgb(255,255,255)] [font-size:0.65rem] [font-weight:700]">
                    Ver información
                  </span>
                </section>
                <i
                  className="not-italic [color:rgb(47,128,176)] [font-size:1.2rem] [font-weight:800] [@media(max-width:560px)]:text-center"
                  aria-hidden="true"
                >
                  →
                </i>
                <section className="sac-product-campaign-flow__states content-center rounded-[14px] grid gap-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <small className="uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.05em]">
                    3 · Seguimiento
                  </small>
                  <span className="rounded-[8px] [border-left:3px_solid_rgb(47,128,176)] [font-size:0.65rem] [font-weight:700] [line-height:1.3]">
                    Enviados
                  </span>
                  <span className="rounded-[8px] [border-left:3px_solid_rgb(47,128,176)] [font-size:0.65rem] [font-weight:700] [line-height:1.3]">
                    Entregados
                  </span>
                  <span className="rounded-[8px] [border-left:3px_solid_rgb(47,128,176)] [font-size:0.65rem] [font-weight:700] [line-height:1.3]">
                    Respondidos
                  </span>
                </section>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Número oficial de WhatsApp</span>
            <h2>
              Mantén la relación con tus clientes en un canal corporativo.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Centraliza la atención en un número oficial de la empresa y reduce
              la dependencia de teléfonos personales. El historial y la
              continuidad de la operación permanecen asociados al canal
              corporativo, sujeto a la configuración y a las condiciones de
              WhatsApp Business Platform.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/numero-oficial"
            >
              Conocer el número oficial{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="El número oficial pertenece a la empresa, conecta sus puntos de contacto y mantiene la continuidad del equipo."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="grid flex-1 gap-[11px] grid-rows-[auto_1fr_auto]">
                <div className="sac-product-official-number__touchpoints grid">
                  <span className="rounded-[10px] text-center [border:1px_solid_rgba(47,128,176,0.16)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700]">
                    Sitio web
                  </span>
                  <span className="rounded-[10px] text-center [border:1px_solid_rgba(47,128,176,0.16)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700]">
                    Campañas
                  </span>
                  <span className="rounded-[10px] text-center [border:1px_solid_rgba(47,128,176,0.16)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700]">
                    Atención al cliente
                  </span>
                </div>
                <section className="sac-product-official-number__identity rounded-[18px] grid gap-[7px] justify-items-center place-content-center text-center w-[min(100%,340px)] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.3)]">
                  <span className="sac-product-channel-badge sac-product-channel-badge--whatsapp items-center not-italic justify-center [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.65rem] [font-weight:800] [line-height:1]">
                    WhatsApp
                  </span>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(1rem,1.55vw,1.35rem)] [letter-spacing:-0.02em]">
                    +56 9 1234 5678
                  </strong>
                  <b className="[color:rgb(31,94,133)] [font-size:clamp(0.7rem,0.85vw,0.8rem)]">
                    Número oficial de la empresa
                  </b>
                  <small className="[color:var(--muted)] [font-size:0.65rem]">
                    WhatsApp Business Platform
                  </small>
                </section>
                <div className="sac-product-official-number__continuity items-center rounded-[11px] grid gap-[7px] [background:rgb(223,241,251)]">
                  <small className="[color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:800] [@media(max-width:560px)]:text-center [@media(max-width:560px)]:[grid-column:1/-1]">
                    El canal pertenece a la empresa
                  </small>
                  <span className="rounded-[7px] text-center [font-size:0.65rem] [font-weight:700]">
                    Camila
                  </span>
                  <span className="rounded-[7px] text-center [font-size:0.65rem] [font-weight:700]">
                    Daniel
                  </span>
                  <span className="rounded-[7px] text-center [font-size:0.65rem] [font-weight:700]">
                    Equipo Servicio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>Experiencia del cliente</span>
            <h2>Mide la atención desde la misma conversación.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Envía encuestas CSAT o NPS por WhatsApp para que el cliente pueda
              responder sin salir del canal. Revisa los resultados por equipo o
              usuario según los datos registrados y la configuración
              implementada.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/experiencia"
            >
              Conocer las encuestas de experiencia{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="El cliente responde una encuesta dentro de WhatsApp y la empresa revisa los resultados por equipo o usuario."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-experience-survey items-center grid flex-1 gap-[11px]">
                <section className="sac-product-experience-survey__conversation content-center rounded-[15px] grid gap-[11px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <span className="sac-product-channel-badge sac-product-channel-badge--whatsapp items-center not-italic justify-center [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.65rem] [font-weight:800] [line-height:1]">
                    WhatsApp
                  </span>
                  <p className="[color:rgb(41,67,79)]! [font-size:clamp(0.69rem,0.82vw,0.78rem)]! [font-weight:700] [line-height:1.4]!">
                    ¿Cómo evaluarías la atención recibida?
                  </p>
                  <div className="grid gap-[5px] grid-cols-[repeat(5,1fr)]">
                    <span className="aspect-square rounded-[8px] place-items-center [border:1px_solid_rgb(168,206,222)] [color:rgb(31,94,133)] [font-size:0.7rem] [font-weight:800]">
                      1
                    </span>
                    <span className="aspect-square rounded-[8px] place-items-center [border:1px_solid_rgb(168,206,222)] [color:rgb(31,94,133)] [font-size:0.7rem] [font-weight:800]">
                      2
                    </span>
                    <span className="aspect-square rounded-[8px] place-items-center [border:1px_solid_rgb(168,206,222)] [color:rgb(31,94,133)] [font-size:0.7rem] [font-weight:800]">
                      3
                    </span>
                    <span className="is-selected aspect-square rounded-[8px] place-items-center [border:1px_solid_rgb(168,206,222)] [color:rgb(255,255,255)] [font-size:0.7rem] [font-weight:800]">
                      4
                    </span>
                    <span className="aspect-square rounded-[8px] place-items-center [border:1px_solid_rgb(168,206,222)] [color:rgb(31,94,133)] [font-size:0.7rem] [font-weight:800]">
                      5
                    </span>
                  </div>
                  <small className="[color:var(--muted)] [font-size:0.65rem]">
                    Respuesta registrada
                  </small>
                </section>
                <i
                  className="not-italic [color:rgb(47,128,176)] [font-size:1.25rem] [@media(max-width:560px)]:text-center"
                  aria-hidden="true"
                >
                  →
                </i>
                <section className="sac-product-experience-survey__results content-center rounded-[15px] grid gap-[11px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                  <header className="flex gap-[8px] justify-between [font-size:clamp(0.69rem,0.82vw,0.78rem)]">
                    <strong>Resultados</strong>
                    <span className="[color:rgb(47,128,176)] [font-weight:800]">
                      CSAT · NPS
                    </span>
                  </header>
                  <div className="grid gap-[5px]">
                    <span className="[font-size:0.65rem] [font-weight:700]">
                      Equipo Ventas
                    </span>
                    <i className="[overflow:hidden]" aria-hidden="true" />
                  </div>
                  <div className="grid gap-[5px]">
                    <span className="[font-size:0.65rem] [font-weight:700]">
                      Equipo Servicio
                    </span>
                    <i className="[overflow:hidden]" aria-hidden="true" />
                  </div>
                  <div className="grid gap-[5px]">
                    <span className="[font-size:0.65rem] [font-weight:700]">
                      Por usuario
                    </span>
                    <i className="[overflow:hidden]" aria-hidden="true" />
                  </div>
                  <small className="[color:var(--muted)] [font-size:0.65rem]">
                    Datos ilustrativos
                  </small>
                </section>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Datos y reportería</span>
            <h2>
              Convierte la operación diaria en información para gestionar.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Consulta indicadores de conversaciones, atención, responsables y
              resultados disponibles para detectar cargas, tiempos y
              oportunidades de mejora. El alcance de los reportes depende del
              plan y de la información registrada.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/sac/datos"
            >
              Conocer los reportes{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Un tablero reúne indicadores, volumen de conversaciones y distribución por equipos."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="grid flex-1 gap-[11px] grid-rows-[auto_1fr_auto]">
                <div className="sac-product-reporting__indicators grid gap-[8px]">
                  <span className="rounded-[10px] gap-[4px] [border:1px_solid_rgba(47,128,176,0.15)] [@media(max-width:390px)]:items-center [@media(max-width:390px)]:grid-cols-[0.75fr_1.25fr]">
                    <i className="not-italic uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800]">
                      Recibidas
                    </i>
                    <b className="[font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.3]">
                      Conversaciones recibidas
                    </b>
                  </span>
                  <span className="rounded-[10px] gap-[4px] [border:1px_solid_rgba(47,128,176,0.15)] [@media(max-width:390px)]:items-center [@media(max-width:390px)]:grid-cols-[0.75fr_1.25fr]">
                    <i className="not-italic uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800]">
                      Activas
                    </i>
                    <b className="[font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.3]">
                      Conversaciones en atención
                    </b>
                  </span>
                  <span className="rounded-[10px] gap-[4px] [border:1px_solid_rgba(47,128,176,0.15)] [@media(max-width:390px)]:items-center [@media(max-width:390px)]:grid-cols-[0.75fr_1.25fr]">
                    <i className="not-italic uppercase [color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800]">
                      Cerradas
                    </i>
                    <b className="[font-size:clamp(0.65rem,0.73vw,0.7rem)] [line-height:1.3]">
                      Conversaciones resueltas
                    </b>
                  </span>
                </div>
                <section className="sac-product-reporting__chart rounded-[13px] grid gap-[9px] grid-rows-[auto_1fr] min-h-[155px] [background:rgb(255,255,255)]">
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.84vw,0.8rem)]">
                    Volumen de conversaciones
                  </strong>
                  <div
                    className="items-end flex gap-[7px] [background:repeating-linear-gradient(transparent_0px,transparent_28px,rgb(237,243,246)_29px)] [border-bottom:1px_solid_rgb(204,221,230)]"
                    aria-hidden="true"
                  >
                    <i className="flex-1" />
                    <i className="flex-1" />
                    <i className="flex-1" />
                    <i className="flex-1" />
                    <i className="flex-1" />
                    <i className="flex-1" />
                  </div>
                </section>
                <div className="sac-product-reporting__breakdown items-center grid gap-[7px]">
                  <small className="[color:var(--muted)] [font-size:0.65rem] [font-weight:700] [@media(max-width:560px)]:[grid-column:1/-1]">
                    Distribución por equipo
                  </small>
                  <span className="rounded-[8px] text-center [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:700]">
                    Ventas
                  </span>
                  <span className="rounded-[8px] text-center [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:700]">
                    Servicio
                  </span>
                  <span className="rounded-[8px] text-center [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:700]">
                    Postventa
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal in items-center grid">
          <div className="sac-products-row__content">
            <span>Gestión comercial</span>
            <h2>Conecta la conversación con tu proceso comercial.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Cuando IMPULSA SAC se utiliza junto con IMPULSA CRM, las
              conversaciones pueden relacionarse con prospectos, clientes y
              oportunidades para continuar la gestión comercial fuera del chat.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/embudos"
              rel="noopener noreferrer"
              target="_blank"
            >
              Conocer los embudos comerciales{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Una conversación de IMPULSA SAC se conecta con una oportunidad gestionada en IMPULSA CRM."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="sac-product-crm-connection items-stretch grid flex-1">
                <section className="sac-product-crm-connection__sac content-center rounded-[15px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.17)]">
                  <small className="[color:rgb(47,128,176)] [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    IMPULSA SAC
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.88vw,0.84rem)]">
                    Cliente interesado
                  </strong>
                  <p className="[color:rgb(41,67,79)]! [font-size:0.65rem]! [line-height:1.4]!">
                    Necesita propuesta comercial
                  </p>
                  <span className="rounded-[8px] [color:rgb(31,94,133)] [font-size:0.65rem] [font-weight:700]">
                    Conversación activa
                  </span>
                </section>
                <div className="sac-product-crm-connection__bridge grid gap-[8px] place-content-center text-center">
                  <span className="[color:var(--muted)] [font-size:0.65rem]">
                    Integración entre productos
                  </span>
                  <strong className="rounded-[9px] [background:rgb(31,94,133)] [color:rgb(255,255,255)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [line-height:1.35]">
                    Enviar a IMPULSA CRM
                  </strong>
                  <i
                    className="not-italic [color:rgb(47,128,176)] [font-size:1.3rem]"
                    aria-hidden="true"
                  >
                    →
                  </i>
                </div>
                <section className="sac-product-crm-connection__crm content-center rounded-[15px] grid gap-[9px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.17)] [border-color:rgba(5,139,138,0.28)]!">
                  <small className="[color:rgb(5,120,119)]! [font-size:0.65rem] [font-weight:800] [letter-spacing:0.07em]">
                    IMPULSA CRM
                  </small>
                  <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.88vw,0.84rem)]">
                    Prospecto creado
                  </strong>
                  <p className="[color:rgb(41,67,79)]! [font-size:0.65rem]! [line-height:1.4]!">
                    Etapa:{" "}
                    <b className="[color:rgb(5,120,119)]">Calificación</b>
                  </p>
                  <p className="[color:rgb(41,67,79)]! [font-size:0.65rem]! [line-height:1.4]!">
                    Responsable: Ejecutivo comercial
                  </p>
                </section>
              </div>
            </div>
          </div>
        </article>
        <article className="sac-products-row reveal sac-products-row--reverse in items-center grid">
          <div className="sac-products-row__content">
            <span>Implementación y acompañamiento</span>
            <h2>Implementamos la operación contigo.</h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Nuestro equipo acompaña el levantamiento, la configuración, la
              puesta en marcha y la capacitación para adaptar IMPULSA SAC al
              proceso real de tu empresa.
            </p>
            <p className="sac-products-row__note [border-left:3px_solid_var(--blue)] [color:var(--muted)]! [font-size:0.9rem]! [line-height:1.7]">
              La configuración, migración, integraciones y desarrollos
              especiales se definen según el plan y el alcance contratado.
            </p>
            <a
              className={
                "items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--blue)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/metodologia"
              rel="noopener noreferrer"
              target="_blank"
            >
              Conocer la Metodología IMPULSA{" "}
              <b className="[font-size:1.2em]" aria-hidden="true">
                →
              </b>
            </a>
          </div>
          <div className="sac-products-row__visual">
            <div
              className="sac-product-visual flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(251,253,255),rgb(232,245,253))] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="La implementación avanza desde el levantamiento de la operación hasta la capacitación y el acompañamiento."
            >
              <div className="sac-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(47,128,176,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA SAC</span>
                <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <ol className="sac-product-service-journey content-center grid flex-1 gap-[10px] list-none">
                <li className="grid gap-[12px] [min-width:0px] [@media(max-width:560px)]:items-center">
                  <b className="rounded-[50%] grid h-[44px] place-items-center relative w-[44px] [background:rgb(31,94,133)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem] [z-index:1]">
                    1
                  </b>
                  <div className="content-start rounded-[12px] grid gap-[6px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                    <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.66rem,0.78vw,0.74rem)] [line-height:1.35]">
                      Entendemos la operación
                    </strong>
                    <span className="[color:var(--muted)] [font-size:0.65rem] [line-height:1.35]">
                      Canales, equipos y objetivos.
                    </span>
                  </div>
                </li>
                <li className="grid gap-[12px] [min-width:0px] [@media(max-width:560px)]:items-center">
                  <b className="rounded-[50%] grid h-[44px] place-items-center relative w-[44px] [background:rgb(31,94,133)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem] [z-index:1]">
                    2
                  </b>
                  <div className="content-start rounded-[12px] grid gap-[6px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                    <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.66rem,0.78vw,0.74rem)] [line-height:1.35]">
                      Definimos la configuración
                    </strong>
                    <span className="[color:var(--muted)] [font-size:0.65rem] [line-height:1.35]">
                      Roles, reglas y flujos.
                    </span>
                  </div>
                </li>
                <li className="grid gap-[12px] [min-width:0px] [@media(max-width:560px)]:items-center">
                  <b className="rounded-[50%] grid h-[44px] place-items-center relative w-[44px] [background:rgb(31,94,133)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem] [z-index:1]">
                    3
                  </b>
                  <div className="content-start rounded-[12px] grid gap-[6px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                    <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.66rem,0.78vw,0.74rem)] [line-height:1.35]">
                      Implementamos y validamos
                    </strong>
                    <span className="[color:var(--muted)] [font-size:0.65rem] [line-height:1.35]">
                      Configuración y revisión operativa.
                    </span>
                  </div>
                </li>
                <li className="grid gap-[12px] [min-width:0px] [@media(max-width:560px)]:items-center">
                  <b className="rounded-[50%] grid h-[44px] place-items-center relative w-[44px] [background:rgb(31,94,133)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem] [z-index:1]">
                    4
                  </b>
                  <div className="content-start rounded-[12px] grid gap-[6px] [background:rgb(255,255,255)] [border:1px_solid_rgba(47,128,176,0.16)]">
                    <strong className="[font-family:Poppins,sans-serif] [font-size:clamp(0.66rem,0.78vw,0.74rem)] [line-height:1.35]">
                      Capacitamos y acompañamos
                    </strong>
                    <span className="[color:var(--muted)] [font-size:0.65rem] [line-height:1.35]">
                      Adopción y soporte continuo.
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </article>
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
            <span className="footer-legal-links [color:rgb(183,209,208)] [font-size:0.85rem]">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e32-cc84-7268-b913-55bccdf81f20"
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
