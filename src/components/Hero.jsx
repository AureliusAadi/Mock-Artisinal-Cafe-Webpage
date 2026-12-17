import { useState } from "react";
import { brand, getWhatsAppUrl, imagePaths } from "../data/siteData";

function taglineLines(tagline) {
  return tagline.split(/\.\s+/).filter(Boolean).map((line) => (line.endsWith(".") ? line : `${line}.`));
}

export default function Hero() {
  const [imageReady, setImageReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [useJpg, setUseJpg] = useState(false);
  const lines = taglineLines(brand.tagline);
  const place = brand.location.toUpperCase().replace(/,\s*/g, " · ");
  const [lead, rest] = brand.name.split("&");
  const titleLead = rest ? `${lead.trim()} &` : brand.name;
  const titleRest = rest?.trim();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className={`hero__media${imageReady ? "" : " is-fallback"}`}>
        {!imageFailed && (
          <img
            src={useJpg ? imagePaths.hero : imagePaths.heroWebp}
            alt="Coffee and pastries in warm morning light"
            width="1600"
            height="1000"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className={imageReady ? "is-ready" : ""}
            onLoad={() => setImageReady(true)}
            onError={() => {
              setImageReady(false);
              if (!useJpg) setUseJpg(true);
              else setImageFailed(true);
            }}
          />
        )}
      </div>
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__content">
        <div className="hero__copy">
          <p className="hero__label">{place}</p>
          <div className="steam" aria-hidden="true">
            <svg className="steam__svg" viewBox="0 0 40 72">
              <g className="steam__wisp steam__wisp--a"><path d="M13 66c1.4-7 7.2-10 4.2-18-2.6-7 4.4-12 1.2-22" /></g>
              <g className="steam__wisp steam__wisp--b"><path d="M25 68c2.4-8-5-12-.6-20 3.6-7-3-13 1.8-24" /></g>
              <g className="steam__wisp steam__wisp--c"><path d="M18.5 58c-2.2-6 5.4-9 2-16" /></g>
            </svg>
          </div>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-line">{titleLead}</span>
            {titleRest && <span className="hero__title-line">{titleRest}</span>}
          </h1>
          <p className="hero__tagline">
            {lines.map((line) => <span className="hero__line" key={line}>{line}</span>)}
          </p>
          <div className="hero__actions">
            <a className="btn" href="#menu">View menu</a>
            <a className="btn btn--quiet" href={getWhatsAppUrl()} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
