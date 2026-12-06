import { pagePaths } from './pages'
import { Icon } from './ui'

const audiences = [
  'Financial institutions',
  'Fintech companies and ecosystem builders',
  'Startup accelerators',
  'Financial literacy organisations',
  'Financial inclusion initiatives',
  'Research and innovation organisations',
  'Investors interested in consumer financial wellbeing',
]

const areas = [
  ['Financial wellness initiatives', 'Helping people understand their money and plan ahead.'],
  ['Financial literacy programmes', 'Pairing education with a tool people use every day.'],
  ['Financial institution integrations', 'Exploring responsible ways for people to bring their own information into tunga.'],
  ['Responsible digital financial innovation', 'Building products that put people’s privacy and control first.'],
  ['Consumer financial empowerment', 'Giving people clearer information for everyday decisions.'],
  ['Product research and pilots', 'Learning with real users what helps, and what doesn’t.'],
]

export default function Partners() {
  return <article className="policy page" aria-labelledby="partners-title">
    <header className="policy-heading">
      <p className="eyebrow">Partners</p>
      <h1 id="partners-title">Let’s make managing money easier, together.</h1>
      <p className="page-lede">tunga is a privacy-first financial wellness platform designed for African digital economies, starting with Rwanda. We’d like to hear from organisations that share that goal.</p>
    </header>

    <h2>Who we’d like to hear from</h2>
    <ul>{audiences.map(audience => <li key={audience}>{audience}</li>)}</ul>

    <h2>Where we could work together</h2>
    <dl className="page-areas">{areas.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>

    <h2>How we work</h2>
    <p>Any collaboration starts from the same principles as the app: people’s financial records stay on their phones and under their control, and we’re clear about what tunga is: a personal finance app, not a bank, wallet or payment provider. <a href={pagePaths.about}>Read more about tunga</a>.</p>

    <h2>Get in touch</h2>
    <p>Write to CoreCrest with a little about your organisation and what you have in mind.</p>
    <div className="page-actions"><a className="button" href="mailto:info@corecrest.tech?subject=Partnering%20with%20tunga">Email info@corecrest.tech<Icon name="diagonal" /></a></div>
  </article>
}
