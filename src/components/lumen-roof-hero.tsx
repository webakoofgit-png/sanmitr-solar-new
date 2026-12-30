import { useState } from "react";
import { Link } from "react-router";
import { ArrowDownRight } from "lucide-react";

export function LumenRoofHero() {
  const [withSolar, setWithSolar] = useState(false);
  const [loadAfter, setLoadAfter] = useState(false);
  const [afterReady, setAfterReady] = useState(false);

  return (
    <section
      className="lumen-hero solar-compare-hero"
      aria-label="Compare a home with and without solar"
    >
      <div className="solar-compare-images" aria-hidden="true">
        <picture>
          <source
            media="(max-width: 700px) and (max-aspect-ratio: 5/7)"
            type="image/avif"
            srcSet="/lumen/before-portrait.avif"
          />
          <img
            src="/lumen/home-before-1680.webp"
            srcSet="/lumen/home-before-960.webp 960w, /lumen/home-before-1680.webp 1680w"
            sizes="100vw"
            fetchPriority="high"
            alt=""
            className={withSolar && afterReady ? "" : "is-active"}
            width={1680}
            height={945}
          />
        </picture>
        {loadAfter && (
          <picture>
            <source
              media="(max-width: 700px) and (max-aspect-ratio: 5/7)"
              type="image/avif"
              srcSet="/lumen/after-portrait.avif"
            />
            <img
              src="/lumen/home-after-1680.webp"
              srcSet="/lumen/home-after-960.webp 960w, /lumen/home-after-1680.webp 1680w"
              sizes="100vw"
              onLoad={() => setAfterReady(true)}
              alt=""
              className={withSolar && afterReady ? "is-active" : ""}
              width={1680}
              height={945}
            />
          </picture>
        )}
      </div>

      <div className="solar-compare-sides" aria-hidden="true">
        <img
          key={withSolar ? "with" : "without"}
          width={500}
          height={withSolar ? 457 : 500}
          sizes="(max-width: 820px) 26vw, 18vw"
          srcSet={
            withSolar
              ? "/lumen/after-small.webp 280w, /lumen/after-cutout.webp 500w"
              : "/lumen/before-small.webp 280w, /lumen/before-cutout.webp 500w"
          }
          fetchPriority="high"
          src={withSolar ? "/lumen/after-cutout.webp" : "/lumen/before-cutout.webp"}
          className={withSolar ? "ml-auto" : "without-solar-cutout"}
          alt=""
        />
      </div>

      <div className="lumen-content">
        <h1 aria-live="polite">
          <span className="lumen-first">
            {withSolar ? "Lower electricity bills" : "Higher electricity bills"}
          </span>
          <span>
            <i>{withSolar ? "with rooftop solar" : "without rooftop solar"}</i>
          </span>
        </h1>
        <div className="lumen-dock">
          <div className="lumen-toggle" role="group" aria-label="Solar installation comparison">
            <button
              type="button"
              aria-pressed={!withSolar}
              className={!withSolar ? "is-active" : ""}
              onClick={() => setWithSolar(false)}
            >
              <b>Without Solar</b>
              <small>Electricity bill ₹5,000/month</small>
            </button>
            <button
              type="button"
              aria-pressed={withSolar}
              className={withSolar ? "is-active" : ""}
              onPointerEnter={() => setLoadAfter(true)}
              onFocus={() => setLoadAfter(true)}
              onClick={() => {
                setLoadAfter(true);
                setWithSolar(true);
              }}
            >
              <b>With Solar</b>
              <small>Reduced bill ₹1,000/month*</small>
            </button>
          </div>
          <p>*Illustrative comparison. Actual savings depend on your property and energy use.</p>
          <Link to="/calculator" className="lumen-estimate">
            Estimate your savings <ArrowDownRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
