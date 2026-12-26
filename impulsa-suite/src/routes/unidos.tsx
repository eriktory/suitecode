import { usePortalForm } from "@/hooks/use-portal-form";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/unidos.css?raw";

export const Route = createFileRoute("/unidos")({
  head: () => ({
    meta: [
      { title: "Unidos | Intranet social, comunicación y colaboración" },
      {
        name: "description",
        content: "Unidos | Intranet social, comunicación y colaboración",
      },
      {
        property: "og:title",
        content: "Unidos | Intranet social, comunicación y colaboración",
      },
      {
        property: "og:description",
        content: "Unidos | Intranet social, comunicación y colaboración",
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
  const portalForm = usePortalForm("/unidos");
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
          <h3>Conversemos sobre tu organización</h3>
          <p className="form-subtitle">
            Cuéntanos cómo quieres ordenar la comunicación interna y los
            procesos de tu equipo.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-web">Página web de tu empresa</label>
              <input
                type="text"
                id="unidos-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-telefono">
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
                aria-controls="unidos-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="unidos-pais-menu" hidden>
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
            <label htmlFor="unidos-comentarios">Comentarios</label>
            <textarea
              id="unidos-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar demostración{" "}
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
          <h3>Conversemos sobre tu organización</h3>
          <p className="form-subtitle">
            Cuéntanos cómo quieres ordenar la comunicación interna y los
            procesos de tu equipo.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-web">Página web de tu empresa</label>
              <input
                type="text"
                id="unidos-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="false"
                aria-controls="unidos-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="unidos-pais-menu" hidden>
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
            <label htmlFor="unidos-comentarios">Comentarios</label>
            <textarea
              id="unidos-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar demostración{" "}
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
          <h3>Conversemos sobre tu organización</h3>
          <p className="form-subtitle">
            Cuéntanos cómo quieres ordenar la comunicación interna y los
            procesos de tu equipo.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-web">Página web de tu empresa</label>
              <input
                type="text"
                id="unidos-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti open" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="true"
                aria-controls="unidos-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="unidos-pais-menu">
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
            <label htmlFor="unidos-comentarios">Comentarios</label>
            <textarea
              id="unidos-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar demostración{" "}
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
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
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
        className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffe6] sticky top-0 z-50 [backdrop-filter:blur(16px)] [border-bottom:1px_solid_rgba(71,50,136,0.1)]"
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="unidosHeader"
      >
        <div className="unidos-shell unidos-header__inner items-center flex gap-[24px] justify-between m-auto">
          <a
            className="unidos-brand tracking-[-0.06em]"
            aria-label="Unidos, inicio"
            href="#"
          >
            <img
              className="unidos-brand__logo block h-auto"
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
            <a className="is-active" aria-current="page" href="#">
              Unidos
            </a>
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
                data-site-import-responsive="663"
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
            <a href="/unidos/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e3b-1e7b-7dc2-bb31-b8719452838d"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a className="unidos-nav__mobile-cta" href="#contacto">
              Solicitar demostración
            </a>
          </nav>
          <div className="items-center flex gap-[10px]">
            <a
              className="unidos-button unidos-button--small items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] font-bold gap-[8px] justify-center py-[10px] px-[15px]"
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
      <main>
        <ImportedSectionConectaALasPersonas />
        <ImportedSection500EmpresasEn12 />
        <ImportedSectionDeInformaciNDispersa />
        <ImportedSectionUnaIntranetParaInformar />
        <ImportedSectionLaInformaciNImportante />
        <ImportedSectionCadaReaTieneUn />
        <ImportedSectionElConocimientoDeLa />
        <ImportedSectionSolicitudesConUnEstado />
        <ImportedSectionMSClaridadPara />
        <ImportedSectionLaOperaciNInterna />
        <ImportedSectionUnidosSeAdaptaA />
        <ImportedSectionTeAyudamosAConvertir />
        <section
          className="unidos-contact bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#24213a] text-[#ebe8f3] py-[clamp(75px,9vw,115px)] px-0"
          id="unidos-acompanamiento"
        >
          <div className="unidos-shell unidos-contact__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
            <div className="unidos-reveal is-visible">
              <span className="unidos-eyebrow">Conversemos</span>
              <h2>
                Conecta a tu organización en <span>un solo lugar</span>.
              </h2>
              <p>
                Te ayudamos a organizar la comunicación, el conocimiento y los
                procesos internos de tu empresa.
              </p>
              <ul className="list-none mt-[22px] mr-0 mb-0 ml-0 p-0">
                <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                  Revisamos tus necesidades de comunicación interna.
                </li>
                <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                  Definimos el alcance más adecuado para tu organización.
                </li>
                <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                  Te mostramos el flujo de solicitud de demostración existente.
                </li>
              </ul>
              <a
                className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] font-bold gap-[8px] justify-center py-[13px] px-[20px]"
                href="#contacto"
              >
                Solicitar demostración{" "}
                <svg>
                  <use {...({ href: "#u-arrow" } as any)} />
                </svg>
              </a>
            </div>
            <aside className="unidos-contact__aside unidos-reveal is-visible [background:linear-gradient(145deg,rgb(92,69,159),rgb(57,39,109))] border border-solid border-[#ffffff29] rounded-[17px] p-[34px]">
              <span className="uppercase [font:700_0.7rem_Poppins]">
                Unidos
              </span>
              <h3 className="text-white text-[1.4rem] leading-tight">
                Una intranet para mantener conectados a tus equipos.
              </h3>
              <p>
                La solicitud de demostración utiliza el formulario seguro
                existente de IMPULSA Suite.
              </p>
              <a href="#contacto">Ir al formulario de demostración →</a>
            </aside>
          </div>
        </section>
        <section className="unidos-final [background:radial-gradient(circle_at_50%_0px,rgb(236,231,250),transparent_55%),rgb(255,255,255)] py-[95px] px-0 text-center">
          <div className="unidos-shell unidos-reveal is-visible m-auto max-w-[780px]">
            <span className="unidos-eyebrow">Unidos</span>
            <h2>
              Comunicación interna para <span>trabajar con más contexto</span>.
            </h2>
            <div className="flex flex-wrap gap-[12px] justify-center mt-[28px]">
              <a
                className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] font-bold gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
                href="#contacto"
              >
                Solicitar demostración{" "}
                <svg>
                  <use {...({ href: "#u-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="unidos-button unidos-button--secondary items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-transparent border-(--unidos-primary-muted)! rounded-[10px] shadow-none font-bold gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
                href="/"
              >
                Conocer IMPULSA Suite
              </a>
            </div>
          </div>
        </section>
        <section
          className="unidos-demo [background:linear-gradient(135deg,rgb(45,34,86),rgb(29,26,44))] py-[clamp(72px,9vw,108px)] px-0"
          id="contacto"
        >
          <div className="unidos-shell m-auto">
            <header
              className="unidos-demo__head unidos-reveal is-visible"
              data-site-import-scroll-header={
                '{"desktop":{"added":["is-visible"],"removed":[],"threshold":9072}}'
              }
            >
              <span className="unidos-eyebrow">Hablemos</span>
              <h2>Agenda tu demo y conoce UNIDOS en 30 minutos.</h2>
            </header>
            <div className="unidos-demo__grid items-start grid gap-[clamp(32px,6vw,82px)]">
              <div className="min-w-0 pt-[12px] [@media(max-width:860px)]:max-w-[700px]">
                <h3 className="cf-title text-white tracking-[-0.035em]">
                  Preguntas frecuentes
                </h3>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Qué es Unidos?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
                    Es una intranet para centralizar comunicación interna,
                    conocimiento y procesos de tu organización.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Podemos organizar canales por áreas o equipos?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
                    Sí. Puedes estructurar espacios para áreas, sedes, proyectos
                    o comunidades según la forma en que trabaja tu empresa.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Se pueden publicar noticias y comunicados?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
                    Sí. Unidos permite compartir novedades, comunicados y
                    contenidos con las audiencias que definas.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Cómo se administran los documentos internos?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
                    Puedes centralizar políticas, procedimientos y otros
                    documentos en una biblioteca organizada por categorías y
                    permisos.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Incluye procesos y aprobaciones?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
                    Permite configurar solicitudes internas y flujos de
                    aprobación de acuerdo con el alcance de tu implementación.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Se integra con otras plataformas?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
                    Las integraciones se evalúan según los sistemas
                    involucrados, la configuración y el alcance definido para tu
                    proyecto.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Incluye acompañamiento de implementación?{" "}
                    <span
                      className="q-ic border border-solid border-[#ffffff47] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                      aria-hidden="true"
                    >
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p className="text-[#ffffffc2] leading-[1.62]">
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
        id="batBeacon580472720700"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon868434553681"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionConectaALasPersonas() {
  return (
    <section className="unidos-hero overflow-hidden relative" id="producto">
      <div
        className="inset-0 opacity-45 absolute [background-image:linear-gradient(rgba(71,50,136,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(71,50,136,0.05)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:radial-gradient(at_63%_30%,rgb(0,0,0),transparent_64%)]"
        aria-hidden="true"
      />
      <div className="unidos-shell unidos-hero__layout items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div className="unidos-reveal is-visible">
          <span className="unidos-eyebrow">
            Comunicación interna · Colaboración · Procesos
          </span>
          <h1>
            Conecta a las personas con{" "}
            <span>la información que mueve tu empresa</span>.
          </h1>
          <p>
            Centraliza noticias, conversaciones, conocimiento y procesos
            internos en una intranet social diseñada para que los equipos estén
            informados, participen y trabajen mejor.
          </p>
          <div className="flex flex-wrap gap-[12px] mt-[28px]">
            <a
              className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] [box-shadow:rgba(71,50,136,0.18)_0px_10px_22px] font-bold gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
              href="#contacto"
            >
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#u-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="unidos-button unidos-button--secondary items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-transparent border-(--unidos-primary-muted)! rounded-[10px] shadow-none font-bold gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
              href="#capacidades"
            >
              Conocer capacidades
            </a>
          </div>
          <ul className="unidos-values flex flex-wrap gap-[13px] list-none mt-[27px] mr-0 mb-0 ml-0 p-0">
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] py-[7px] px-[10px] [border:1px_solid_var(--unidos-primary-muted)]">
              Comunicación centralizada
            </li>
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] py-[7px] px-[10px] [border:1px_solid_var(--unidos-primary-muted)]">
              Conocimiento compartido
            </li>
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] py-[7px] px-[10px] [border:1px_solid_var(--unidos-primary-muted)]">
              Procesos trazables
            </li>
          </ul>
        </div>
        <div
          className="unidos-reveal is-visible relative [@media(max-width:900px)]:m-auto [@media(max-width:900px)]:max-w-[620px] [@media(max-width:900px)]:w-[calc(100%_-_24px)]"
          role="img"
          aria-label="Mockup ilustrativo de la intranet social Unidos"
        >
          <div className="unidos-feed bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#4732882b] rounded-[18px] [box-shadow:rgba(49,35,90,0.16)_0px_25px_70px] overflow-hidden">
            <div className="unidos-feed__top items-center flex gap-[18px] h-[47px] py-0 px-[18px] [border-bottom:1px_solid_rgb(238,234,245)] [font:600_0.72rem_Poppins]">
              <b>
                <span>Unidos</span>
              </b>
              <small>Inicio</small>
              <i className="text-(--unidos-primary) not-italic ml-auto">● 3</i>
            </div>
            <div className="unidos-feed__body grid min-h-[320px]">
              <aside className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe] text-[#777388] grid gap-[10px] [border-right:1px_solid_rgb(238,234,245)]">
                <span className="is-active rounded-[6px] p-[6px]">Inicio</span>
                <span>Noticias</span>
                <span>Canales</span>
                <span>Documentos</span>
                <span>Directorio</span>
              </aside>
              <div className="unidos-feed__content">
                <div className="unidos-announcement [background:linear-gradient(130deg,rgb(247,244,255),rgb(255,255,255))] rounded-[10px] p-[17px] [border:1px_solid_var(--unidos-primary-muted)]">
                  <small>COMUNICADO DE GERENCIA</small>
                  <b className="block text-[0.92rem] my-[3px] mx-0">
                    Nueva política comercial 2026
                  </b>
                  <p>
                    Revisa los lineamientos y materiales disponibles para los
                    equipos.
                  </p>
                  <a>Leer comunicado</a>
                </div>
                <div className="unidos-post text-[0.68rem] mt-[14px] pt-[13px] [border-top:1px_solid_rgb(240,237,246)]">
                  <div className="items-center flex gap-[7px]">
                    <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d8d0ee] rounded-[50%] text-(--unidos-primary) p-[6px] [font:700_0.56rem_Poppins]">
                      CM
                    </i>
                    <span className="grid">
                      <b>Camila Muñoz</b>
                      <small>Canal · Equipo Comercial</small>
                    </span>
                  </div>
                  <p>
                    Compartí la actualización para la reunión de coordinación
                    semanal.
                  </p>
                  <small>♡ 24 reacciones · 12 comentarios</small>
                </div>
              </div>
            </div>
          </div>
          <div className="unidos-float unidos-float--approval bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[11px] [box-shadow:rgba(43,31,81,0.15)_0px_14px_35px] font-[family-name:Poppins] py-[11px] px-[13px] absolute top-[19%] [border:1px_solid_var(--unidos-line)]">
            <small className="block font-bold">APROBACIÓN PENDIENTE</small>
            <b className="block text-[0.67rem]">Solicitud de vacaciones</b>
            <span className="text-[0.56rem]">Revisión de jefatura</span>
          </div>
          <div className="unidos-float unidos-float--coach items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[11px] [box-shadow:rgba(43,31,81,0.15)_0px_14px_35px] flex font-[family-name:Poppins] gap-[8px] py-[11px] px-[13px] absolute [border:1px_solid_var(--unidos-line)]">
            <i className="text-(--unidos-primary) not-italic">✦</i>
            <span className="text-[0.56rem]">
              <small className="block font-bold">COACH DE CONOCIMIENTO</small>
              <b className="block text-[0.67rem]">
                Encontré la política solicitada
              </b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection500EmpresasEn12() {
  return (
    <section
      className="clients-partners [background:linear-gradient(rgb(255,255,255)_0%,rgb(246,249,249)_34%,rgb(246,249,249)_100%)] overflow-hidden pb-[clamp(30px,3.8vw,48px)] pt-[clamp(26px,3.4vw,42px)]"
      aria-labelledby="clients-partners-title"
    >
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__heading max-w-[720px] text-center">
          <h2 className="tracking-[-0.02em]" id="clients-partners-title">
            <span className="[background:linear-gradient(120deg,rgb(5,139,138)_0%,rgb(7,168,166)_45%,rgb(53,120,170)_100%)_padding-box_text] [-webkit-text-fill-color:transparent]">
              +500 empresas en 12 países
            </span>{" "}
            confían en IMPULSA Suite.
          </h2>
          <p className="text-[#4d4d4d] leading-[1.7]">
            Confían en soluciones IMPULSA para digitalizar su operación.
          </p>
          <p className="clients-partners__experience text-[var(--suite-primary,#058b8a)] font-semibold leading-normal">
            Más de 9 años acompañando a empresas en Latinoamérica.
          </p>
        </div>
      </div>
      <div
        className="clients-partners__marquee mt-[8px] pt-[14px] relative [mask-image:linear-gradient(90deg,transparent,rgb(0,0,0)_8%,rgb(0,0,0)_92%,transparent)]"
        aria-label="Empresas que confían en IMPULSA Suite"
      >
        <div className="clients-partners__row items-center flex gap-0 w-max">
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt=""
            />
          </div>
        </div>
        <div className="clients-partners__row clients-partners__row--reverse items-center flex gap-0 mt-[16px] w-max">
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__partners mt-[38px] pt-[30px] [border-top:1px_solid_rgb(224,232,232)]">
          <p className="text-[#7a8a89] tracking-[0.12em] text-center uppercase">
            Aliados estratégicos
          </p>
          <div className="clients-partners__partner-row items-center flex flex-wrap justify-center">
            <img
              className="clients-partners__partner-logo mix-blend-multiply object-contain w-auto [transition:opacity_0.25s,transform_0.25s]"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="clients-partners__partner-logo object-contain w-auto [transition:opacity_0.25s,transform_0.25s]"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="clients-partners__meta items-center flex gap-[9px] [transition:opacity_0.25s,transform_0.25s]">
              <img
                className="block w-auto"
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
                data-site-import-svg-default-fit="contain"
              />
              <span className="flex flex-col leading-[1.05]">
                <strong className="text-[#0d2624]">Meta</strong>
                <small className="block">Business Partner</small>
              </span>
            </div>
            <img
              className="clients-partners__partner-logo object-contain w-auto [transition:opacity_0.25s,transform_0.25s]"
              width={960}
              height={235}
              src="/site-assets/037cbfe805f5d244.webp"
              alt="Entel"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDeInformaciNDispersa() {
  return (
    <section
      className="unidos-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white py-[clamp(72px,9vw,125px)] px-0"
      id="soluciones"
    >
      <div className="unidos-shell m-auto">
        <header
          className="unidos-section__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":1296}}'
          }
        >
          <span className="unidos-eyebrow">¿Por qué Unidos?</span>
          <h2>
            De información dispersa a una <span>organización conectada</span>.
          </h2>
          <p>
            Reúne comunicación, colaboración, conocimiento y procesos internos
            para que las personas encuentren lo que necesitan y participen con
            mayor contexto.
          </p>
        </header>
        <div className="unidos-problem-grid grid gap-[17px]">
          <article className="unidos-problem unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-news" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Información dispersa
            </h3>
            <p>
              Centraliza noticias, documentos y actualizaciones que hoy se
              pierden entre correos, chats y carpetas.
            </p>
          </article>
          <article className="unidos-problem unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-users" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Comunicación sin alcance
            </h3>
            <p>
              Publica contenidos para toda la organización, áreas, equipos o
              comunidades específicas.
            </p>
          </article>
          <article className="unidos-problem unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-search" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Conocimiento difícil de encontrar
            </h3>
            <p>
              Organiza información relevante para que sea más fácil de consultar
              y compartir.
            </p>
          </article>
          <article className="unidos-problem unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-flow" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Procesos sin trazabilidad
            </h3>
            <p>
              Gestiona solicitudes internas dentro de flujos visibles para las
              personas involucradas.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaIntranetParaInformar() {
  return (
    <section
      className="unidos-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe] py-[clamp(72px,9vw,125px)] px-0"
      id="capacidades"
    >
      <div className="unidos-shell m-auto">
        <header
          className="unidos-section__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":1944}}'
          }
        >
          <span className="unidos-eyebrow">Capacidades</span>
          <h2>
            Una intranet para informar, <span>colaborar y operar</span>.
          </h2>
        </header>
        <div className="unidos-capabilities__grid grid gap-[17px]">
          <article className="unidos-capability unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-news" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Noticias y novedades
            </h3>
            <p>
              Publica comunicaciones internas con imágenes, adjuntos,
              comentarios e interacción.
            </p>
          </article>
          <article className="unidos-capability unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-users" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Comunidades internas
            </h3>
            <p>
              Organiza la participación de las personas en espacios definidos
              por tu organización.
            </p>
          </article>
          <article className="unidos-capability unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-file" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Documentos y biblioteca
            </h3>
            <p>
              Disponibiliza archivos corporativos por áreas y categorías en un
              mismo espacio.
            </p>
          </article>
          <article className="unidos-capability unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-flow" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Solicitudes internas
            </h3>
            <p>
              Digitaliza formularios y solicitudes para ordenar su recepción y
              seguimiento.
            </p>
          </article>
          <article className="unidos-capability unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-search" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Directorio y calendario
            </h3>
            <p>
              Facilita la visibilidad de personas, hitos y comunicaciones
              relevantes.
            </p>
          </article>
          <article className="unidos-capability unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[9px] text-(--unidos-primary) p-[9px]">
              <use {...({ href: "#u-check" } as any)} />
            </svg>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Encuestas y participación
            </h3>
            <p>
              Recoge feedback y habilita espacios de participación dentro de la
              intranet.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaInformaciNImportante() {
  return (
    <section className="unidos-feature py-[clamp(76px,9vw,125px)] px-0">
      <div className="unidos-shell unidos-feature__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div className="unidos-feature__copy unidos-reveal is-visible">
          <span className="unidos-eyebrow">Comunicación interna</span>
          <h2>
            La información importante llega al <span>lugar correcto</span>.
          </h2>
          <p>
            Publica novedades para toda la empresa o segmentos específicos,
            reúne la conversación en un mismo espacio y conserva el historial de
            cada comunicación.
          </p>
          <ul className="list-none mt-[22px] mr-0 mb-0 ml-0 p-0">
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Noticias corporativas.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Comunicaciones por audiencia.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Comentarios e interacción.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Adjuntos y multimedia.
            </li>
          </ul>
        </div>
        <div
          className="unidos-news-panel unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(43,31,81,0.1)_0px_20px_48px] overflow-hidden [border:1px_solid_var(--unidos-line)]"
          role="img"
          aria-label="Mockup ilustrativo de comunicación interna"
        >
          <header className="text-(--unidos-ink) flex justify-between py-[15px] px-[19px] [border-bottom:1px_solid_rgb(238,234,245)] [font:700_0.73rem_Poppins]">
            <span>Noticias</span>
            <small>Publicar novedad</small>
          </header>
          <article className="p-[24px]">
            <em className="text-(--unidos-primary) uppercase [font:700_0.6rem_Poppins]">
              Para toda la organización
            </em>
            <h3 className="text-[1.15rem]">Encuentro anual de equipos</h3>
            <p>Revisa la agenda, ubicaciones y documentos informativos.</p>
            <div className="text-[#777777] flex gap-[14px] [font:600_0.67rem_Poppins]">
              <span>♡ 38</span>
              <span>14 comentarios</span>
              <b className="ml-auto">Visto por equipos</b>
            </div>
          </article>
          <aside className="grid gap-[7px] py-[15px] px-[22px] [border-top:1px_solid_rgb(238,234,245)] [font:600_0.7rem_Poppins]">
            <b>Comunicaciones recientes</b>
            <span>Actualización de beneficios</span>
            <span>Calendario corporativo</span>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCadaReaTieneUn() {
  return (
    <section className="unidos-feature bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe] py-[clamp(76px,9vw,125px)] px-0">
      <div className="unidos-shell unidos-feature__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div
          className="unidos-channel-panel unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(43,31,81,0.1)_0px_20px_48px] grid min-h-[280px] overflow-hidden [border:1px_solid_var(--unidos-line)] [@media(max-width:900px)]:order-2"
          role="img"
          aria-label="Mockup ilustrativo de comunidades internas"
        >
          <aside className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7f5fc] text-[#6d697b] grid gap-[9px] py-[20px] px-[13px] [font:600_0.67rem_Poppins]">
            <b>Comunidades</b>
            <span className="is-active rounded-[6px] p-[7px]">
              # equipo-comercial
            </span>
            <span># personas</span>
            <span># operaciones</span>
            <span># proyecto-norte</span>
          </aside>
          <div className="p-[20px]">
            <header className="grid pb-[10px] [border-bottom:1px_solid_rgb(238,234,245)]">
              <b className="text-[0.8rem]"># equipo-comercial</b>
              <small>18 integrantes</small>
            </header>
            <p className="flex gap-[9px]">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e1daf2] rounded-[50%] text-(--unidos-primary) h-[25px] p-[5px] [font:700_0.55rem_Poppins]">
                AC
              </i>
              <span className="grid">
                <b>Ana Castillo</b>
                <small>
                  Compartió el material de coordinación para esta semana.
                </small>
              </span>
            </p>
            <p className="flex gap-[9px]">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e1daf2] rounded-[50%] text-(--unidos-primary) h-[25px] p-[5px] [font:700_0.55rem_Poppins]">
                RM
              </i>
              <span className="grid">
                <b>Rodrigo Muñoz</b>
                <small>Gracias, ya está disponible para el equipo.</small>
              </span>
            </p>
            <footer className="border border-solid border-[#e7e3ef] rounded-[6px] text-[#aaaaaa] text-[0.65rem] p-[8px]">
              Escribe una actualización…
            </footer>
          </div>
        </div>
        <div className="unidos-feature__copy unidos-reveal is-visible">
          <span className="unidos-eyebrow">Canales y equipos</span>
          <h2>
            Cada área tiene un espacio para <span>coordinarse</span>.
          </h2>
          <p>
            Organiza la colaboración por área, sede, proyecto o comunidad, sin
            perder el contexto entre comunicaciones.
          </p>
          <ul className="list-none mt-[22px] mr-0 mb-0 ml-0 p-0">
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Espacios por equipo.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Comunidades internas.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Administración de miembros.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Contexto para cada conversación.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElConocimientoDeLa() {
  return (
    <section className="unidos-feature py-[clamp(76px,9vw,125px)] px-0">
      <div className="unidos-shell unidos-feature__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div className="unidos-feature__copy unidos-reveal is-visible">
          <span className="unidos-eyebrow">Conocimiento</span>
          <h2>
            El conocimiento de la empresa, más fácil de <span>encontrar</span>.
          </h2>
          <p>
            Centraliza políticas, procedimientos y contenidos internos para que
            las personas puedan consultarlos con mayor rapidez y contexto.
          </p>
          <ul className="list-none mt-[22px] mr-0 mb-0 ml-0 p-0">
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Biblioteca de documentos.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Información por áreas.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Políticas y procedimientos.
            </li>
            <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
              Contenido corporativo disponible.
            </li>
          </ul>
        </div>
        <div
          className="unidos-library unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(43,31,81,0.1)_0px_20px_48px] overflow-hidden [border:1px_solid_var(--unidos-line)]"
          role="img"
          aria-label="Mockup ilustrativo de biblioteca de conocimiento"
        >
          <header className="text-(--unidos-ink) flex justify-between py-[15px] px-[19px] [border-bottom:1px_solid_rgb(238,234,245)] [font:700_0.73rem_Poppins]">
            <b>Biblioteca interna</b>
            <span>⌕ Buscar información</span>
          </header>
          <div className="grid">
            <aside className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7f5fc] text-[#777777] grid gap-[9px] p-[17px] [font:600_0.66rem_Poppins]">
              <b>Categorías</b>
              <span>Personas</span>
              <span>Operaciones</span>
              <span>Políticas</span>
              <span>Comercial</span>
            </aside>
            <section className="p-[19px]">
              <small>RESULTADOS DESTACADOS</small>
              <article className="flex gap-[10px] py-[12px] px-0 [border-bottom:1px_solid_rgb(238,234,245)]">
                <svg className="text-(--unidos-primary)">
                  <use {...({ href: "#u-file" } as any)} />
                </svg>
                <span className="grid [font:600_0.72rem_Poppins]">
                  <b>Política comercial 2026</b>
                  <small className="font-normal">
                    Actualizada hoy · Gerencia Comercial
                  </small>
                </span>
              </article>
              <article className="flex gap-[10px] py-[12px] px-0 [border-bottom:1px_solid_rgb(238,234,245)]">
                <svg className="text-(--unidos-primary)">
                  <use {...({ href: "#u-file" } as any)} />
                </svg>
                <span className="grid [font:600_0.72rem_Poppins]">
                  <b>Procedimiento de solicitudes</b>
                  <small className="font-normal">
                    Personas · Documento interno
                  </small>
                </span>
              </article>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSolicitudesConUnEstado() {
  return (
    <section className="unidos-section unidos-processes [background:linear-gradient(115deg,rgb(45,34,86),rgb(71,50,136))] py-[clamp(75px,9vw,120px)] px-0">
      <div className="unidos-shell unidos-processes__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div className="unidos-reveal is-visible">
          <span className="unidos-eyebrow">Procesos internos</span>
          <h2>
            Solicitudes con un estado <span>claro</span>.
          </h2>
          <p>
            Digitaliza formularios internos para que las personas sepan qué
            solicitar, a quién llega y cómo avanza cada requerimiento.
          </p>
          <a
            className="unidos-text-link items-center gap-[7px]"
            href="#contacto"
          >
            Conversemos sobre tu operación{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
            </svg>
          </a>
        </div>
        <div
          className="unidos-approval unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(43,31,81,0.1)_0px_20px_48px] overflow-hidden p-[22px] [border:1px_solid_var(--unidos-line)]"
          role="img"
          aria-label="Mockup ilustrativo de solicitud interna"
        >
          <header className="text-[#777777] flex justify-between [font:700_0.62rem_Poppins]">
            <span>Solicitud interna</span>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary-soft) rounded-[99px] py-[4px] px-[6px]">
              En revisión
            </b>
          </header>
          <h3 className="text-(--unidos-ink) text-[1rem]">
            Solicitud de vacaciones
          </h3>
          <p>Período solicitado: 12 al 16 de febrero</p>
          <ol className="list-none p-0">
            <li className="items-center flex gap-[12px] my-[14px] mx-0">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d9f1e9] rounded-[50%] text-[#157b59] grid h-[25px] place-items-center w-[25px] [font:700_0.65rem_Poppins]">
                ✓
              </i>
              <span className="grid">
                <b className="text-[0.72rem]">Solicitud enviada</b>
                <small>Por Camila Muñoz</small>
              </span>
            </li>
            <li className="items-center flex gap-[12px] my-[14px] mx-0">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--unidos-primary) rounded-[50%] text-white grid h-[25px] place-items-center w-[25px] [font:700_0.65rem_Poppins]">
                2
              </i>
              <span className="grid">
                <b className="text-[0.72rem]">Revisión de jefatura</b>
                <small>Responsable: Andrea Soto</small>
              </span>
            </li>
            <li className="items-center flex gap-[12px] my-[14px] mx-0">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#efedf3] rounded-[50%] text-[#777777] grid h-[25px] place-items-center w-[25px] [font:700_0.65rem_Poppins]">
                3
              </i>
              <span className="grid">
                <b className="text-[0.72rem]">Notificación de resultado</b>
                <small>Se informará al solicitante</small>
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMSClaridadPara() {
  return (
    <section className="unidos-section unidos-leadership bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe] py-[clamp(72px,9vw,125px)] px-0">
      <div className="unidos-shell m-auto">
        <header
          className="unidos-section__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":5184}}'
          }
        >
          <h2>
            Más claridad para las personas. Más{" "}
            <span>visibilidad para los líderes</span>.
          </h2>
        </header>
        <div className="unidos-leadership__grid grid gap-[20px] m-auto max-w-[900px]">
          <article className="unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[31px] [border:1px_solid_var(--unidos-line)]">
            <span className="uppercase [font:700_0.67rem_Poppins]">
              Para las personas
            </span>
            <h3 className="text-(--unidos-ink) text-[1.2rem]">
              Un lugar para encontrar información.
            </h3>
            <ul className="list-none mt-[22px] mr-0 mb-0 ml-0 p-0">
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Comunicaciones conectadas.
              </li>
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Acceso a documentos internos.
              </li>
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Procesos más claros.
              </li>
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Participación en la organización.
              </li>
            </ul>
          </article>
          <article className="unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[31px] [border:1px_solid_var(--unidos-line)]">
            <span className="uppercase [font:700_0.67rem_Poppins]">
              Para los líderes
            </span>
            <h3 className="text-(--unidos-ink) text-[1.2rem]">
              Una base ordenada para coordinar.
            </h3>
            <ul className="list-none mt-[22px] mr-0 mb-0 ml-0 p-0">
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Comunicación más consistente.
              </li>
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Información organizada por equipos.
              </li>
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Solicitudes centralizadas.
              </li>
              <li className="text-[0.9rem] my-[9px] mx-0 pl-[21px]">
                Procesos que pueden evolucionar.
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaOperaciNInterna() {
  return (
    <section className="unidos-ecosystem [background:radial-gradient(circle_at_80%_30%,rgb(228,222,245),transparent_24%),rgb(255,255,255)] py-[clamp(75px,9vw,120px)] px-0">
      <div className="unidos-shell unidos-ecosystem__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div className="unidos-reveal is-visible">
          <span className="unidos-eyebrow">Ecosistema IMPULSA</span>
          <h2>
            La operación interna conectada con el <span>ciclo del cliente</span>
            .
          </h2>
          <p>
            Unidos puede complementar la gestión comercial y la atención al
            cliente, conectando a los equipos internos con la información y los
            procesos que necesitan.
          </p>
          <div className="unidos-tags flex flex-wrap gap-[9px]">
            <span className="rounded-[99px] py-[6px] px-[9px] [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.67rem_Poppins]">
              Complemento
            </span>
            <span className="rounded-[99px] py-[6px] px-[9px] [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.67rem_Poppins]">
              Integración
            </span>
            <span className="rounded-[99px] py-[6px] px-[9px] [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.67rem_Poppins]">
              Según alcance
            </span>
          </div>
        </div>
        <div
          className="unidos-orbit unidos-reveal is-visible aspect-square rounded-[50%] m-auto relative [border:1px_dashed_var(--unidos-primary-muted)] [@media(max-width:900px)]:max-w-[350px]"
          aria-label="Diagrama ilustrativo del ecosistema IMPULSA"
        >
          <span className="unidos-orbit__center bg-none! [background-position:0%_0%]! [background-size:auto_auto]! [background-repeat:repeat]! [background-origin:padding-box]! [background-clip:border-box]! [background-attachment:scroll]! bg-(--unidos-primary)! rounded-[99px] [box-shadow:rgba(43,31,81,0.08)_0px_8px_18px] left-1/2 absolute text-center top-1/2 [border:1px_solid_var(--unidos-primary-muted)]">
            IMPULSA <b>Unidos</b>
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] [box-shadow:rgba(43,31,81,0.08)_0px_8px_18px] left-[18%] absolute top-[4%] [border:1px_solid_var(--unidos-primary-muted)]">
            CRM
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] [box-shadow:rgba(43,31,81,0.08)_0px_8px_18px] absolute right-[-4%] top-[24%] [border:1px_solid_var(--unidos-primary-muted)]">
            SAC
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] bottom-[10%] [box-shadow:rgba(43,31,81,0.08)_0px_8px_18px] absolute right-[5%] [border:1px_solid_var(--unidos-primary-muted)]">
            Click
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] bottom-[3%] [box-shadow:rgba(43,31,81,0.08)_0px_8px_18px] left-[18%] absolute [border:1px_solid_var(--unidos-primary-muted)]">
            Personas
          </span>
          <span className="item-docs bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[99px] [box-shadow:rgba(43,31,81,0.08)_0px_8px_18px] absolute top-[47%] [border:1px_solid_var(--unidos-primary-muted)]">
            Documentos
          </span>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnidosSeAdaptaA() {
  return (
    <section className="unidos-section unidos-use-cases py-[clamp(72px,9vw,125px)] px-0">
      <div className="unidos-shell m-auto">
        <header
          className="unidos-section__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":6480}}'
          }
        >
          <h2>
            Unidos se adapta a distintos <span>desafíos organizacionales</span>.
          </h2>
        </header>
        <div className="unidos-use-cases__grid grid gap-[17px]">
          <article className="unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <b>01</b>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Comunicación corporativa
            </h3>
            <p>
              Publica noticias, políticas y actualizaciones para toda la
              organización.
            </p>
          </article>
          <article className="unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <b>02</b>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Coordinación de equipos
            </h3>
            <p>Crea espacios de comunicación por área, sede o proyecto.</p>
          </article>
          <article className="unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <b>03</b>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Gestión del conocimiento
            </h3>
            <p>
              Centraliza procedimientos, documentos y respuestas frecuentes.
            </p>
          </article>
          <article className="unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.04)_0px_10px_30px] p-[24px] [border:1px_solid_var(--unidos-line)]">
            <b>04</b>
            <h3 className="text-(--unidos-ink) text-[1rem]">
              Procesos internos
            </h3>
            <p>
              Digitaliza solicitudes para mantener su contexto y trazabilidad.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTeAyudamosAConvertir() {
  return (
    <section className="unidos-service bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe] py-[clamp(75px,9vw,120px)] px-0">
      <div className="unidos-shell unidos-service__grid items-center grid gap-[clamp(45px,7vw,95px)] m-auto relative">
        <div className="unidos-service__steps unidos-reveal is-visible flex [@media(max-width:900px)]:order-2">
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[50%] grid place-items-center [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.77rem_Poppins]">
            01
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[50%] grid place-items-center [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.77rem_Poppins]">
            02
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[50%] grid place-items-center [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.77rem_Poppins]">
            03
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[50%] grid place-items-center [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.77rem_Poppins]">
            04
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[50%] grid place-items-center [border:1px_solid_var(--unidos-primary-muted)] [font:700_0.77rem_Poppins]">
            05
          </span>
        </div>
        <div className="unidos-reveal is-visible">
          <span className="unidos-eyebrow">Acompañamiento</span>
          <h2>
            Te ayudamos a convertir la intranet en parte de la{" "}
            <span>cultura de tu empresa</span>.
          </h2>
          <p>
            Definimos audiencias y canales, configuramos la estructura inicial,
            preparamos el lanzamiento y acompañamos la adopción según el alcance
            del proyecto.
          </p>
          <a
            className="unidos-text-link items-center gap-[7px]"
            href="/metodologia"
          >
            Conoce la Metodología IMPULSA{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
            </svg>
          </a>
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
            <p className="text-[#a8c7c6] leading-[1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex gap-[9px] m-0">
              <img
                className="max-h-[30px] max-w-[52px] object-contain opacity-80"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="pl-[9px] [border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
                Meta
                <br />
                <small className="font-normal">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white tracking-[0px]">Productos</h3>
            <a href="/crm">IMPULSA CRM</a>
            <a href="/sac">IMPULSA SAC</a>
            <a href="/complementos">Complementos</a>
            <a href="/metodologia">Metodología</a>
          </div>
          <div>
            <h3 className="text-white tracking-[0px]">Empresa</h3>
            <a href="/nosotros">Nosotros</a>
            <a
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a href="/trabaja-con-nosotros">Trabaja con nosotros</a>
            <span className="footer-legal-links block text-[0.85rem] my-[9px] mx-0">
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
            <h3 className="text-white tracking-[0px]">Recursos</h3>
            <a
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e3b-1e7b-7dc2-bb31-b8719452838d"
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
        <div className="footer-bottom text-[#97b9b8] text-[0.75rem] gap-[20px] justify-between mt-[45px] pt-[29px] [border-top:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:560px)]:leading-[1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials items-center gap-[12px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex-row! [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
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
