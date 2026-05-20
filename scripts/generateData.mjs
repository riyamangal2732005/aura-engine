import fs from 'fs';
import path from 'path';

const categories = ['Electronics', 'Apparel', 'Groceries', 'Home Goods', 'Toys'];
const products = Array.from({ length: 50000 }, (_, i) => ({
  id: `SKU-${1000 + i}`,
  name: `Product ${i + 1}`,
  category: categories[i % 5],
  stockLevel: Math.floor(Math.random() * 150),
  price: parseFloat((Math.random() * 1000 + 10).toFixed(2)),
}));

const dataDir = path.join(process.cwd(), 'src', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

fs.writeFileSync(path.join(dataDir, 'mockInventory.json'), JSON.stringify(products, null, 2));
console.log("✅ Success: 50,000 SKUs generated in src/data/mockInventory.json");