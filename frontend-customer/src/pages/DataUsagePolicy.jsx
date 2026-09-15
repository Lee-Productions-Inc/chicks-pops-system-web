import LegalLayout from '../components/layout/LegalLayout.jsx'

function Section({ n, title, children }) {
  return (
    <section id={`s${n}`}>
      <h2 className="mb-2 text-lg font-bold text-brand-ink">
        {n}. {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export default function DataUsagePolicy() {
  return (
    <LegalLayout title="Data Usage & Cookies Policy" effectiveDate="[Insert date before publishing]">
      <p>
        This page explains the cookies, local storage, and similar technologies Chick's Pops uses, and the choices
        you have. Read it together with our{' '}
        <a href="/legal/privacy" className="font-semibold text-brand-red hover:underline">Privacy Policy</a>.
      </p>

      <Section n={1} title="What We Use">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Essential:</strong> keeps you logged in, remembers items in your basket, and protects against fraud. The Service won't work properly without these.</li>
          <li><strong>Functional:</strong> remembers preferences like your last-used delivery address or payment method.</li>
          <li><strong>Analytics:</strong> helps us understand which pages and menu items are popular so we can improve the Service. Where used, this data is aggregated and not used to identify you individually.</li>
          <li><strong>Marketing (optional, opt-in only):</strong> used only if you've agreed to receive promotional messages, to tailor offers to you.</li>
        </ul>
      </Section>

      <Section n={2} title="Local Storage vs. Cookies">
        <p>
          Some data — like your shopping basket — is kept in your browser's local storage rather than a traditional
          cookie. It stays on your device, is not sent to a server automatically, and is cleared if you clear your
          browser's site data.
        </p>
      </Section>

      <Section n={3} title="Third-Party Cookies">
        <p>
          Our payment processor and, if enabled, our maps provider may set their own cookies when you check out or
          view live order tracking. Their use of cookies is governed by their own privacy policies.
        </p>
      </Section>

      <Section n={4} title="Managing Your Choices">
        <p>
          You can block or delete cookies through your browser settings, though essential cookies are required for
          checkout and login to work. Where marketing cookies or messages are optional, you can opt out anytime from{' '}
          <a href="/account/settings" className="font-semibold text-brand-red hover:underline">Account → Settings</a>.
        </p>
      </Section>

      <Section n={5} title="Do Not Track">
        <p>
          Some browsers send a "Do Not Track" signal. There isn't yet an accepted industry standard for responding to
          it, so we currently don't alter our behavior based on that signal alone — but you can still control
          non-essential cookies as described above.
        </p>
      </Section>

      <Section n={6} title="Updates">
        <p>We may update this page as our use of cookies and similar technologies changes. Material changes will be posted here with a new effective date.</p>
      </Section>
    </LegalLayout>
  )
}
