import { reviews } from "../data/siteData";
import SectionReveal from "./SectionReveal";
export default function Reviews() {
 return <section className="reviews-section section-pad" aria-labelledby="reviews-title"><SectionReveal className="container">
  <header className="reviews-heading"><p className="label">SAMPLE REVIEWS · DEMO</p><h2 id="reviews-title">Kind words from our table.</h2></header>
  <div className="reviews-grid">{reviews.map((review)=><article className="review-card" key={review.id}><span className="review-card__mark" aria-hidden="true">“</span><blockquote>{review.quote}</blockquote><p className="review-card__author">{review.author}</p></article>)}</div>
 </SectionReveal></section>
}
