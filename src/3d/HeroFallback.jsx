import { LogoMark } from '../components/Logo'

/**
 * Lightweight, dependency-free stand-in for the 3D scene. Shown while the
 * 3D chunk loads, and permanently when WebGL is unavailable, data-saver is
 * on, or the GLB fails to load. Mirrors the composition of the 3D asset.
 */
export default function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <div className="hero-fallback__ring" />
      <div className="hero-fallback__stage">
        <div className="hf-browser">
          <div className="hf-browser__bar">
            <i />
            <i />
            <i />
            <span />
          </div>
          <div className="hf-browser__body">
            <div className="hf-browser__copy">
              <b />
              <b className="short" />
              <s />
              <s />
              <s className="short" />
              <em />
            </div>
            <div className="hf-browser__media">
              <LogoMark size={56} />
            </div>
          </div>
          <div className="hf-browser__cards">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="hf-phone">
          <div className="hf-phone__chips">
            <em />
            <span />
            <span />
          </div>
          {[0, 1, 2].map((i) => (
            <div className="hf-phone__row" key={i}>
              <span className="tile" />
              <span className="lines">
                <b />
                <s />
              </span>
              <em />
            </div>
          ))}
          <div className="hf-phone__cta" />
        </div>

        <div className="hf-chip">
          <em />
          <span>
            <b />
            <s />
          </span>
        </div>
      </div>
    </div>
  )
}
