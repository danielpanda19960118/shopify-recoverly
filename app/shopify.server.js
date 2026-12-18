// Shopify app server config — standard Shopify Remix template pattern.
// Secrets come from environment only (Northflank env in production),
// never commit them and never paste them in chat.
import "@shopify/shopify-app-remix/adapters/node";
import {
  shopifyApp,
  ApiVersion,
  AppDistribution,
  BillingInterval,
} from "@shopify/shopify-app-remix/server";
import { PrismaSessionStorage } from "@shopify/shopify-app-session-storage-prisma";
import prisma from "./db.server.js";

// Matches api_version in shopify.app.toml; fall back to the newest
// version the installed library knows if July26 is not present yet
// (@shopify/shopify-app-remix 4.2.1 tops out at October25 — upgrade the
// dependency when a July26-capable release is available).
const apiVersionValue =
  ApiVersion.July26 || ApiVersion.January26 || ApiVersion.October25;

const shopify = shopifyApp({
  apiKey: process.env.SHOPIFY_API_KEY || "",
  apiSecretKey: process.env.SHOPIFY_API_SECRET || "",
  apiVersion: apiVersionValue,
  scopes: process.env.SCOPES
    ? process.env.SCOPES.split(",")
    : ["read_orders", "read_customers", "read_fulfillments"],
  appUrl: process.env.SHOPIFY_APP_URL || "",
  authPathPrefix: "/auth",
  sessionStorage: new PrismaSessionStorage(prisma),
  distribution: AppDistribution.AppStore,
  // Billing via Shopify Billing API only (off-platform billing is not
  // allowed for App Store apps). Plans mirror Partner Dashboard App
  // Pricing: Starter $29 / Growth $49 / Scale $99, 14-day trial.
  billing: {
    Starter: { amount: 29, currencyCode: "USD", interval: BillingInterval.Every30Days, trialDays: 14 },
    Growth: { amount: 49, currencyCode: "USD", interval: BillingInterval.Every30Days, trialDays: 14 },
    Scale: { amount: 99, currencyCode: "USD", interval: BillingInterval.Every30Days, trialDays: 14 },
  },
  future: {
    unstable_newEmbeddedAuthStrategy: true,
    removeRest: true,
  },
  ...(process.env.SHOP_CUSTOM_DOMAIN
    ? { customShopDomains: [process.env.SHOP_CUSTOM_DOMAIN] }
    : {}),
});

export default shopify;
export const apiVersion = apiVersionValue;
export const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders;
export const authenticate = shopify.authenticate;
export const unauthenticated = shopify.unauthenticated;
export const login = shopify.login;
export const registerWebhooks = shopify.registerWebhooks;
export const sessionStorage = shopify.sessionStorage;
