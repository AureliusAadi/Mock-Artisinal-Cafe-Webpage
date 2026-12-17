import { useRef, useState } from "react";
import { menu, formatPrice } from "../data/siteData";
import SectionReveal from "./SectionReveal";

export default function MenuSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const selectTab = (index, focus = false) => {
    const next = (index + menu.length) % menu.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const category = menu[active];

  return (
    <section className="menu-section section-pad" id="menu" aria-labelledby="menu-title">
      <SectionReveal className="container">
        <header className="menu-section__heading">
          <p className="label">FROM OUR KITCHEN</p>
          <h2 id="menu-title">Good things, on the menu.</h2>
          <p className="menu-section__intro">Freshly prepared, thoughtfully sourced, and always worth slowing down for.</p>
        </header>
        <div className="menu-tabs" role="tablist" aria-label="Menu categories" onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); selectTab(active + 1, true); }
          if (event.key === "ArrowLeft") { event.preventDefault(); selectTab(active - 1, true); }
          if (event.key === "Home") { event.preventDefault(); selectTab(0, true); }
          if (event.key === "End") { event.preventDefault(); selectTab(menu.length - 1, true); }
        }}>
          {menu.map((item, index) => <button ref={(node) => { tabs.current[index] = node; }} type="button" role="tab" id={`menu-tab-${item.id}`} aria-selected={active === index} aria-controls="menu-panel" tabIndex={active === index ? 0 : -1} className="menu-tabs__tab" key={item.id} onClick={() => selectTab(index)}>{item.name}</button>)}
        </div>
        <div className="menu-panel" role="tabpanel" id="menu-panel" aria-labelledby={`menu-tab-${category.id}`} key={category.id}>
          <ul className="menu-list">
            {category.items.map((item) => <li className="menu-row" key={item.id}>
              <div className="menu-row__details"><span className="menu-row__name">{item.name}</span>
                {item.tags?.length > 0 && <span className="menu-row__tags">{item.tags.map((tag) => <span className={`diet-tag diet-tag--${tag.toLowerCase().replace(/\s+/g, "-")}`} key={tag}>{tag}</span>)}</span>}
              </div><span className="menu-row__price">{formatPrice(item.price)}</span>
            </li>)}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
