import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowDownRight } from "lucide-react";
import withoutSolarCutout from "@/assets/without-solar-cutout.webp";
import withSolarCutout from "@/assets/with-solar-cutout.webp";

export function LumenRoofHero() {
  const [withSolar, setWithSolar] = useState(false);
  const [loadAfter, setLoadAfter] = useState(false);
  const [afterReady, setAfterReady] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--lumen-k", "0");
    document.documentElement.style.setProperty("--lumen-dip", "0");
    return () => {
      document.documentElement.style.removeProperty("--lumen-k");
      document.documentElement.style.removeProperty("--lumen-dip");
    };
  }, []);

  return (
    <section
      className="lumen-hero solar-compare-hero"
      aria-label="Compare a home with and without solar"
    >
      <div className="solar-compare-images" aria-hidden="true">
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
        {loadAfter && (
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
        )}
      </div>

      <div className="solar-compare-sides" aria-hidden="true">
        <img
          key={withSolar ? "with" : "without"}
          src={withSolar ? withSolarCutout : withoutSolarCutout}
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
