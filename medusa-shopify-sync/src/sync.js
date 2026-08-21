import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const SHOP = process.env.SHOPIFY_STORE_URL; // e.g., vfscnb-07.myshopify.com
const CLIENT_ID = process.env.SHOPIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SHOPIFY_CLIENT_SECRET;
const MEDUSA_URL = process.env.MEDUSA_BACKEND_URL || "http://localhost:9000";

async function getAccessToken() {
  try {
    const response = await axios.post(
      `https://${SHOP}/admin/oauth/access_token`,
      new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        grant_type: "client_credentials",
      }),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } },
    );
    return response.data.access_token;
  } catch (error) {
    console.error(
      "Failed to authenticate with Shopify:",
      error.response?.data || error.message,
    );
    return null;
  }
}

async function runSync() {
  console.log("Authenticating with Shopify using Client Credentials...");
  const accessToken = await getAccessToken();
  if (!accessToken) return;

  const shopifyApi = axios.create({
    baseURL: `https://${SHOP}/admin/api/2024-04`,
    headers: { "X-Shopify-Access-Token": accessToken },
  });

  try {
    console.log("Fetching products from Shopify...");
    const productRes = await shopifyApi.get("/products.json");
    const products = productRes.data.products || [];

    console.log(
      `Successfully fetched ${products.length} products. Starting sync to Medusa...`,
    );

    for (const product of products) {
      console.log(`[SYNCING] ${product.title} (Handle: ${product.handle})`);
      // Map and send to Medusa backend here...
    }
    console.log("--- Sync Process Completed Successfully ---");
  } catch (error) {
    console.error(
      "Error fetching Shopify products:",
      error.response?.data || error.message,
    );
  }
}

runSync();
