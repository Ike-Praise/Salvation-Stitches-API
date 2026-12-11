const express = require('express');
const app = express();
app.use(express.json());
const port = 3100;

let products = [
  { id: 1, name: "Velvet Rose Crochet Scrunchie", price: 5.99, inStock: true, category: "Scrunchies", color: "Crimson", size: "One Size" },
  { id: 2, name: "Granny Square Halter Top", price: 24.99, inStock: true, category: "Tops", color: "Cream & Mustard", size: "S" },
  { id: 3, name: "Sunburst Beach Crochet Shorts", price: 29.99, inStock: true, category: "Shorts", color: "Sky Blue", size: "M" },
  { id: 4, name: "Flared Open-Knit Crochet Trousers", price: 44.99, inStock: false, category: "Trousers", color: "Ivory", size: "L" },
  { id: 5, name: "Daisy Tote Crochet Bag", price: 27.50, inStock: true, category: "Bags", color: "Natural & White", size: "Medium" },
  { id: 6, name: "Chunky Pastel Scrunchie", price: 4.99, inStock: true, category: "Scrunchies", color: "Lavender", size: "One Size" },
  { id: 7, name: "Ribbed Off-Shoulder Crochet Top", price: 26.00, inStock: true, category: "Tops", color: "Sage Green", size: "M" },
  { id: 8, name: "High-Waist Striped Crochet Shorts", price: 31.99, inStock: true, category: "Shorts", color: "Coral & White", size: "S" },
  { id: 9, name: "Boho Wide-Leg Crochet Trousers", price: 48.00, inStock: true, category: "Trousers", color: "Terracotta", size: "M" },
  { id: 10, name: "Checkered Bucket Hat", price: 18.99, inStock: true, category: "Hats", color: "Black & Cream", size: "One Size" },
  { id: 11, name: "Sunflower Maxi Crochet Dress", price: 54.99, inStock: false, category: "Dresses", color: "Golden Yellow", size: "L" },
  { id: 12, name: "Mini Crossbody Raffia Bag", price: 22.99, inStock: true, category: "Bags", color: "Tan", size: "Small" },
  { id: 13, name: "Oversized Ruffle Crochet Scrunchie", price: 6.50, inStock: true, category: "Scrunchies", color: "Blush Pink", size: "One Size" },
  { id: 14, name: "Butterfly Mesh Crop Top", price: 23.50, inStock: true, category: "Tops", color: "Lilac", size: "XS" },
  { id: 15, name: "Drawstring Lounge Crochet Shorts", price: 28.00, inStock: false, category: "Shorts", color: "Oatmeal", size: "L" },
  { id: 16, name: "Patchwork Cargo Crochet Trousers", price: 52.00, inStock: true, category: "Trousers", color: "Olive & Brown", size: "XL" },
  { id: 17, name: "Ruffled Sun Brim Crochet Hat", price: 21.00, inStock: true, category: "Hats", color: "Sand", size: "One Size" },
  { id: 18, name: "Backless Summer Mini Crochet Dress", price: 42.99, inStock: true, category: "Dresses", color: "Turquoise", size: "S" },
  { id: 19, name: "Drawstring Pouch Wristlet Bag", price: 16.99, inStock: true, category: "Bags", color: "Navy", size: "Small" },
  { id: 20, name: "Two-Tone Scalloped Crochet Scrunchie", price: 5.50, inStock: true, category: "Scrunchies", color: "Mint & White", size: "One Size" }
];
let nextId = 21;

// Create product
app.post('/products', (req, res) => {
  const { name, price, inStock, category, color, size } = req.body;

  if (!name || price === undefined || !category) {
    return res.status(400).json({ error: 'Name, price, and category are required' });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ error: 'Price must be a valid non-negative number' });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    price: numericPrice,
    inStock: inStock !== undefined ? Boolean(inStock) : true,
    category: String(category).trim(),
    color: color ? String(color).trim() : 'Unspecified',
    size: size ? String(size).trim() : 'One Size',
  };

  products.push(newProduct);
  return res.status(201).json({
    message: 'Product created successfully',
    data: newProduct,
  });
});

// Get all products
app.get('/products', (req, res) => {
  return res.status(200).json({
    count: products.length,
    data: products,
  });
});

// Get product by ID
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  return res.status(200).json({ data: product });
});

// Update product by ID
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const { name, price, inStock, category, color, size } = req.body;
  const existing = products[index];

  if (name !== undefined) existing.name = String(name).trim();
  if (price !== undefined) {
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ error: 'Price must be a valid non-negative number' });
    }
    existing.price = numericPrice;
  }
  if (inStock !== undefined) existing.inStock = Boolean(inStock);
  if (category !== undefined) existing.category = String(category).trim();
  if (color !== undefined) existing.color = String(color).trim();
  if (size !== undefined) existing.size = String(size).trim();

  products[index] = existing;

  return res.status(200).json({
    message: 'Product updated successfully',
    data: existing,
  });
});

// Delete product by ID
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const [deletedProduct] = products.splice(index, 1);

  return res.status(200).json({
    message: 'Product deleted successfully',
    data: deletedProduct,
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});