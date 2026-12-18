const { Pool } = require("pg");

const previewOnly = process.env.VERCEL_ENV === "preview" && !process.env.NEXT_PUBLIC_API_BASE_URL;

const url = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : null;
if (url?.searchParams.get("sslmode") === "require") {
  url.searchParams.set("sslmode", "verify-full");
}
const pool = new Pool({
  connectionString: url?.href,
  max: 3,
  connectionTimeoutMillis: 8000,
});

// Only project public fields. A single statement reads one consistent snapshot
// without serializing visitors behind the checkout lock.
async function readCatalog() {
  if (previewOnly) {
    const { products, category, subcategory } = require("./db.json");
    return { products, categories: [...category], groups: subcategory };
  }
  const { rows } = await pool.query(`
    SELECT data->'products' AS products, data->'category' AS categories,
           data->'subcategory' AS groups
    FROM store_state WHERE id = 1
  `);
  if (!rows.length) throw new Error("Store not initialized");
  return rows[0];
}

module.exports = { pool, readCatalog, previewOnly };
