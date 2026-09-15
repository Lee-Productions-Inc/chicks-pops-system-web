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

export default function TermsAndConditions() {
  return (
    <LegalLayout title="Terms & Conditions" effectiveDate="[Insert date before publishing]">
      <Section n={1} title="Acceptance of Terms">
        <p>
          By creating an account, placing an order, or otherwise using the Chick's Pops website or app (the
          "Service"), you agree to these Terms & Conditions and to our{' '}
          <a href="/legal/privacy" className="font-semibold text-brand-red hover:underline">
            Privacy Policy
          </a>
          . If you do not agree, please do not use the Service.
        </p>
      </Section>

      <Section n={2} title="Who Can Order">
        <p>
          You must be able to enter into a binding contract under Philippine law to place an order. If you are
          ordering on behalf of a minor or with a shared household account, you are responsible for that use.
        </p>
      </Section>

      <Section n={3} title="Accounts">
        <p>
          You're responsible for keeping your login details confidential and for all activity under your account.
          Tell us right away if you suspect unauthorized use. We may suspend accounts used for fraud, abuse, or
          repeated policy violations.
        </p>
      </Section>

      <Section n={4} title="Orders, Pricing & Availability">
        <p>
          Menu items, prices, and availability may change without notice and can vary by branch or delivery zone.
          Prices shown at checkout are in Philippine Pesos (₱) and, unless stated otherwise, are inclusive of
          applicable VAT. We'll confirm your order and its final total before charging you or accepting a
          cash-on-delivery order.
        </p>
        <p>
          We may decline or cancel an order — including after payment — if an item is unexpectedly out of stock, if
          delivery to your address isn't available, if we suspect fraud, or for reasons outside our control. If that
          happens after you've paid, we'll refund the affected amount.
        </p>
      </Section>

      <Section n={5} title="Payment">
        <p>
          We accept cash on delivery and GCash (processed through a licensed third-party payment processor); card
          payments may also be offered. We never receive or store your full card number or e-wallet credentials —
          these are handled directly by our payment processor.
        </p>
      </Section>

      <Section n={6} title="Cancellations, Changes & Refunds">
        <p>
          You can cancel or edit an order for free only while it's still marked "Pending" and has not yet entered
          preparation. Once an order is confirmed and preparation has started — or once it has been handed to a
          rider for delivery — it generally cannot be cancelled, consistent with the perishable-goods and
          confirmed-transaction provisions of Philippine e-commerce law (Republic Act No. 11967, the Internet
          Transactions Act of 2023, and Republic Act No. 7394, the Consumer Act of the Philippines).
        </p>
        <p>
          If you receive the wrong item, a missing item, or food that doesn't meet our quality standards, contact us
          within 24 hours through Support with your order number and photos where possible, and we'll make it right
          with a replacement, store credit, or refund as appropriate.
        </p>
      </Section>

      <Section n={7} title="Delivery">
        <p>
          Delivery times shown are estimates, not guarantees, and can be affected by weather, traffic, or order
          volume. Please make sure someone is available to receive the order at the address and time window you
          provide.
        </p>
      </Section>

      <Section n={8} title="Food Safety & Allergens">
        <p>
          Our kitchens handle wheat, soy, dairy, egg, and other common allergens, and cross-contact is possible even
          when an item doesn't list an allergen. If you have a food allergy or intolerance, please contact us before
          ordering so we can share the information we have available.
        </p>
      </Section>

      <Section n={9} title="Acceptable Use">
        <p>
          Don't use the Service to submit fraudulent orders, abuse promotional codes, interfere with the platform's
          operation, or attempt to access accounts or data that aren't yours.
        </p>
      </Section>

      <Section n={10} title="Intellectual Property">
        <p>
          The Chick's Pops name, logo, recipes, and site content are owned by us or our licensors and may not be
          copied or used without permission.
        </p>
      </Section>

      <Section n={11} title="Limitation of Liability">
        <p>
          To the maximum extent permitted by law, Chick's Pops is not liable for indirect or consequential damages
          arising from your use of the Service. Nothing in these Terms limits any right you have under the Consumer
          Act of the Philippines that cannot lawfully be excluded.
        </p>
      </Section>

      <Section n={12} title="Changes to These Terms">
        <p>
          We may update these Terms from time to time. Material changes will be posted here with an updated
          effective date, and continued use of the Service after changes take effect means you accept the updated
          Terms.
        </p>
      </Section>

      <Section n={13} title="Governing Law & Disputes">
        <p>
          These Terms are governed by the laws of the Republic of the Philippines. Any dispute will first go through
          good-faith negotiation with our Support team; unresolved disputes are subject to the exclusive jurisdiction
          of the appropriate courts of [insert city/province], Philippines, without prejudice to any applicable
          consumer arbitration or mediation channel under DTI regulations.
        </p>
      </Section>

      <Section n={14} title="Contact Us">
        <p>
          Questions about these Terms? Reach us at <span className="font-semibold text-brand-ink">[insert support email]</span> or{' '}
          <span className="font-semibold text-brand-ink">[insert business phone/address]</span>.
        </p>
      </Section>
    </LegalLayout>
  )
}
