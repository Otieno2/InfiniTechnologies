import { PLACE, RESPONSE_WINDOW } from '../config';
import markLight from '../assets/infinitechnologies-mark-light.svg';

const gridBackground = {
  backgroundImage:
    'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)',
  backgroundSize: '56px 56px',
};

export default function Hero() {
  return (
    <header id="top" className="hero relative overflow-hidden bg-brand-navy text-white" style={gridBackground}>
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-20 md:py-28">
        <img
          src={markLight}
          alt=""
          aria-hidden="true"
          className="hero__mark pointer-events-none absolute -right-12 top-10 w-[220px] opacity-20 sm:right-8 sm:top-1/2 sm:w-[300px] sm:-translate-y-1/2 lg:block xl:w-[340px] xl:opacity-90"
        />
        <div className="relative max-w-3xl">
          <p className="hero__kicker mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-cyanLight">Digital systems, made practical</p>
          <h1 className="mb-5 max-w-[18ch] text-[clamp(2.35rem,11vw,3rem)] sm:mb-6 sm:text-5xl lg:text-[56px] leading-[1.04] font-bold">
            Websites, software and automation built around how your business works.
          </h1>
          <p className="lead-dark text-[19px] max-w-[580px]">
            InfiniTechnologies helps small businesses work smarter through professional websites, practical business software and customer-service automation.
          </p>
          <div className="mt-8 grid gap-3 sm:mt-9 sm:flex sm:flex-wrap sm:gap-3.5">
            <a href="#quote" className="btn-primary w-full sm:w-auto">
              Get a quote
            </a>
            <a href="#services" className="btn-ghost w-full sm:w-auto">
              View solutions
            </a>
          </div>
          <div className="hero__status mt-7 flex max-w-[520px] flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-brand-mist sm:text-sm">
            <span>Built for small teams</span>
            <span>Written quotes</span>
            <span>Human support</span>
          </div>
          <p className="mt-5 max-w-[520px] text-sm leading-relaxed text-brand-mist sm:mt-7">
            Based in {PLACE}. Every project is scoped and quoted in writing before work starts, and we reply {RESPONSE_WINDOW}.
          </p>
        </div>
      </div>
    </header>
  );
}
