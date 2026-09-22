import StaticPageLayout from '../components/StaticPageLayout';

export default function PrivacyPolicy() {
  return (
    <StaticPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="Last updated August 2026 — how we collect, use, and protect your information."
    >
      <h2>1. Information we collect</h2>
      <p>
        When you create an account, browse products, or place an order, we collect information such as
        your name, email address, phone number, delivery address, and order history. We also collect
        basic usage data (pages viewed, searches made) to improve the shopping experience.
      </p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To process and deliver your orders</li>
        <li>To communicate order updates, promotions, and account notices</li>
        <li>To personalize product recommendations and search results</li>
        <li>To detect and prevent fraud or abuse of the platform</li>
      </ul>

      <h2>3. Sharing with sellers</h2>
      <p>
        Sellers only receive the information necessary to fulfill your order — your name, delivery
        address, and phone number. Sellers never see your payment details, which are processed
        securely and never stored on our servers in raw form.
      </p>

      <h2>4. Cookies & tracking</h2>
      <p>
        We use cookies to keep you signed in, remember items in your cart and wishlist, and understand
        how shoppers use ShopSphere so we can keep improving it. You can disable cookies in your
        browser, though some features may not work as expected.
      </p>

      <h2>5. Your rights</h2>
      <p>
        You can access, update, or delete your account information at any time from your{' '}
        <strong>Profile</strong> page. To request a full copy or deletion of your data, contact our
        support team at support@shopsphere.com.
      </p>

      <h2>6. Data retention</h2>
      <p>
        We retain your account and order data for as long as your account is active, and for a
        reasonable period afterward to comply with tax, accounting, and legal obligations.
      </p>

      <h2>7. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. If we make material changes, we'll notify you by
        email or through a notice on ShopSphere before the changes take effect.
      </p>
    </StaticPageLayout>
  );
}
