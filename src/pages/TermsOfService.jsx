import StaticPageLayout from '../components/StaticPageLayout';

export default function TermsOfService() {
  return (
    <StaticPageLayout
      eyebrow="Legal"
      title="Terms of Service"
      subtitle="Last updated August 2026 — the rules for using ShopSphere as a shopper or seller."
    >
      <h2>1. Acceptance of terms</h2>
      <p>
        By creating an account or placing an order on ShopSphere, you agree to these Terms of Service
        and our Privacy Policy. If you don't agree, please don't use the platform.
      </p>

      <h2>2. Accounts</h2>
      <p>
        You're responsible for keeping your account credentials secure and for all activity that
        happens under your account. You must provide accurate information when registering and keep
        it up to date.
      </p>

      <h2>3. Orders & payments</h2>
      <ul>
        <li>Placing an order is an offer to purchase, which the seller may accept or decline</li>
        <li>Prices are shown in Nepalese Rupees (NPR) and may change without notice</li>
        <li>Payment is processed at checkout via your chosen payment method</li>
        <li>Cash on Delivery orders are payable in full to the courier at the time of delivery</li>
      </ul>

      <h2>4. Sellers</h2>
      <p>
        Sellers on ShopSphere are independent third parties responsible for the accuracy of their
        listings, product quality, and order fulfillment. ShopSphere verifies sellers before approval
        but does not manufacture or directly sell the products listed by third-party sellers.
      </p>

      <h2>5. Returns & refunds</h2>
      <p>
        Return windows and conditions vary by seller and product category, and are shown on each
        product page. Refunds are issued to your original payment method once a return is received
        and approved.
      </p>

      <h2>6. Prohibited conduct</h2>
      <ul>
        <li>Listing counterfeit, illegal, or restricted goods</li>
        <li>Manipulating reviews, ratings, or search rankings</li>
        <li>Using the platform to harass sellers, buyers, or ShopSphere staff</li>
        <li>Attempting to circumvent platform fees or payment processing</li>
      </ul>

      <h2>7. Limitation of liability</h2>
      <p>
        ShopSphere is a marketplace connecting buyers and sellers. To the fullest extent permitted by
        law, we're not liable for indirect or consequential damages arising from products purchased
        through the platform.
      </p>

      <h2>8. Changes to these terms</h2>
      <p>
        We may revise these terms periodically. Continued use of ShopSphere after changes take effect
        means you accept the updated terms.
      </p>
    </StaticPageLayout>
  );
}
