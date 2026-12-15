import { useEffect, useRef, useState } from 'react'
import teamPhoto1 from '../../assets/team-grid-1.jpg'
import teamPhoto2 from '../../assets/team-grid-2.jpg'
import teamPhoto3 from '../../assets/team-grid-3.jpg'
import teamPhoto4 from '../../assets/team-grid-5a.jpg'
import teamPhoto5 from '../../assets/team-grid-5b.jpg'
import './About.css'

const teamPhotos = [
  { src: teamPhoto1, alt: 'Production crew setting up equipment at a live event' },
  { src: teamPhoto2, alt: 'Camera operator filming outdoors with a group' },
  { src: teamPhoto3, alt: 'Production team gathered around a camera on location' },
  { src: teamPhoto4, alt: 'Camera operator filming with a crew member' },
  { src: teamPhoto5, alt: 'Production crew recording a scene outdoors' },
]

function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true

    return (
      !('IntersectionObserver' in window) ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    )
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section || isVisible) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.01 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [isVisible])

  return (
    <section
      className={`about-section${isVisible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <div className="about-copy">
        <p className="about-eyebrow">ABOUT YUHAMA</p>
        <h2 id="about-title">
          የፈጠራ ራዕይ ከሙያዊ የፕሮዳክሽን
          <br />
          ብቃት ጋር <span> የሚገናኝበት ስፍራ።</span>
          <br />
          <span></span>
        </h2>
        <p className="about-description">
          <strong>ዩሃማ መልቲሚዲያ ፕሮዳክሽን</strong> በአሁኑ የፈጣን የዲጂታል ለውጥ ወቅት፣ አንድ ድርጅት በገበያው 
             ውስጥ ጎልቶ ለመታየት ያለው ብቸኛው አማራጭ ጥራት ያለውና 
            ተጽዕኖ ፈጣሪ የሆነ የእይታ (Visual) መረጃ ማቅረብ ነው ። ዩሃማ 
            መልቲሚዲያ ፕሮዳክሽን እጅግ ዘመናዊ ቴክኖሎጂን ከፈጠራ 
           ጥበብ ጋር በማቀናጀት፣ ድርጅትዎ የሚፈልገውን ግብ እንዲመታ 
            በቁርጠኝነት ይሰራል ። የእኛ መለያ "ጥራት፣ ቅልጥፍና እና ያለ 
           እንከን ስራን በወቅቱ ማድረስ" ነው ።
        </p>
        <p className="about-description about-description-secondary">
            ዩሃማ መልቲሚዲያ ፕሮዳክሽን ዘመናዊ የቪዲዮ ቀረጻ ቴክኖሎጂን ከፈጠራ ጥበብ ጋር በማቀናጀት፣ ማራኪና ተጽዕኖ ፈጣሪ የሆኑ የምስል እና የድምፅ ስራዎችን የሚያቀርብ ድርጅት ነው።

          በልምድ ባካበቱ ዳይሬክተሮች፣ የካሜራ ባለሙያዎች፣ ኤዲተሮች፣ የድምፅ ባለሙያዎች እና የግራፊክስ ባለሙያዎች በመታገዝ፣ እያንዳንዱን ስራ በጥራት፣ በፈጠራ እና በሙያዊ ብቃት እናከናውናለን::

          የእኛ መለያ፦ ጥራት፣ ቅልጥፍና እና ያለ እንከን ስራን በወቅቱ ማድረስ
        </p>
         
      </div>

      <section className="about-team" aria-labelledby="team-title">
        <header className="about-team-heading">
          <p className="about-eyebrow">MEET THE CREW</p>
          <h3 className="about-team-title" id="team-title">
            Our team <span>in production.</span>
          </h3>
          <p className="about-team-intro">
            The people and teamwork behind every production.
          </p>
        </header>

        <div className="about-team-grid">
          {teamPhotos.map((photo, index) => (
            <figure className="about-team-photo" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              <span className="about-team-index" aria-hidden="true">
                0{index + 1}
              </span>
            </figure>
          ))}
        </div>
      </section>
    </section>
  )
}

export default About