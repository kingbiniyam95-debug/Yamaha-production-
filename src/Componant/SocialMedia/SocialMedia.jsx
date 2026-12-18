import { useState } from 'react'
import hanBefore from "../../assets/han's-1.JPG"
import hanAfter from "../../assets/han's-2.PNG"
import peaceBefore from '../../assets/peace-1.JPG'
import peaceAfter from '../../assets/peace-2.PNG'
import './SocialMedia.css'

const accounts = [
  {
    name: "Han's",
    platform: 'Social Media',
    before: hanBefore,
    after: hanAfter,
    beforeAlt: "Han's social media account before redesign",
    afterAlt: "Han's social media account after redesign",
  },
  {
    name: 'Peace',
    platform: 'Social Media',
    before: peaceBefore,
    after: peaceAfter,
    beforeAlt: 'Peace social media account before redesign',
    afterAlt: 'Peace social media account after redesign',
  },
]

function SocialMedia() {
  const [activeAccount, setActiveAccount] = useState(0)
  const account = accounts[activeAccount]

  return (
    <section className="social-section" id="social-media" aria-labelledby="social-title">
      <header className="social-heading">
        <div>
          <p className="social-eyebrow">SOCIAL MEDIA</p>
          <h2 id="social-title">
            Before <span>&amp; After</span>
          </h2>
        </div>
        <p className="social-intro">
          Stronger social accounts, clear visual identity, and content made to stop the scroll.
        </p>
      </header>

      <div className="social-account-tabs" role="tablist" aria-label="Social media accounts">
        {accounts.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={index === activeAccount}
            className={index === activeAccount ? 'is-active' : ''}
            onClick={() => setActiveAccount(index)}
          >
            <span>{item.platform}</span>
            {item.name}
          </button>
        ))}
      </div>

      <div className="comparison" aria-label={`${account.name}: before and after`}>
        <figure className="comparison-panel">
          <figcaption>Before</figcaption>
          <img src={account.before} alt={account.beforeAlt} loading="lazy" />
        </figure>
        <figure className="comparison-panel">
          <figcaption>After</figcaption>
          <img src={account.after} alt={account.afterAlt} loading="lazy" />
        </figure>
      </div>

      <div className="social-stats" aria-label={`${account.name} social media results`}>
        <div>
          <strong>Consistent</strong>
          <span>Visual identity</span>
        </div>
        <div>
          <strong>Engaging</strong>
          <span>Content strategy</span>
        </div>
        <div>
          <strong>Built for</strong>
          <span>Social growth</span>
        </div>
      </div>
    </section>
  )
}

export default SocialMedia
