import { pagePaths } from './pages'
import { pillars } from './pillars'
import { betaPath, Icon } from './ui'

export default function About() {
  return <article className="policy page" aria-labelledby="about-title">
    <header className="policy-heading">
      <p className="eyebrow">About tunga</p>
      <h1 id="about-title">Understanding your money shouldn’t depend on where you keep it.</h1>
      <p className="page-lede">tunga is a privacy-first personal finance app, built in Rwanda by CoreCrest. It helps people understand, plan and manage their money with more confidence.</p>
    </header>

    <h2>Why we’re building it</h2>
    <p>In Rwanda, money moves through mobile money, bank accounts and cash, often all in the same week. Each account shows its own balance, but none of them shows what’s already promised: the rent, the loan installment, the school fees you’re saving for.</p>
    <p>So a balance can look healthy while the month says otherwise. tunga brings that information together, so the question isn’t just “how much do I have?” but “what can I confidently do with it?”</p>

    <h2>How tunga helps</h2>
    <ul className="page-pillars">{pillars.map(pillar => <li key={pillar.id}><strong>{pillar.name}.</strong> {pillar.message}</li>)}</ul>
    <p>tunga is a personal finance app, not a bank, wallet or payment provider. It doesn’t hold money. When you pay from tunga, you approve the payment with MTN MoMo.</p>

    <h2>Private by design</h2>
    <p>Your financial records are encrypted and stored on your phone. There’s no tunga account and no server holding your data, no advertising and no analytics tracking. Automatic recording reads only the supported payment senders you choose, and you can turn it off at any time. <a href={pagePaths.policy}>Read the privacy policy</a>.</p>

    <h2>Starting in Rwanda</h2>
    <p>tunga is built for Rwanda first: Rwandan francs, MTN MoMo and supported Bank of Kigali alerts. Many African digital economies share the same mix of mobile money, bank accounts and cash, and we hope tunga can serve more of them in time. For now, tunga is built for Rwanda, in beta on Android.</p>

    <h2>Who makes tunga</h2>
    <p>tunga is developed by CoreCrest, in Kigali. To get in touch, write to <a href="mailto:info@corecrest.tech">info@corecrest.tech</a> or visit <a href="https://corecrest.tech/">corecrest.tech</a>. Organisations interested in working with us can read about <a href={pagePaths.partners}>partnering with tunga</a>.</p>

    <div className="page-actions"><a className="button" href={betaPath}>Join the beta<Icon /></a></div>
  </article>
}
