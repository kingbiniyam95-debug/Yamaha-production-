import { useEffect, useRef, useState } from 'react'
import './TrackRecord.css'

const metrics = [
  {
    value: 80,
    title: 'Commercial Advertisements',
    description: 'ከ 80 በላይ ጥራት ያላቸው የንግድ ማስታወቂያዎችን (Commercial Ads) ሰርተን አስረክበናል.',
  },
  {
    value: 50,
    title: 'Events Covered',
    description: 'ከ 50 በላይ ታላላቅ መድረኮችን እና ኤቨንቶችን (Events) በማዘጋጀት እና በመቅረጽ ውጤታማ ስራ አከናውነናል.',
  },
]

function CountUp({ value, delay }) {
  const [count, setCount] = useState(0)
  const numberRef = useRef(null)

  useEffect(() => {
    const numberElement = numberRef.current

    if (!numberElement) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      setCount(value)
      return undefined
    }

    let delayId
    let frameId
    let observer

    const startCount = () => {
      delayId = window.setTimeout(() => {
        const startTime = performance.now()
        const duration = 1400

        const updateCount = (time) => {
          const progress = Math.min((time - startTime) / duration, 1)
          const easedProgress = 1 - (1 - progress) ** 3

          setCount(Math.round(value * easedProgress))

          if (progress < 1) {
            frameId = window.requestAnimationFrame(updateCount)
          }
        }

        frameId = window.requestAnimationFrame(updateCount)
      }, delay)
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          startCount()
          observer.disconnect()
        }
      }, { threshold: 0.6 })
      observer.observe(numberElement)
    } else {
      startCount()
    }

    return () => {
      observer?.disconnect()
      window.clearTimeout(delayId)
      window.cancelAnimationFrame(frameId)
    }
  }, [delay, value])

  return <span ref={numberRef}>{count}</span>
}

function TrackRecord() {
  return (
    <section className="impact-section" id="track-record" aria-labelledby="impact-title">
      <header className="impact-heading">
        <p className="impact-eyebrow">TRACK RECORD</p>
        <h2 id="impact-title">
          እስካሁን ባለው ጉዟችን <span>በ</span>
        </h2>
        <p className="impact-intro">
          ዩሃማ መልቲሚዲያ በዘርፉ ሰፊ ልምድ ባላቸው ባለሙያዎች የተገነባ 
          ተቋም ነው ። ድርጅታችን ከሃሳብ ጸሐፊ፣ ስቶሪ አርቃቂ፣ ዳይሬክተር፣ 
         ካሜራ ባለሙያ፣ ኤዲተር፣ የግራፊክስ እና የድምፅ ባለሙያዎች 
         በተጨማሪ በሺዎች የሚቆጠሩ ለደንበኞች ምቹ የሆኑ ሆስቶች 
        (Hosts) እና ተዋንያን (Actors) የያዘ ሰፊ የሰው ኃይል ዳታቤዝ 
         አለው.
        </p>
      </header>

      <div className="impact-grid">
        {metrics.map((metric, index) => (
          <article className="impact-card" key={metric.title}>
            <span className="impact-card-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="impact-value">
              <CountUp value={metric.value} delay={index * 180} />
              <span aria-label="plus">+</span>
            </p>
            <h3>{metric.title}</h3>
            <p className="impact-description">{metric.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TrackRecord
