/**
 * Feature flags for homepage sections.
 * Set to true when real content is available.
 */

export const FEATURES = {
  /** Show Blog section (requires real articles with working links) */
  BLOG_ENABLED: false,
  
  /** Show Testimonials section (requires verified client testimonials) */
  TESTIMONIALS_ENABLED: false,

  /** Show Newsletter section (requires active list + real signup) */
  NEWSLETTER_ENABLED: false,

  /** Report audit a pagamento (Stripe, 14€). Tenere false finché la P.IVA non è aperta. */
  AUDIT_PAYWALL_ENABLED: false,
} as const;
