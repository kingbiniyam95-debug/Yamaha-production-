import yuhamaCamera from '../../assets/Yhama.png'
import './Hero.css'

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-copy">
        {/* <p className="hero-eyebrow">
          <span aria-hidden="true" />
          CINEMA <b>·</b> COMMERCIALS <b>·</b> VISUAL STORYTELLING
        </p> */}

        <h1 id="hero-title">
          <span>ተመልካችን የሚስብ፣ የሚነካና የማይረሳ  </span>
          <span className="hero-highlight">የምስል ታሪክ ከእኛ ጋር ይፍጠሩ!</span>
        </h1>

        <p className="hero-description">
          Creative Production. Professional Quality. Your Partner in Visual
          Storytelling.
        </p>
      </div>

      <figure className="hero-image">
        <img
          src={yuhamaCamera}
          alt="Cinematographer filming with a professional camera under red lighting"
          fetchPriority="high"
        />
      </figure>
    </section>
  )
}

export default Hero