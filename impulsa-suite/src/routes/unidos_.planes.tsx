import { usePortalForm } from "@/hooks/use-portal-form";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/unidos.planes.css?raw";

export const Route = createFileRoute("/unidos_/planes")({
  head: () => ({
    meta: [
      { title: "Planes de Unidos | Desde USD 290 al mes" },
      {
        name: "description",
        content: "Planes de Unidos | Desde USD 290 al mes",
      },
      {
        property: "og:title",
        content: "Planes de Unidos | Desde USD 290 al mes",
      },
      {
        property: "og:description",
        content: "Planes de Unidos | Desde USD 290 al mes",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "unidos-page" },
    },
  },
  component: Index,
});

function Index() {
  const portalForm = usePortalForm("/unidos/planes");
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
  const [activeSlide3, setActiveSlide3] = useState(0);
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
  const carouselContent0 = (
    <>
      {activeSlide3 === 0 && (
        <Fragment key={0}>
          <h3>Conversemos sobre la configuración que necesitas</h3>
          <p className="form-subtitle">
            Cuéntanos qué capacidades y acompañamiento requiere tu organización.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-planes-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-planes-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-planes-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-planes-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-planes-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-planes-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-planes-web">
                Página web de tu empresa
              </label>
              <input
                type="text"
                id="unidos-planes-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-planes-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti">
              <button
                className="iti-btn"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setActiveSlide3((index) => (index + 1 + 3) % 3);
                }}
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="false"
                aria-controls="unidos-planes-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-planes-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="unidos-planes-pais-menu" hidden>
                <input
                  className="iti-search"
                  type="search"
                  placeholder="Buscar país o código…"
                  autoComplete="off"
                  aria-label="Buscar país o código"
                />
                <ul className="iti-list">
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇱 Chile +56
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇦🇷 Argentina +54
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇴 Bolivia +591
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇷 Brasil +55
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇴 Colombia +57
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇷 Costa Rica +506
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇨 Ecuador +593
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇸🇻 El Salvador +503
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇸 España +34
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇸 Estados Unidos +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇬🇹 Guatemala +502
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇭🇳 Honduras +504
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇲🇽 México +52
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇳🇮 Nicaragua +505
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇦 Panamá +507
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇾 Paraguay +595
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇪 Perú +51
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇩🇴 República Dominicana +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇾 Uruguay +598
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇻🇪 Venezuela +58
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <input type="hidden" name="telefono-codigo" defaultValue="+1" />
          </div>
          <div className="form-group">
            <label htmlFor="unidos-planes-comentarios">Comentarios</label>
            <textarea
              id="unidos-planes-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar propuesta{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
            </svg>
          </button>
          <input type="hidden" name="recaptcha_response" />
          <p
            className="suite-demo-form__status"
            role="status"
            aria-live="polite"
          />
          <p className="form-note">
            Sin compromiso · Tus datos están protegidos
          </p>
        </Fragment>
      )}
      {activeSlide3 === 1 && (
        <Fragment key={1}>
          <h3>Conversemos sobre la configuración que necesitas</h3>
          <p className="form-subtitle">
            Cuéntanos qué capacidades y acompañamiento requiere tu organización.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-planes-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-planes-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-planes-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-planes-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-planes-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-planes-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-planes-web">
                Página web de tu empresa
              </label>
              <input
                type="text"
                id="unidos-planes-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-planes-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="false"
                aria-controls="unidos-planes-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-planes-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="unidos-planes-pais-menu" hidden>
                <input
                  className="iti-search"
                  type="search"
                  placeholder="Buscar país o código…"
                  autoComplete="off"
                  aria-label="Buscar país o código"
                />
                <ul className="iti-list">
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇱 Chile +56
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇦🇷 Argentina +54
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇴 Bolivia +591
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇷 Brasil +55
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇴 Colombia +57
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇷 Costa Rica +506
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇨 Ecuador +593
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇸🇻 El Salvador +503
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇸 España +34
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇸 Estados Unidos +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇬🇹 Guatemala +502
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇭🇳 Honduras +504
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇲🇽 México +52
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇳🇮 Nicaragua +505
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇦 Panamá +507
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇾 Paraguay +595
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇪 Perú +51
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇩🇴 República Dominicana +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇾 Uruguay +598
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇻🇪 Venezuela +58
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <input type="hidden" name="telefono-codigo" defaultValue="+1" />
          </div>
          <div className="form-group">
            <label htmlFor="unidos-planes-comentarios">Comentarios</label>
            <textarea
              id="unidos-planes-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar propuesta{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
            </svg>
          </button>
          <input type="hidden" name="recaptcha_response" />
          <p
            className="suite-demo-form__status"
            role="status"
            aria-live="polite"
          />
          <p className="form-note">
            Sin compromiso · Tus datos están protegidos
          </p>
        </Fragment>
      )}
      {activeSlide3 === 2 && (
        <Fragment key={2}>
          <h3>Conversemos sobre la configuración que necesitas</h3>
          <p className="form-subtitle">
            Cuéntanos qué capacidades y acompañamiento requiere tu organización.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-planes-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-planes-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-planes-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-planes-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-planes-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-planes-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-planes-web">
                Página web de tu empresa
              </label>
              <input
                type="text"
                id="unidos-planes-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-planes-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti open" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="true"
                aria-controls="unidos-planes-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-planes-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="unidos-planes-pais-menu">
                <input
                  className="iti-search"
                  type="search"
                  placeholder="Buscar país o código…"
                  autoComplete="off"
                  aria-label="Buscar país o código"
                />
                <ul className="iti-list">
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇱 Chile +56
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇦🇷 Argentina +54
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇴 Bolivia +591
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇷 Brasil +55
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇴 Colombia +57
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇷 Costa Rica +506
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇨 Ecuador +593
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇸🇻 El Salvador +503
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇸 España +34
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇸 Estados Unidos +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇬🇹 Guatemala +502
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇭🇳 Honduras +504
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇲🇽 México +52
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇳🇮 Nicaragua +505
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇦 Panamá +507
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇾 Paraguay +595
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇪 Perú +51
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇩🇴 República Dominicana +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇾 Uruguay +598
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇻🇪 Venezuela +58
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <input type="hidden" name="telefono-codigo" defaultValue="+1" />
          </div>
          <div className="form-group">
            <label htmlFor="unidos-planes-comentarios">Comentarios</label>
            <textarea
              id="unidos-planes-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar propuesta{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
            </svg>
          </button>
          <input type="hidden" name="recaptcha_response" />
          <p
            className="suite-demo-form__status"
            role="status"
            aria-live="polite"
          />
          <p className="form-note">
            Sin compromiso · Tus datos están protegidos
          </p>
        </Fragment>
      )}
    </>
  );
  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}'
        }
      </style>
      <svg className="unidos-sprite absolute" aria-hidden="true">
        <defs>
          <symbol id="u-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </symbol>
          <symbol id="u-news" viewBox="0 0 24 24">
            <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />
          </symbol>
          <symbol id="u-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-11a3 3 0 1 0 0-6m2 17v-2a6 6 0 0 0-3-5.2" />
          </symbol>
          <symbol id="u-file" viewBox="0 0 24 24">
            <path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6m-6 4h5" />
          </symbol>
          <symbol id="u-flow" viewBox="0 0 24 24">
            <path d="M6 4h12v5H6zM6 15h12v5H6zM12 9v6M9 12l3 3 3-3" />
          </symbol>
          <symbol id="u-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6" />
            <path d="m16 16 4 4" />
          </symbol>
          <symbol id="u-check" viewBox="0 0 24 24">
            <path d="m5 12 4 4L19 6" />
          </symbol>
          <symbol id="u-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
        </defs>
      </svg>
      <header
        className="unidos-header bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffe6] sticky top-0 z-50 [backdrop-filter:blur(16px)]"
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="unidosHeader"
      >
        <div className="unidos-shell unidos-header__inner justify-between m-auto">
          <a
            className="unidos-brand tracking-[-0.06em]"
            aria-label="Unidos, inicio"
            href="/unidos"
          >
            <img
              className="unidos-brand__logo"
              width={702}
              height={242}
              src="/site-assets/fb28d291738f0950.png"
              alt="Unidos"
            />
          </a>
          <nav
            className={
              "unidos-nav gap-[27px] [@media(max-width:900px)]:bg-none [@media(max-width:900px)]:[background-position:0%_0%] [@media(max-width:900px)]:[background-size:auto_auto] [@media(max-width:900px)]:[background-repeat:repeat] [@media(max-width:900px)]:[background-origin:padding-box] [@media(max-width:900px)]:[background-clip:border-box] [@media(max-width:900px)]:[background-attachment:scroll] [@media(max-width:900px)]:bg-white [@media(max-width:900px)]:[box-shadow:rgba(43,31,81,0.08)_0px_15px_25px] [@media(max-width:900px)]:flex-col [@media(max-width:900px)]:left-0 [@media(max-width:900px)]:py-[20px] [@media(max-width:900px)]:px-[24px] [@media(max-width:900px)]:fixed [@media(max-width:900px)]:right-0 [@media(max-width:900px)]:[border-bottom:1px_solid_var(--unidos-line)]" +
              (mobileMenuOpen ? " is-open" : "")
            }
            id="unidosNav"
            aria-label="Navegación principal"
          >
            <a href="/">Inicio</a>
            <a href="/unidos">Unidos</a>
            <a href="/unidos/funcionalidades">Producto</a>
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
                className="solutions-menu__trigger items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent cursor-pointer gap-[5px]"
                aria-expanded={openMenu0 === "observed-0"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-0" ? null : "observed-0",
                  );
                }}
                type="button"
                aria-controls="unidosSolutionsMenu"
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
                id="unidosSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="365"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e3d-2c96-7d27-a5d8-7d5607a96dbe"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a className="unidos-nav__mobile-cta" href="#contacto">
              Solicitar demostración
            </a>
          </nav>
          <div className="unidos-header__actions">
            <a
              className="unidos-button unidos-button--small items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] gap-[8px] justify-center py-[10px] px-[15px]"
              href="#contacto"
            >
              Solicitar demostración
            </a>
            <button
              className="unidos-menu [@media(max-width:900px)]:bg-none [@media(max-width:900px)]:[background-position:0%_0%] [@media(max-width:900px)]:[background-size:auto_auto] [@media(max-width:900px)]:[background-repeat:repeat] [@media(max-width:900px)]:[background-origin:padding-box] [@media(max-width:900px)]:[background-clip:border-box] [@media(max-width:900px)]:[background-attachment:scroll] [@media(max-width:900px)]:bg-transparent [@media(max-width:900px)]:text-(--unidos-primary) [@media(max-width:900px)]:p-[6px] [@media(max-width:900px)]:[border:0px]"
              id="unidosMenu"
              type="button"
              aria-label="Abrir menú"
              aria-controls="unidosNav"
              aria-expanded={mobileMenuOpen}
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <svg>
                <use {...({ href: "#u-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main className="unidos-plans-page">
        <ImportedSectionUnaSoluciNAdaptada />
        <ImportedSectionComienzaDesdeUSD290 />
        <section className="unidos-plan-capabilities bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe]">
          <div className="unidos-shell m-auto">
            <header className="mt-auto mr-auto mb-[42px] ml-auto max-w-[760px] text-center">
              <span className="unidos-eyebrow">
                Capacidades disponibles según configuración
              </span>
              <h2>Construye la solución que necesita tu organización.</h2>
            </header>
            <div className="unidos-plan-capabilities__grid">
              <article>
                <h3>Comunicación interna</h3>
                <p>
                  Noticias · Comunicados · Galerías · Calendario · Directorio.
                </p>
              </article>
              <article>
                <h3>Colaboración</h3>
                <p>Canales · Chat · Comunidades · Participación interna.</p>
              </article>
              <article>
                <h3>Conocimiento</h3>
                <p>
                  Librería digital · Información corporativa · Coach IA ·
                  Políticas y procedimientos.
                </p>
              </article>
              <article>
                <h3>Procesos internos</h3>
                <p>
                  Solicitudes · Aprobaciones · Documentos · Firma unificada.
                </p>
              </article>
            </div>
          </div>
        </section>
        <ImportedSectionAmplAUnidosSeg />
        <section className="unidos-service-level bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f4f1fb]">
          <div className="unidos-shell m-auto">
            <header className="mt-auto mr-auto mb-[42px] ml-auto max-w-[750px] text-center">
              <span className="unidos-eyebrow">Nivel de servicio</span>
              <h2>
                El acompañamiento se adapta a la complejidad de tu
                implementación.
              </h2>
            </header>
            <div className="unidos-service-level__grid">
              <article>
                <h3>Puesta en marcha</h3>
                <p>
                  Configuración inicial, estructura y permisos, preparación de
                  contenidos o datos, capacitación de administradores y apoyo de
                  lanzamiento.
                </p>
                <b>Definido en la propuesta</b>
              </article>
              <article>
                <h3>Soporte y acompañamiento</h3>
                <p>
                  Canales de soporte, asistencia a administradores, guía
                  funcional y acompañamiento de adopción cuando sea contratado.
                </p>
                <b>Definido en la propuesta</b>
              </article>
              <article>
                <h3>Evolución e integraciones</h3>
                <p>
                  Nuevas configuraciones, procesos adicionales, integraciones y
                  desarrollos según alcance.
                </p>
                <b>Definido en la propuesta</b>
              </article>
            </div>
          </div>
        </section>
        <section className="unidos-pricing-summary">
          <div className="unidos-shell m-auto">
            <h2 className="text-center">Resumen de configuración</h2>
            <dl className="rounded-[15px] m-auto max-w-[850px] overflow-hidden [border:1px_solid_var(--unidos-line)]">
              <div className="[border-bottom:1px_solid_var(--unidos-line)]">
                <dt className="text-(--unidos-ink) font-bold">
                  Precio inicial
                </dt>
                <dd className="text-(--unidos-primary) font-semibold m-0">
                  Desde USD 290 al mes
                </dd>
              </div>
              <div className="[border-bottom:1px_solid_var(--unidos-line)]">
                <dt className="text-(--unidos-ink) font-bold">
                  Funcionalidades
                </dt>
                <dd className="text-(--unidos-primary) font-semibold m-0">
                  Según configuración
                </dd>
              </div>
              <div className="[border-bottom:1px_solid_var(--unidos-line)]">
                <dt className="text-(--unidos-ink) font-bold">
                  Nivel de servicio
                </dt>
                <dd className="text-(--unidos-primary) font-semibold m-0">
                  Según propuesta
                </dd>
              </div>
              <div className="[border-bottom:1px_solid_var(--unidos-line)]">
                <dt className="text-(--unidos-ink) font-bold">
                  Puesta en marcha
                </dt>
                <dd className="text-(--unidos-primary) font-semibold m-0">
                  Según alcance
                </dd>
              </div>
              <div className="[border-bottom:1px_solid_var(--unidos-line)]">
                <dt className="text-(--unidos-ink) font-bold">Integraciones</dt>
                <dd className="text-(--unidos-primary) font-semibold m-0">
                  Cotización personalizada
                </dd>
              </div>
              <div className="[border:0px]">
                <dt className="text-(--unidos-ink) font-bold">
                  Desarrollos a medida
                </dt>
                <dd className="text-(--unidos-primary) font-semibold m-0">
                  Cotización personalizada
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="unidos-config-examples">
          <div className="unidos-shell m-auto">
            <h2 className="text-center">Ejemplos de configuración</h2>
            <div>
              <article>
                <h3>Comunicación interna</h3>
                <p>
                  Noticias, directorio, calendario, documentos y participación.
                </p>
              </article>
              <article>
                <h3>Colaboración y conocimiento</h3>
                <p>Canales, Chat, librería digital y Coach IA.</p>
              </article>
              <article>
                <h3>Procesos corporativos</h3>
                <p>
                  Flujos, aprobaciones, documentos personales y Firma unificada.
                </p>
              </article>
            </div>
            <small>
              Configuración referencial. Alcance sujeto a evaluación.
            </small>
          </div>
        </section>
        <section
          className="unidos-final bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white text-center"
          id="unidos-plans-cta"
        >
          <div className="unidos-shell m-auto max-w-[780px]">
            <span className="unidos-eyebrow">Conversemos</span>
            <h2>
              Construyamos una solución para <span>tu organización</span>.
            </h2>
            <p>
              Cuéntanos qué procesos, capacidades y nivel de acompañamiento
              necesita tu empresa. Prepararemos una propuesta acorde con su
              operación.
            </p>
            <div className="unidos-actions flex-wrap justify-center mt-[28px]">
              <a
                className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
                href="#contacto"
              >
                Solicitar propuesta{" "}
                <svg>
                  <use {...({ href: "#u-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="unidos-button unidos-button--secondary items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-transparent border-(--unidos-primary-muted)! rounded-[10px] shadow-none gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
                href="/unidos/funcionalidades"
              >
                Conocer funcionalidades
              </a>
            </div>
          </div>
        </section>
        <section
          className="unidos-demo [background:linear-gradient(135deg,rgb(45,34,86),rgb(29,26,44))]"
          id="contacto"
        >
          <div className="unidos-shell m-auto">
            <header
              className="unidos-demo__head unidos-reveal is-visible"
              data-site-import-scroll-header={
                '{"desktop":{"added":["is-visible"],"removed":[],"threshold":5832}}'
              }
            >
              <span className="unidos-eyebrow">Hablemos</span>
              <h2>Agenda tu demo y conoce UNIDOS en 30 minutos.</h2>
            </header>
            <div className="unidos-demo__grid">
              <div className="contact-faq min-w-0 [@media(max-width:860px)]:max-w-[700px]">
                <h3 className="cf-title tracking-[-0.035em]">
                  Preguntas frecuentes
                </h3>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Qué es Unidos?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Es una intranet para centralizar comunicación interna,
                    conocimiento y procesos de tu organización.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Podemos organizar canales por áreas o equipos?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Sí. Puedes estructurar espacios para áreas, sedes, proyectos
                    o comunidades según la forma en que trabaja tu empresa.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Se pueden publicar noticias y comunicados?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Sí. Unidos permite compartir novedades, comunicados y
                    contenidos con las audiencias que definas.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Cómo se administran los documentos internos?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Puedes centralizar políticas, procedimientos y otros
                    documentos en una biblioteca organizada por categorías y
                    permisos.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Incluye procesos y aprobaciones?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Permite configurar solicitudes internas y flujos de
                    aprobación de acuerdo con el alcance de tu implementación.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Se integra con otras plataformas?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Las integraciones se evalúan según los sistemas
                    involucrados, la configuración y el alcance definido para tu
                    proyecto.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Incluye acompañamiento de implementación?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Sí. El servicio contempla configuración, puesta en marcha y
                    acompañamiento según el plan contratado.
                  </p>
                </details>
              </div>
              <form
                className="contact-form suite-demo-form"
                method="post"
                data-site-import-carousel-root="0"
                onSubmit={portalForm.onSubmit}
                aria-busy={portalForm.isPending}
              >
                {carouselContent0}
              </form>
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
        id="batBeacon329234162717"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon603035124570"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionUnaSoluciNAdaptada() {
  return (
    <section className="unidos-plans-hero [background:radial-gradient(circle_at_77%_25%,rgb(221,213,244),transparent_31%),rgb(251,250,255)]">
      <div className="unidos-shell unidos-plans-hero__grid m-auto">
        <div>
          <span className="unidos-eyebrow">Planes · Unidos</span>
          <h1>
            Una solución{" "}
            <span>adaptada a la forma en que trabaja tu organización</span>.
          </h1>
          <p>
            Configura las capacidades de comunicación, colaboración,
            conocimiento y procesos internos que necesita tu empresa, con el
            nivel de acompañamiento adecuado para tu operación.
          </p>
          <div className="unidos-actions flex-wrap mt-[28px]">
            <a
              className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
              href="#configuracion"
            >
              Configurar mi solución{" "}
              <svg>
                <use {...({ href: "#u-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="unidos-button unidos-button--secondary items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-transparent border-(--unidos-primary-muted)! rounded-[10px] shadow-none gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
              href="/unidos/funcionalidades"
            >
              Conocer funcionalidades
            </a>
          </div>
        </div>
        <div
          className="unidos-module-map aspect-square rounded-[50%] m-auto relative [border:1px_dashed_var(--unidos-primary-muted)] [@media(max-width:900px)]:max-w-[380px]"
          role="img"
          aria-label="Ilustración de módulos configurables de Unidos"
        >
          <b className="text-center">
            <span>Unidos</span>
          </b>
          <i className="left-[12%] absolute top-[8%]">Comunicación</i>
          <i className="absolute right-[-3%] top-[23%]">Canales y Chat</i>
          <i className="bottom-[14%] absolute right-0">Conocimiento + IA</i>
          <i className="bottom-[5%] left-[22%] absolute">Procesos</i>
          <i className="left-[-10%] absolute top-[47%]">Firma</i>
          <i className="absolute right-[32%] top-[1%]">Servicio</i>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionComienzaDesdeUSD290() {
  return (
    <section className="unidos-pricing-config" id="configuracion">
      <div className="unidos-shell m-auto">
        <header className="mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="unidos-eyebrow">Configuración flexible</span>
          <h2>
            Comienza desde <span>USD 290 al mes</span>.
          </h2>
          <p>
            El valor final se define según las funcionalidades incorporadas y el
            nivel de servicio requerido por tu organización.
          </p>
        </header>
        <div className="unidos-pricing-config__grid">
          <article className="unidos-pricing-card">
            <span>Solución modular</span>
            <h3>Unidos</h3>
            <div className="unidos-price">
              <small>Desde</small>
              <b>USD 290</b>
              <em>al mes</em>
            </div>
            <p>
              La propuesta se configura de acuerdo con las capacidades que
              necesitas incorporar y el acompañamiento requerido para su
              implementación y operación.
            </p>
            <a
              className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] gap-[8px] justify-center py-[13px] px-[20px]"
              href="#contacto"
            >
              Solicitar propuesta{" "}
              <svg>
                <use {...({ href: "#u-arrow" } as any)} />
              </svg>
            </a>
            <a className="unidos-link text-center" href="#contacto">
              Agendar demostración
            </a>
            <div className="unidos-price-points my-[23px] mx-0 [border-top:1px_solid_var(--unidos-line)]">
              <span>Plataforma base</span>
              <span>Configuración según funcionalidades</span>
              <span>Nivel de servicio según propuesta</span>
            </div>
            <small className="unidos-price-note">
              El precio desde USD 290 al mes corresponde a una configuración
              inicial. Las funcionalidades, usuarios, integraciones, servicios y
              condiciones definitivas se detallan en la propuesta comercial.
            </small>
          </article>
          <aside className="unidos-plan-process">
            <h3>¿Cómo se configura tu plan?</h3>
            <ol className="m-0">
              <li>
                <b>1. Definimos las capacidades</b>
                <p>
                  Seleccionamos las herramientas de comunicación, colaboración,
                  conocimiento y procesos que necesita tu organización.
                </p>
              </li>
              <li>
                <b>2. Configuramos la solución</b>
                <p>
                  Adaptamos espacios, permisos, contenidos y flujos de acuerdo
                  con la estructura de tu empresa.
                </p>
              </li>
              <li>
                <b>3. Acordamos el nivel de servicio</b>
                <p>
                  Definimos la puesta en marcha, capacitación, soporte y
                  acompañamiento requeridos.
                </p>
              </li>
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAmplAUnidosSeg() {
  return (
    <section className="unidos-complements" id="complementos">
      <div className="unidos-shell m-auto">
        <header className="mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="unidos-eyebrow">Complementos</span>
          <h2>Amplía Unidos según las necesidades de tu operación.</h2>
          <p>
            Agrega capacidades especializadas a la configuración principal y
            construye una solución alineada con tus procesos internos.
          </p>
        </header>
        <div className="unidos-complement-grid">
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Canales y Chat</h3>
            <p>
              Organiza la comunicación por equipos, áreas, proyectos o
              comunidades y facilita conversaciones directas dentro de la
              plataforma.
            </p>
            <small>Canales · Miembros · Chat directo · Historial</small>
            <b>Según configuración</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Coach IA</h3>
            <p>
              Facilita la consulta de conocimiento interno utilizando
              información autorizada por la organización.
            </p>
            <small>
              Consultas · Políticas · Procedimientos · Información relacionada
            </small>
            <b>Según alcance</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Flujos y aprobaciones</h3>
            <p>
              Digitaliza solicitudes internas, revisiones de jefatura y procesos
              de aprobación con estados y trazabilidad.
            </p>
            <small>Solicitudes · Responsables · Estados · Historial</small>
            <b>Según configuración</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Firma unificada</h3>
            <p>
              Centraliza solicitudes de firma, participantes, estados y
              documentos firmados dentro de un mismo proceso.
            </p>
            <small>Solicitudes · Participantes · Estados · Historial</small>
            <b>Según alcance</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Documentos personales</h3>
            <p>
              Entrega a cada colaborador acceso privado a liquidaciones,
              certificados y otros documentos autorizados.
            </p>
            <small>Acceso privado · Certificados · Historial</small>
            <b>Según configuración</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Encuestas y buzones</h3>
            <p>
              Recopila opiniones, solicitudes, consultas e información interna
              mediante encuestas y formularios configurables.
            </p>
            <small>Encuestas · Consultas · Formularios</small>
            <b>Según configuración</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Estadísticas y participación</h3>
            <p>
              Consulta la actividad de publicaciones, canales y contenidos para
              comprender cómo participa la organización.
            </p>
            <small>Publicaciones · Canales · Contenidos</small>
            <b>Según alcance</b>
          </article>
          <article className="flex-col min-h-[245px]">
            <i>✦</i>
            <h3>Integraciones y desarrollos a medida</h3>
            <p>
              Conecta Unidos con procesos y sistemas de la organización de
              acuerdo con la factibilidad y alcance del proyecto.
            </p>
            <small>Factibilidad · Integraciones · Desarrollos</small>
            <b>Cotización personalizada</b>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] font-[family-name:Roboto,Arial,sans-serif]">
      <div className="suite-container m-auto">
        <div className="footer-grid">
          <div>
            <img
              className="footer-brand"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p>
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners m-0">
              <img
                className="opacity-80"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span>
                Meta
                <br />
                <small>Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="tracking-[0px]">Productos</h3>
            <a href="/crm">IMPULSA CRM</a>
            <a href="/sac">IMPULSA SAC</a>
            <a href="/complementos">Complementos</a>
            <a href="/metodologia">Metodología</a>
          </div>
          <div>
            <h3 className="tracking-[0px]">Empresa</h3>
            <a href="/nosotros">Nosotros</a>
            <a
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a href="/trabaja-con-nosotros">Trabaja con nosotros</a>
            <span className="footer-legal-links my-[9px] mx-0">
              <a href="/tos" rel="noopener noreferrer" target="_blank">
                TOS
              </a>{" "}
              y{" "}
              <a href="/privacidad" rel="noopener noreferrer" target="_blank">
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="tracking-[0px]">Recursos</h3>
            <a
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e3d-2c96-7d27-a5d8-7d5607a96dbe"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a href="/lp/partner">Sé Partner</a>
          </div>
        </div>
        <div className="footer-bottom justify-between mt-[45px] [border-top:1px_solid_rgba(255,255,255,0.13)]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials gap-[12px] [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className={
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
