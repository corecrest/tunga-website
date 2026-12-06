// The trailing slash is the URL Netlify serves; the bare path redirects to it.
export const privacyPolicyPath = '/privacy-policy/'

export function isPrivacyPolicyPath(path: string) {
  return path.replace(/\/$/, '') === privacyPolicyPath.replace(/\/$/, '')
}

export default function PrivacyPolicy() {
  return <article className="policy" aria-labelledby="policy-title">
    <header className="policy-heading">
      <h1 id="policy-title">tunga privacy policy</h1>
      <p><time dateTime="2026-11-27">Effective 27 November 2026</time></p>
    </header>
    <p>{"tunga is a personal finance app made by CoreCrest, in Kigali, Rwanda. This policy explains what tunga reads, what it keeps, and what leaves your phone."}</p>
    <h2>{"The short version"}</h2>
    <ul>
      <li>{"Your money data stays on your phone. tunga has no account, no server holding your data, and no ads."}</li>
      <li>{"tunga reads only texts and notifications from the payment senders you turn on."}</li>
      <li>{"The data on your phone is encrypted."}</li>
      <li>{"Nothing is sold or shared."}</li>
    </ul>
    <h2>{"What tunga reads"}</h2>
    <p><strong>{"Payment texts (SMS)."}</strong>{" If you allow it, tunga reads text messages from the payment senders you turn on, from a fixed list: M-Money and MoMo (MTN Mobile Money), and BKeBANK, BK BANK and BKCardalert (Bank of Kigali). From these senders it reads transaction texts, to record your transactions, fees and balances. Texts from MTN's MoMo sender that aren't transactions, such as service and loan notices, are kept with their wording, so you can read them in tunga. Texts from any other sender are never read. You choose the senders, and you can change them in Profile at any time."}</p>
    <p><strong>{"Payment notifications."}</strong>{" If you allow notification access, tunga reads notifications from the same payment senders, for the same purpose. Notifications from other apps are ignored."}</p>
    <p><strong>{"Location (optional)."}</strong>{" If you turn on merchant places, tunga notes where you were when you paid a merchant, so Pay can suggest that merchant when you're there again. Places are kept on your phone. tunga asks for location only while you use it, never in the background."}</p>
    <p><strong>{"Place names (optional)."}</strong>{" If you also turn on place names, tunga asks your phone's built-in place-name service (on most phones, provided by Google) for the name of each saved place, such as a street or neighbourhood. Only the place's coordinates are sent, without the merchant, the amount or anything else about you. You can turn this off at any time in Profile."}</p>
    <p><strong>{"Camera (optional)."}</strong>{" tunga uses the camera only while you scan a merchant's MoMo Pay QR code. No photos are taken or kept."}</p>
    <p><strong>{"Contacts (optional)."}</strong>{" When you add a beneficiary or send money, you can pick one contact from your phone. tunga reads only that contact's name and number, and doesn't read your contact list."}</p>
    <p><strong>{"Phone calls."}</strong>{" tunga dials MoMo USSD codes, such as *182#, when you choose to make a payment. It doesn't read your call log."}</p>
    <h2>{"What tunga keeps"}</h2>
    <p>{"tunga keeps your accounts, transactions, categories, beneficiaries, planned payments, loans, budgets, goals, merchant places and settings in a database on your phone. The database is encrypted with a key held in your phone's secure storage. You can lock tunga with your fingerprint or device lock."}</p>
    <p>{"tunga works out things like categories, budgets and what's safe to spend on your phone, from this data. None of it is sent anywhere."}</p>
    <p>{"Android's own cloud backup is turned off for tunga. A backup is made only when you create one, as a file encrypted with a password you choose, and it goes where you save it."}</p>
    <h2>{"What leaves your phone"}</h2>
    <ul>
      <li><strong>{"Exchange rates."}</strong>{" tunga downloads public exchange rates from open.er-api.com, so it can show amounts in other currencies. The request contains no personal or financial data."}</li>
      <li><strong>{"App updates."}</strong>{" tunga checks for and downloads updates to its code from its update service, Shorebird. The check sends the app's version, your phone's platform and a random install identifier, never your financial data."}</li>
      <li><strong>{"Place names"}</strong>{", if you turn them on, as described above."}</li>
      <li><strong>{"Links you open."}</strong>{" If you open a CoreCrest web page from the app, your browser loads it as usual."}</li>
      <li><strong>{"Things you share."}</strong>{" If you export a CSV or a backup, or share a receipt, it goes only where you send it."}</li>
    </ul>
    <p>{"tunga doesn't use analytics, advertising or crash-reporting services, and doesn't share or sell any data."}</p>
    <h2>{"Your choices"}</h2>
    <ul>
      <li>{"Turn off SMS or notification access, or change which senders are read, in Profile or in Android settings. tunga then works with transactions you enter yourself."}</li>
      <li>{"Turn off merchant places or place names, and delete saved places, in Profile."}</li>
      <li>{"Delete all of tunga's data by clearing its storage in Android settings, or by uninstalling it. Because nothing is held on a server, nothing remains with CoreCrest."}</li>
    </ul>
    <h2>{"Children"}</h2>
    <p>{"tunga is meant for adults managing their own money, and isn't directed at children under 18."}</p>
    <h2>{"Changes"}</h2>
    <p>{"If this policy changes, the new version will be posted at this address, with a new effective date."}</p>
    <h2>{"Contact"}</h2>
    <p>{"CoreCrest, Kigali, Rwanda · "}<a href="mailto:info@corecrest.tech">info@corecrest.tech</a>{" · "}<a href="https://corecrest.tech/">https://corecrest.tech/</a></p>
  </article>
}
