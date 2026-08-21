# Shopify to Medusa Sync Project

This project provides a robust solution for synchronizing products from a Shopify store to a MedusaJS backend. It features an automated authentication flow using Shopify's modern OAuth Client Credentials grant and a mapping engine to ensure product details, variants, prices, and inventory are correctly migrated.

## Project Structure
- `sync.js`: The main synchronization script.
- `medusa-store/`: The MedusaJS backend instance.
- `.env`: Configuration file for API credentials.

## Prerequisites
- Node.js (v20+ recommended)
- PostgreSQL (for MedusaJS backend)- I have ignored it for this
- Shopify Partner/Dev account with an app configured

## Setup Instructions

### 1. Configure Environment Variables
Create a `.env` file in the root directory with the following variables:

```env
SHOPIFY_STORE_URL=your-store.myshopify.com
SHOPIFY_CLIENT_ID=your_client_id_from_dev_dashboard
SHOPIFY_CLIENT_SECRET=your_client_secret_from_dev_dashboard
MEDUSA_BACKEND_URL=http://localhost:9000