import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Health check
app.get("/", (req, res) => {
  res.json({ status: "Inventory API running" });
});

// GET products
app.get("/products", async (req, res) => {
  const { data, error } = await supabase
    .from("products")
    .select("*");

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// ADD product
app.post("/products", async (req, res) => {
  const { name, sku, min_stock } = req.body;

  if (!name || !sku) {
    return res.status(400).json({ error: "Name and SKU required" });
  }

  const { data, error } = await supabase
    .from("products")
    .insert([{ name, sku, min_stock }])
    .select()
    .single();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Inventory backend is RUNNING");
  console.log(`Listening on port ${PORT}`);
});

