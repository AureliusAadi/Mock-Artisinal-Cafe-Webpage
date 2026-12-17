import { useState } from "react";
import { signature, formatPrice } from "../data/siteData";
import SectionReveal from "./SectionReveal";

export default function Signature() {
  return (
    <section className="signature section-pad" aria-labelledby="signature-title">
      <SectionReveal className="container">
        <div className="section-heading">
          <p className="label">MADE WITH LOVE, SERVED FRESH</p>
          <h2 id="signature-title">Our little favourites</h2>
        </div>
        <div className="signature__grid">
          {signature.map((item) => <SignatureCard item={item} key={item.id} />)}
        </div>
      </SectionReveal>
    </section>
  );
}

function SignatureCard({ item }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="signature-card">
      <div className="signature-card__image">
        {!failed && <img src={item.image} alt={item.name} loading="lazy" onError={() => setFailed(true)} />}
      </div>
      <div className="signature-card__meta">
        <h3>{item.name}</h3><span>{formatPrice(item.price)}</span>
      </div>
      <p className="signature-card__description">{item.description}</p>
    </article>
  );
}
