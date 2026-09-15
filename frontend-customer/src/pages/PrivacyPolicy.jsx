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

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="[Insert date before publishing]">
      <p>
        This Privacy Policy explains how Chick's Pops ("we", "us") collects, uses, shares, and protects your personal
        data when you use our website, app, and ordering service, in line with the Data Privacy Act of 2012 (Republic
        Act No. 10173) and its Implementing Rules and Regulations, as enforced by the National Privacy Commission
        (NPC).
      </p>

      <Section n={1} title="Information We Collect">
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Account data:</strong> name, email, phone number, password (stored as an irreversible hash — we never see or store your plain-text password).</li>
          <li><strong>Order data:</strong> items ordered, order history, delivery address, order notes.</li>
          <li><strong>Payment data:</strong> your selected payment method and a masked reference (e.g. last 4 digits); full card and e-wallet credentials are collected and stored only by our licensed payment processor, never by us directly.</li>
          <li><strong>Delivery & location data:</strong> the address you provide for delivery, and approximate location if you enable live order tracking.</li>
          <li><strong>Usage data:</strong> device/browser type, pages visited, and similar technical data — see our{' '}
            <a href="/legal/data-usage" className="font-semibold text-brand-red hover:underline">Data Usage &amp; Cookies Policy</a>.
          </li>
        </ul>
      </Section>

      <Section n={2} title="Why We Collect It (Legal Basis)">
        <p>We process your data based on:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Contract performance</strong> — to create your account, process and deliver your orders, and handle payments.</li>
          <li><strong>Consent</strong> — for marketing messages and optional features like live tracking, which you can withdraw at any time.</li>
          <li><strong>Legal obligation</strong> — for example, keeping transaction records for tax (BIR) purposes.</li>
          <li><strong>Legitimate interest</strong> — to keep the Service secure, prevent fraud, and improve reliability.</li>
        </ul>
      </Section>

      <Section n={3} title="Who We Share Data With">
        <p>We share only what's needed, with:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Delivery riders/logistics partners, so they can find and reach you.</li>
          <li>Our payment processor (e.g. PayMongo), to process GCash/card payments securely.</li>
          <li>Email/SMS providers, to send order updates and (if you opt in) promotions.</li>
          <li>Hosting/cloud infrastructure providers, to run the Service.</li>
          <li>Government authorities, only where required by law or a valid legal order.</li>
        </ul>
        <p>We do not sell your personal data.</p>
      </Section>

      <Section n={4} title="How Long We Keep It">
        <p>
          We keep account data while your account is active, and order/transaction records for as long as required
          by Philippine tax and accounting rules (generally several years) even after account deletion. We delete or
          anonymize data once it's no longer needed for these purposes.
        </p>
      </Section>

      <Section n={5} title="Your Rights">
        <p>Under the Data Privacy Act, you have the right to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Be informed that your data is being processed;</li>
          <li>Access a copy of your data;</li>
          <li>Correct inaccurate or outdated data;</li>
          <li>Object to certain processing (e.g. marketing);</li>
          <li>Erasure or blocking of your data, subject to our legal retention obligations;</li>
          <li>Data portability — receive your data in a usable, electronic format;</li>
          <li>Be indemnified for damages from a data breach caused by unlawful processing; and</li>
          <li>File a complaint with the National Privacy Commission (privacy.gov.ph).</li>
        </ul>
        <p>
          You can exercise most of these directly from{' '}
          <a href="/account/settings" className="font-semibold text-brand-red hover:underline">Account → Settings</a>, or by contacting our Data Protection Officer below.
        </p>
      </Section>

      <Section n={6} title="Security">
        <p>
          We use reasonable organizational, physical, and technical safeguards — including encryption in transit,
          access controls, and password hashing — to protect your data. No system is 100% secure, and we'll notify
          you and the NPC of any breach affecting your data as required by law.
        </p>
      </Section>

      <Section n={7} title="Children's Data">
        <p>
          The Service is intended for users who can lawfully enter into a contract in the Philippines. We don't
          knowingly collect data from young children. If you believe a child has provided us data without appropriate
          consent, contact us and we'll take steps to remove it.
        </p>
      </Section>

      <Section n={8} title="Changes to This Policy">
        <p>We may update this Policy from time to time; material changes will be posted here with a new effective date.</p>
      </Section>

      <Section n={9} title="Contact Our Data Protection Officer">
        <p>
          <span className="font-semibold text-brand-ink">[Insert DPO name/role]</span> ·{' '}
          <span className="font-semibold text-brand-ink">[Insert DPO email]</span> ·{' '}
          <span className="font-semibold text-brand-ink">[Insert business address]</span>
        </p>
      </Section>
    </LegalLayout>
  )
}
