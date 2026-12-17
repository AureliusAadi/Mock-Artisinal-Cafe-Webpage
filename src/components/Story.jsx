import { useState } from "react";
import { story } from "../data/siteData";
import SectionReveal from "./SectionReveal";

export default function Story() {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <section className="story-section section-pad" id="story" aria-labelledby="story-title">
      <SectionReveal className="container story-layout">
        <div className="story-photo">
          {!imageFailed && <img src={story.image} alt="Hands kneading dough on a flour-dusted wooden counter" loading="lazy" decoding="async" onError={() => setImageFailed(true)} />}
        </div>
        <div className="story-copy">
          <p className="label">A LITTLE ABOUT US</p>
          <h2 id="story-title">{story.heading}</h2>
          <div className="story-copy__lines">{story.lines.map((line) => <p key={line}>{line}</p>)}</div>
          <svg className="story-divider" viewBox="0 0 150 18" aria-hidden="true"><path d="M2 10c23-9 41 5 66-1 24-6 43-3 80 0" /></svg>
          <p className="story-annotation">{story.annotation}</p>
        </div>
      </SectionReveal>
    </section>
  );
}
