import { useState } from "react";
import { gallery } from "../data/siteData";
import SectionReveal from "./SectionReveal";

export default function Gallery() {
  const [failedImages, setFailedImages] = useState({});
  return (
    <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
      <SectionReveal className="container">
        <header className="gallery-heading"><p className="label">LIFE AT THE BAKERY</p><h2 id="gallery-title">A glimpse behind the counter.</h2></header>
        <div className="gallery-grid">
          {gallery.map((item, index) => <figure className={`gallery-tile gallery-tile--${index + 1}`} key={item.id}>
            {!failedImages[item.id] && <img src={item.src} alt={item.alt} loading="lazy" decoding="async" onError={() => setFailedImages((current) => ({ ...current, [item.id]: true }))} />}
          </figure>)}
        </div>
      </SectionReveal>
    </section>
  );
}
