import { Link } from '../router';
import { ArrowRight } from '../components/Icons';

export function NotFoundPage() {
  return (
    <section className="container not-found-page">
      <p className="mono eyebrow-label">404 · NOT FOUND</p>
      <h1 className="section-h2-lg">This page does not exist in Vishn’s public site.</h1>
      <p className="prose-body max-prose">Vishn’s site is intentionally focused on product, research, company information and contact. There is no news or press archive here.</p>
      <div className="btn-row-left">
        <Link to="/" className="btn btn-primary">Return home</Link>
        <Link to="/research" className="btn btn-outline">Explore research <ArrowRight size={14} /></Link>
      </div>
    </section>
  );
}
