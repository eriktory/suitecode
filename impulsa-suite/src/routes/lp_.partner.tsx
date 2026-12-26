import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/lp.partner.css?raw";

export const Route = createFileRoute("/lp_/partner")({
  head: () => ({
    meta: [
      { title: "Programa de Partners | IMPULSA Suite" },
      { name: "description", content: "Programa de Partners | IMPULSA Suite" },
      { property: "og:title", content: "Programa de Partners | IMPULSA Suite" },
      {
        property: "og:description",
        content: "Programa de Partners | IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-partners" },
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
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <header
        className="partners-nav"
        id="suiteNav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":648},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="partners-nav__inner">
          <a
            className="partners-brand"
            aria-label="IMPULSA Suite, inicio"
            href="/"
          >
            <img
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA Suite"
              width="200"
              height="51"
            />
          </a>
          <nav
            className="partners-nav__links"
            aria-label="Navegación de partners"
          >
            <a href="#modelos">Modelos</a>
            <a href="#portafolio">Portafolio</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#preguntas">Preguntas frecuentes</a>
          </nav>
          <a
            className="button button--small partners-nav__cta"
            href="/contacto?tags=Partner"
          >
            Quiero ser partner
          </a>
        </div>
      </header>
      <main>
        <ImportedSectionConstruyamosNuevasOportunidadesJunto />
        <ImportedSectionMSCapacidadesPara />
        <ImportedSectionUnEcosistemaQueAmpl />
        <ImportedSectionEligeElNivelDe />
        <ImportedSectionPrimeroEntendemosTuNegocio />
        <ImportedSectionSolucionesParaVenderAtender />
        <ImportedSectionTeEntregamosContextoPara />
        <ImportedSectionExperienciaColaborandoConOrganizaciones />
        <ImportedSectionBuscamosPartnersQueConozcan />
        <ImportedSectionPreguntasFrecuentes />
        <section className="partners-cta overflow-hidden">
          <div className="suite-container partners-cta__inner flex gap-[35px] justify-between m-auto max-w-[1180px] relative z-1 [@media(max-width:620px)]:flex-col">
            <div>
              <h2 className="text-white tracking-[-0.045em] mb-[12px] max-w-[650px]">
                Conversemos sobre una alianza entre tu empresa e IMPULSA.
              </h2>
              <p className="text-[#d9f1f1] leading-[1.65] max-w-[650px]">
                Cuéntanos qué servicios entregas, a qué tipo de clientes
                atiendes y cómo imaginas incorporar IMPULSA a tu propuesta.
              </p>
            </div>
            <div className="partners-actions flex flex-wrap gap-[14px] mt-[30px]">
              <a className="button flex-none" href="/contacto?tags=Partner">
                Quiero ser partner
              </a>
              <a
                className="partners-link items-center inline-flex py-[13px] px-[6px] [font:600_0.9rem_Poppins]"
                href="/lp/referidos"
              >
                Conocer referidos
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="partners-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#062e32] text-[#bdd4d4] py-[34px] px-0">
        <div className="suite-container partners-footer__inner flex gap-[22px] justify-between m-auto max-w-[1180px] [@media(max-width:620px)]:flex-col">
          <img
            className="h-auto w-[145px]"
            src="/site-assets/3539f094e72972d4.png"
            alt="IMPULSA Suite"
            width="166"
            height="42"
          />
          <div className="partners-footer__links flex flex-wrap">
            <a className="text-[0.76rem]" href="/contacto">
              Contacto
            </a>
            <a className="text-[0.76rem]" href="/tos">
              Términos de servicio
            </a>
            <a className="text-[0.76rem]" href="/privacidad">
              Privacidad
            </a>
            <a
              className="text-[0.76rem]"
              href="https://www.linkedin.com/company/impulsasuite"
              rel="noopener"
              target="_blank"
            >
              LinkedIn
            </a>
          </div>
          <span className="text-[0.76rem]">© 2026 IMPULSA Suite</span>
        </div>
      </footer>
      <div
        className="[width:0px] [height:0px] hidden invisible"
        id="batBeacon135858392997"
      >
        <img
          className="[width:0px] [height:0px] hidden invisible"
          id="batBeacon868810878171"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionConstruyamosNuevasOportunidadesJunto() {
  return (
    <section className="partners-hero overflow-hidden">
      <div className="suite-container partners-hero__grid items-center grid m-auto max-w-[1180px] relative">
        <div>
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Programa de partners
          </span>
          <h1 className="text-(--partner-deep) tracking-[-0.065em] leading-[1.04] mb-[20px] max-w-[640px]">
            Construyamos nuevas oportunidades junto a IMPULSA Suite.
          </h1>
          <p className="partners-hero__copy text-[#34575a] leading-[1.65] mb-[12px] max-w-[600px]">
            Integra CRM, WhatsApp multiagente, inteligencia artificial,
            complementos e integraciones a los servicios que entregas a tus
            clientes.
          </p>
          <p className="partners-hero__copy partners-hero__copy--secondary text-(--partner-muted) leading-[1.65] mb-[12px] max-w-[600px]">
            Diseñamos alianzas comerciales y tecnológicas según el mercado, las
            capacidades y el nivel de participación de cada partner.
          </p>
          <div className="partners-actions flex flex-wrap gap-[14px] mt-[30px]">
            <a className="button" href="/contacto?tags=Partner">
              Quiero ser partner
            </a>
            <a
              className="partners-link items-center inline-flex py-[13px] px-[6px] [font:600_0.9rem_Poppins]"
              href="#modelos"
            >
              Ver modelos de alianza
            </a>
          </div>
          <ul className="partners-proof flex flex-wrap gap-[9px] list-none mt-[32px] mr-0 mb-0 ml-0 p-0">
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffa6] rounded-[7px] text-[0.75rem] py-[8px] px-[10px] [border:1px_solid_var(--partner-line)]">
              Tecnología propia
            </li>
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffa6] rounded-[7px] text-[0.75rem] py-[8px] px-[10px] [border:1px_solid_var(--partner-line)]">
              Plataforma para empresas en Latinoamérica
            </li>
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffa6] rounded-[7px] text-[0.75rem] py-[8px] px-[10px] [border:1px_solid_var(--partner-line)]">
              Apoyo comercial y técnico
            </li>
            <li className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffa6] rounded-[7px] text-[0.75rem] py-[8px] px-[10px] [border:1px_solid_var(--partner-line)]">
              Modelo definido según cada alianza
            </li>
          </ul>
        </div>
        <div
          className="partners-hero__visual relative [@media(max-width:900px)]:m-auto [@media(max-width:900px)]:max-w-[520px] [@media(max-width:900px)]:w-full"
          aria-label="Esquema de colaboración entre las capacidades del partner y las soluciones IMPULSA"
        >
          <div className="alliance-map grid top-[20px] right-0 bottom-0 left-0 place-items-center">
            <div className="alliance-card alliance-card--partner bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] [box-shadow:rgba(10,73,75,0.1)_0px_14px_35px] absolute top-[16px] z-1 [border:1px_solid_var(--partner-line)]">
              <span className="text-(--partner-teal) block tracking-[0.08em] mb-[5px] [font:700_0.62rem_Poppins]">
                CAPACIDADES DEL PARTNER
              </span>
              <b className="text-[#31575a] leading-[1.45]">
                Consultoría · ERP
                <br />
                Tecnología · Servicios
              </b>
            </div>
            <div className="alliance-core [background:linear-gradient(145deg,rgb(10,86,90),rgb(7,141,140))] [box-shadow:rgba(5,139,138,0.27)_0px_15px_32px] text-white grid place-items-center relative text-center z-2">
              <small className="tracking-[0.12em] [font:600_0.63rem_Poppins]">
                ALIANZA
              </small>
              <strong className="block mt-[6px]">IMPULSA</strong>
            </div>
            <div className="alliance-card alliance-card--suite bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] bottom-[35px] [box-shadow:rgba(10,73,75,0.1)_0px_14px_35px] absolute z-1 [border:1px_solid_var(--partner-line)]">
              <span className="text-(--partner-teal) block tracking-[0.08em] mb-[5px] [font:700_0.62rem_Poppins]">
                IMPULSA SUITE
              </span>
              <b className="text-[#31575a] leading-[1.45]">
                CRM · SAC
                <br />
                Complementos · Integraciones
              </b>
            </div>
            <div className="alliance-value bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#3977bb] rounded-[8px] bottom-0 text-white left-1/2 p-[11px] absolute text-center [transform:translateX(-50%)] w-[220px] z-1">
              Valor compartido para el cliente
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMSCapacidadesPara() {
  return (
    <section className="partners-section">
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Una alianza para crecer
          </span>
          <h2 className="tracking-[-0.045em]">
            Más capacidades para tus clientes, sin tener que desarrollar todo
            desde cero.
          </h2>
        </header>
        <div className="benefit-grid grid gap-[18px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[27px] [border:1px_solid_var(--partner-line)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[11px] text-(--partner-teal) grid h-[42px] mb-[18px] place-items-center w-[42px] [font:700_1rem_Poppins]">
              01
            </span>
            <h3 className="text-[1.12rem] tracking-[-0.04em] leading-tight mb-[9px]">
              Amplía tu propuesta
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Incorpora soluciones de ventas, atención, automatización e
              integración a los servicios que ya entregas.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[27px] [border:1px_solid_var(--partner-line)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[11px] text-(--partner-teal) grid h-[42px] mb-[18px] place-items-center w-[42px] [font:700_1rem_Poppins]">
              02
            </span>
            <h3 className="text-[1.12rem] tracking-[-0.04em] leading-tight mb-[9px]">
              Fortalece la relación con tus clientes
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Acompaña necesidades de digitalización que pueden complementar tus
              proyectos actuales.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[27px] [border:1px_solid_var(--partner-line)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[11px] text-(--partner-teal) grid h-[42px] mb-[18px] place-items-center w-[42px] [font:700_1rem_Poppins]">
              03
            </span>
            <h3 className="text-[1.12rem] tracking-[-0.04em] leading-tight mb-[9px]">
              Desarrolla nuevas oportunidades
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Participa en proyectos comerciales y tecnológicos bajo condiciones
              definidas para cada alianza.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnEcosistemaQueAmpl() {
  return (
    <section className="partners-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--partner-bg)">
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Partners destacados
          </span>
          <h2 className="tracking-[-0.045em]">
            Un ecosistema que amplía las posibilidades para cada cliente.
          </h2>
          <p className="max-w-[620px]">
            Colaboramos con organizaciones que aportan tecnología, servicios y
            capacidades complementarias.
          </p>
        </header>
        <div
          className="featured-partners grid gap-[15px]"
          aria-label="Partners destacados de IMPULSA"
        >
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={960}
              height={575}
              src="/site-assets/148cd9114d4741fb.png"
              alt="AWS"
            />
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={960}
              height={235}
              src="/site-assets/037cbfe805f5d244.webp"
              alt="Entel"
            />
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={300}
              height={48}
              src="/site-assets/df41f4076684256c-ba9e2d9959248d95c1c6e142607fd510.png"
              alt="Laudus"
            />
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={1400}
              height={700}
              src="/site-assets/0bf548784336db2c.png"
              alt="ProChile"
            />
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={2573}
              height={554}
              src="/site-assets/50491e5987bb9a17.jpg"
              alt="ProPyme"
            />
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
          </div>
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid p-[22px] place-items-center [border:1px_solid_var(--partner-line)]">
            <img
              className="max-h-[48px] max-w-[145px] object-contain"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEligeElNivelDe() {
  return (
    <section
      className="partners-section partners-models bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--partner-bg)"
      id="modelos"
    >
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Modelos de alianza
          </span>
          <h2 className="tracking-[-0.045em]">
            Elige el nivel de participación que mejor se adapta a tu empresa.
          </h2>
        </header>
        <div className="models-grid grid gap-[17px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(9,68,70,0.04)_0px_8px_25px] flex flex-col p-[29px] relative [border:1px_solid_var(--partner-line)] [border-top:4px_solid_var(--partner-teal)]!">
            <span className="text-(--partner-teal) tracking-widest mb-[12px] [font:700_0.7rem_Poppins]">
              ALIANZA COMERCIAL
            </span>
            <h3 className="text-[1.35rem] tracking-[-0.04em] leading-tight mb-[11px]">
              Partner comercial / reseller
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Integra IMPULSA a tu oferta y desarrolla oportunidades con tus
              propios clientes.
            </p>
            <ul className="model-list list-none my-[23px] mx-0 p-0">
              <li className="text-[0.83rem] leading-[1.42] pl-[16px]">
                Ideal para consultoras, agencias, empresas tecnológicas y
                proveedores B2B.
              </li>
              <li className="text-[0.83rem] leading-[1.42] pl-[16px]">
                Detecta oportunidades, presenta la solución y participa en el
                proceso comercial.
              </li>
              <li className="text-[0.83rem] leading-[1.42] pl-[16px]">
                Mantiene la relación con sus clientes y coordina con IMPULSA la
                implementación.
              </li>
            </ul>
            <div className="text-[#466466] text-[0.79rem] leading-[1.55] mt-auto pt-[17px] [border-top:1px_solid_rgb(227,238,238)]">
              <b className="text-(--partner-ink) block mb-[3px]">
                IMPULSA aporta
              </b>
              Plataforma, apoyo técnico y participación comercial o de
              implementación según el acuerdo.
            </div>
            <a
              className="model-cta items-center inline-flex gap-[6px] mt-[20px]"
              href="/contacto?tags=Partner"
            >
              Evaluar alianza comercial
            </a>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(9,68,70,0.04)_0px_8px_25px] flex flex-col p-[29px] relative [border:1px_solid_var(--partner-line)] [border-top:4px_solid_var(--partner-blue)]!">
            <span className="text-(--partner-blue) tracking-widest mb-[12px] [font:700_0.7rem_Poppins]">
              ALIANZA TECNOLÓGICA
            </span>
            <h3 className="text-[1.35rem] tracking-[-0.04em] leading-tight mb-[11px]">
              Partner tecnológico
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Conecta plataformas, datos y procesos con IMPULSA Suite.
            </p>
            <ul className="model-list list-none my-[23px] mx-0 p-0">
              <li className="text-[0.83rem] leading-[1.42] pl-[16px]">
                Ideal para software, integradores, ERP, consultoras TI y
                automatizadores.
              </li>
              <li className="text-[0.83rem] leading-[1.42] pl-[16px]">
                Explora integraciones con ERP, e-commerce, telefonía, Make,
                WhatsApp API y desarrollos verticales.
              </li>
              <li className="text-[0.83rem] leading-[1.42] pl-[16px]">
                Evalúa requerimientos con los equipos técnicos involucrados.
              </li>
            </ul>
            <div className="text-[#466466] text-[0.79rem] leading-[1.55] mt-auto pt-[17px] [border-top:1px_solid_rgb(227,238,238)]">
              <b className="text-(--partner-ink) block mb-[3px]">
                IMPULSA aporta
              </b>
              Contexto de producto y evaluación técnica para los casos de uso
              que se acuerden.
            </div>
            <a
              className="model-cta items-center inline-flex gap-[6px] mt-[20px]"
              href="/contacto?tags=Partner"
            >
              Evaluar alianza tecnológica
            </a>
          </article>
          <article className="partner-model-card--referral bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fbfcfc] rounded-[16px] [box-shadow:rgba(9,68,70,0.04)_0px_8px_25px] flex flex-col p-[29px] relative [border:1px_solid_var(--partner-line)]">
            <span className="text-(--partner-teal) tracking-widest mb-[12px] [font:700_0.7rem_Poppins]">
              ALTERNATIVA SIMPLE
            </span>
            <h3 className="text-[1.35rem] tracking-[-0.04em] leading-tight mb-[11px]">
              Programa de referidos
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Presenta una oportunidad y deja que IMPULSA gestione el proceso
              comercial.
            </p>
            <div className="text-[#466466] text-[0.79rem] leading-[1.55] mt-auto pt-[17px] [border-top:1px_solid_rgb(227,238,238)]">
              <b className="text-(--partner-ink) block mb-[3px]">
                ¿No operarás como reseller o integrador?
              </b>
              El programa de referidos es una alternativa para recomendar
              IMPULSA sin asumir una relación comercial o tecnológica más
              profunda.
            </div>
            <a
              className="model-cta items-center inline-flex gap-[6px] mt-[20px]"
              href="/lp/referidos"
            >
              Conocer programa de referidos
            </a>
          </article>
        </div>
        <p className="enablement-note bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#eaf7f5] rounded-tl-none rounded-tr-[9px] rounded-br-[9px] rounded-bl-none text-[#436467] text-[0.86rem] py-[14px] px-[17px] [border-left:3px_solid_var(--partner-teal)]">
          Las condiciones comerciales, márgenes y responsabilidades se definen
          según el modelo de alianza y el acuerdo correspondiente.
        </p>
      </div>
    </section>
  );
}

function ImportedSectionPrimeroEntendemosTuNegocio() {
  return (
    <section className="partners-section partners-process" id="como-funciona">
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Cómo comenzamos
          </span>
          <h2 className="tracking-[-0.045em]">
            Primero entendemos tu negocio y luego definimos el modelo.
          </h2>
        </header>
        <div className="process-line grid gap-[18px] [counter-reset:stage_0]">
          <article className="process-stage [counter-increment:stage_1]">
            <h3 className="text-[0.98rem] tracking-[-0.04em] leading-tight mb-[7px]">
              Conocemos tu empresa
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.55]">
              Revisamos tus servicios, clientes, mercado y capacidades.
            </p>
          </article>
          <article className="process-stage [counter-increment:stage_1]">
            <h3 className="text-[0.98rem] tracking-[-0.04em] leading-tight mb-[7px]">
              Identificamos la oportunidad
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.55]">
              Definimos qué soluciones y casos de uso pueden complementar tu
              oferta.
            </p>
          </article>
          <article className="process-stage [counter-increment:stage_1]">
            <h3 className="text-[0.98rem] tracking-[-0.04em] leading-tight mb-[7px]">
              Acordamos el modelo
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.55]">
              Establecemos responsabilidades, condiciones comerciales, soporte y
              forma de trabajo.
            </p>
          </article>
          <article className="process-stage [counter-increment:stage_1]">
            <h3 className="text-[0.98rem] tracking-[-0.04em] leading-tight mb-[7px]">
              Preparamos la habilitación
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.55]">
              Entregamos contexto de producto, materiales y coordinación según
              el acuerdo.
            </p>
          </article>
          <article className="process-stage [counter-increment:stage_1]">
            <h3 className="text-[0.98rem] tracking-[-0.04em] leading-tight mb-[7px]">
              Desarrollamos oportunidades
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.55]">
              Trabajamos sobre proyectos concretos y revisamos la evolución de
              la alianza.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSolucionesParaVenderAtender() {
  return (
    <section
      className="partners-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--partner-bg)"
      id="portafolio"
    >
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Portafolio IMPULSA
          </span>
          <h2 className="tracking-[-0.045em]">
            Soluciones para vender, atender e integrar la operación de tus
            clientes.
          </h2>
        </header>
        <div className="portfolio-grid grid gap-[17px]">
          <article className="portfolio-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[27px] [border:1px_solid_var(--partner-line)] [border-top:4px_solid_var(--partner-teal)]!">
            <span className="text-(--partner-teal) block tracking-widest mb-[12px] [font:700_0.71rem_Poppins]">
              FUERZA DE VENTAS
            </span>
            <h3 className="text-[1.24rem] tracking-[-0.04em] leading-tight mb-[9px]">
              IMPULSA CRM
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Clientes, oportunidades, cotizaciones, actividades y gestión
              comercial.
            </p>
            <a
              className="inline-flex mt-[20px] [font:600_0.84rem_Poppins]"
              href="/crm"
            >
              Conocer IMPULSA CRM →
            </a>
          </article>
          <article className="portfolio-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[27px] [border:1px_solid_var(--partner-line)] [border-top:4px_solid_var(--partner-blue)]!">
            <span className="text-(--partner-blue) block tracking-widest mb-[12px] [font:700_0.71rem_Poppins]">
              CONVERSACIONES POR WHATSAPP
            </span>
            <h3 className="text-[1.24rem] tracking-[-0.04em] leading-tight mb-[9px]">
              IMPULSA SAC
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              WhatsApp multiagente, atención, inteligencia artificial, canales y
              seguimiento.
            </p>
            <a
              className="inline-flex mt-[20px] [font:600_0.84rem_Poppins]"
              href="/sac"
            >
              Conocer IMPULSA SAC →
            </a>
          </article>
          <article className="portfolio-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[27px] [border:1px_solid_var(--partner-line)]">
            <span className="text-(--partner-teal) block tracking-widest mb-[12px] [font:700_0.71rem_Poppins]">
              CAPACIDADES ADICIONALES
            </span>
            <h3 className="text-[1.24rem] tracking-[-0.04em] leading-tight mb-[9px]">
              Complementos
            </h3>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] mb-0">
              Agendamiento, e-commerce CRM, email marketing, telefonía, IA e
              integraciones.
            </p>
            <a
              className="inline-flex mt-[20px] [font:600_0.84rem_Poppins]"
              href="/complementos"
            >
              Ver complementos →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTeEntregamosContextoPara() {
  return (
    <section className="partners-section">
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Habilitación del partner
          </span>
          <h2 className="tracking-[-0.045em]">
            Te entregamos contexto para presentar y conectar las soluciones
            correctamente.
          </h2>
        </header>
        <div className="partners-enablement__grid grid gap-[15px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[23px] [border:1px_solid_var(--partner-line)]">
            <h3 className="text-[1rem] tracking-[-0.04em] leading-tight mb-[8px]">
              Capacitación de producto
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.65] mb-0">
              Contexto de CRM, SAC, complementos y casos de uso relevantes.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[23px] [border:1px_solid_var(--partner-line)]">
            <h3 className="text-[1rem] tracking-[-0.04em] leading-tight mb-[8px]">
              Apoyo comercial
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.65] mb-0">
              Materiales y acompañamiento en oportunidades cuando el modelo lo
              contempla.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[23px] [border:1px_solid_var(--partner-line)]">
            <h3 className="text-[1rem] tracking-[-0.04em] leading-tight mb-[8px]">
              Coordinación técnica
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.65] mb-0">
              Evaluación de datos, integraciones y requerimientos con los
              equipos involucrados.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] p-[23px] [border:1px_solid_var(--partner-line)]">
            <h3 className="text-[1rem] tracking-[-0.04em] leading-tight mb-[8px]">
              Implementación y soporte
            </h3>
            <p className="text-(--partner-muted) text-[0.82rem] leading-[1.65] mb-0">
              Responsabilidades claras de IMPULSA y del partner en cada
              proyecto.
            </p>
          </article>
        </div>
        <p className="enablement-note bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#eaf7f5] rounded-tl-none rounded-tr-[9px] rounded-br-[9px] rounded-bl-none text-[#436467] text-[0.86rem] py-[14px] px-[17px] [border-left:3px_solid_var(--partner-teal)]">
          La habilitación, el soporte y la participación de IMPULSA dependen del
          modelo y acuerdo de partnership.
        </p>
      </div>
    </section>
  );
}

function ImportedSectionExperienciaColaborandoConOrganizaciones() {
  return (
    <section className="partners-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--partner-bg)">
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Alianzas y ecosistema
          </span>
          <h2 className="tracking-[-0.045em]">
            Experiencia colaborando con organizaciones de distintos sectores.
          </h2>
        </header>
        <div className="ecosystem-box bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[18px] grid gap-[34px] [border:1px_solid_var(--partner-line)]">
          <div>
            <h3 className="text-[1.17rem] tracking-[-0.04em] leading-tight mb-[10px]">
              Una relación construida para cada contexto.
            </h3>
            <p className="text-(--partner-muted) text-[0.88rem] leading-[1.6]">
              Las alianzas se evalúan según su alcance comercial, de servicio o
              tecnológico. Por eso los programas, reconocimientos e
              integraciones no se presentan como un único modelo de partnership.
            </p>
          </div>
          <div>
            <div className="items-center flex gap-[15px] p-[16px] [border-bottom:1px_solid_rgb(225,236,235)]">
              <i className="status-dot" />
              <div>
                <b className="block [font:700_0.78rem_Poppins]">
                  Alianzas comerciales
                </b>
                <span className="text-(--partner-muted) text-[0.78rem]">
                  Se comunican según el alcance y aprobación de cada
                  organización.
                </span>
              </div>
            </div>
            <div className="items-center flex gap-[15px] p-[16px] [border-bottom:1px_solid_rgb(225,236,235)]">
              <i className="status-dot status-dot--blue" />
              <div>
                <b className="block [font:700_0.78rem_Poppins]">
                  Ecosistema tecnológico
                </b>
                <span className="text-(--partner-muted) text-[0.78rem]">
                  Integraciones y capacidades evaluadas caso a caso.
                </span>
              </div>
            </div>
            <div className="items-center flex gap-[15px] p-[16px] [border-bottom:0px]">
              <i className="status-dot" />
              <div>
                <b className="block [font:700_0.78rem_Poppins]">
                  Reconocimientos de plataforma
                </b>
                <span className="text-(--partner-muted) text-[0.78rem]">
                  Se distinguen de las alianzas comerciales y de distribución.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionBuscamosPartnersQueConozcan() {
  return (
    <section className="partners-section">
      <div className="suite-container m-auto max-w-[1180px]">
        <div className="profile-layout items-start grid gap-[38px]">
          <header className="section-heading max-w-[710px]">
            <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
              ¿Hacemos sentido juntos?
            </span>
            <h2 className="tracking-[-0.045em]">
              Buscamos partners que conozcan a sus clientes y quieran construir
              una relación de largo plazo.
            </h2>
            <p className="profile-note max-w-[620px]">
              No todas las alianzas requieren el mismo nivel técnico o
              comercial. Evaluamos el modelo adecuado en la primera
              conversación.
            </p>
          </header>
          <div className="profile-grid grid gap-[12px]">
            <div className="profile-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] text-[0.84rem] leading-[1.42] p-[17px] [border:1px_solid_var(--partner-line)]">
              Atiende empresas B2B.
            </div>
            <div className="profile-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] text-[0.84rem] leading-[1.42] p-[17px] [border:1px_solid_var(--partner-line)]">
              Conoce procesos comerciales, operativos o tecnológicos.
            </div>
            <div className="profile-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] text-[0.84rem] leading-[1.42] p-[17px] [border:1px_solid_var(--partner-line)]">
              Mantiene relaciones activas con sus clientes.
            </div>
            <div className="profile-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] text-[0.84rem] leading-[1.42] p-[17px] [border:1px_solid_var(--partner-line)]">
              Puede identificar oportunidades reales.
            </div>
            <div className="profile-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] text-[0.84rem] leading-[1.42] p-[17px] [border:1px_solid_var(--partner-line)]">
              Busca construir una oferta complementaria.
            </div>
            <div className="profile-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] text-[0.84rem] leading-[1.42] p-[17px] [border:1px_solid_var(--partner-line)]">
              Trabaja con criterios profesionales y éticos.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPreguntasFrecuentes() {
  return (
    <section
      className="partners-section partners-faq bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--partner-bg)"
      id="preguntas"
    >
      <div className="suite-container m-auto max-w-[1180px]">
        <header className="section-heading max-w-[710px]">
          <span className="eyebrow items-center text-(--partner-teal) inline-flex gap-[9px] tracking-[0.13em] mb-[17px] uppercase [font:700_0.72rem_Poppins]">
            Condiciones del programa
          </span>
          <h2 className="tracking-[-0.045em]">Preguntas frecuentes</h2>
        </header>
        <div className="faq-list max-w-[850px]">
          <details className="[border-bottom:1px_solid_var(--partner-line)]">
            <summary className="cursor-pointer list-none pt-[19px] pr-[32px] pb-[19px] pl-0">
              ¿Quién puede convertirse en partner?
            </summary>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] max-w-[770px] pt-0 pr-0 pb-[19px] pl-0">
              Empresas que ven una oportunidad de complementar su oferta con
              IMPULSA. En la primera conversación revisamos el modelo que hace
              sentido para sus capacidades y clientes.
            </p>
          </details>
          <details className="[border-bottom:1px_solid_var(--partner-line)]">
            <summary className="cursor-pointer list-none pt-[19px] pr-[32px] pb-[19px] pl-0">
              ¿Cuál es la diferencia entre reseller, partner tecnológico y
              referido?
            </summary>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] max-w-[770px] pt-0 pr-0 pb-[19px] pl-0">
              Un reseller participa en una relación comercial más profunda; un
              partner tecnológico explora conexiones entre plataformas, datos o
              procesos; y un referido presenta una oportunidad para que IMPULSA
              gestione el proceso comercial.
            </p>
          </details>
          <details className="[border-bottom:1px_solid_var(--partner-line)]">
            <summary className="cursor-pointer list-none pt-[19px] pr-[32px] pb-[19px] pl-0">
              ¿El partner debe vender directamente o facturar al cliente?
            </summary>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] max-w-[770px] pt-0 pr-0 pb-[19px] pl-0">
              No necesariamente. La estructura comercial, la facturación y la
              participación de cada parte se definen en el acuerdo de
              partnership correspondiente.
            </p>
          </details>
          <details className="[border-bottom:1px_solid_var(--partner-line)]">
            <summary className="cursor-pointer list-none pt-[19px] pr-[32px] pb-[19px] pl-0">
              ¿Quién realiza la implementación y el soporte?
            </summary>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] max-w-[770px] pt-0 pr-0 pb-[19px] pl-0">
              Depende del modelo de alianza, las capacidades del partner y el
              alcance de cada proyecto. Las responsabilidades se definen antes
              de comenzar.
            </p>
          </details>
          <details className="[border-bottom:1px_solid_var(--partner-line)]">
            <summary className="cursor-pointer list-none pt-[19px] pr-[32px] pb-[19px] pl-0">
              ¿Cómo se define la comisión o margen?
            </summary>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] max-w-[770px] pt-0 pr-0 pb-[19px] pl-0">
              Las condiciones comerciales, márgenes y responsabilidades se
              definen según el modelo de alianza y el acuerdo correspondiente.
            </p>
          </details>
          <details className="[border-bottom:1px_solid_var(--partner-line)]">
            <summary className="cursor-pointer list-none pt-[19px] pr-[32px] pb-[19px] pl-0">
              ¿Qué ocurre si el cliente ya estaba en contacto con IMPULSA?
            </summary>
            <p className="text-(--partner-muted) text-[0.9rem] leading-[1.65] max-w-[770px] pt-0 pr-0 pb-[19px] pl-0">
              La oportunidad se revisa en conjunto para definir la forma de
              trabajo adecuada, considerando el contexto comercial y el acuerdo
              aplicable.
            </p>
          </details>
        </div>
      </div>
    </section>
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
