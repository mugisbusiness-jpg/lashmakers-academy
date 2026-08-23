import Stripe from "stripe";
import { stripeSecret } from "./integrations";

export async function getStripe() {
  const secret = await stripeSecret();
  if (!secret) return null;
  return new Stripe(secret);
}

export const planPriceEnv: Record<string, string | undefined> = {
  essential: process.env.STRIPE_PRICE_ESSENTIAL,
  pro: process.env.STRIPE_PRICE_PRO,
  elite: process.env.STRIPE_PRICE_ELITE,
};
