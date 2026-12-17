import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const ORDERS_PATH = path.join(DATA_DIR, 'orders.json');
const INQUIRIES_PATH = path.join(DATA_DIR, 'inquiries.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

async function readJsonFile(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return fallback;
    }
    throw err;
  }
}

async function writeJsonFile(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'cafex-api',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/catalog', async (_req, res) => {
  try {
    const store = await readJsonFile(STORE_PATH, { products: [], offers: [], reviews: [] });
    res.json(store);
  } catch (err) {
    console.error('Failed to read catalog:', err);
    res.status(500).json({ error: 'Unable to load café catalog.' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, phone, orderType, tableOrAddress, notes, items } = req.body ?? {};
    if (!customerName || typeof customerName !== 'string' || !customerName.trim()) {
      return res.status(400).json({ error: 'Customer name is required.' });
    }
    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return res.status(400).json({ error: 'A valid contact phone number is required.' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty.' });
    }

    const store = await readJsonFile(STORE_PATH, { products: [], offers: [] });
    const catalogMap = new Map();
    for (const p of store.products || []) {
      catalogMap.set(p.id, { id: p.id, name: p.name, price: Number(p.price), availability: p.availability });
    }
    for (const o of store.offers || []) {
      catalogMap.set(o.id, { id: o.id, name: o.title, price: Number(o.price), availability: 'Available' });
    }

    const verifiedItems = [];
    let subtotal = 0;

    for (const item of items) {
      const catalogItem = catalogMap.get(item.id);
      if (!catalogItem) {
        return res.status(400).json({ error: `Unknown menu item: ${item.id}` });
      }
      if (catalogItem.availability === 'Sold Out') {
        return res.status(400).json({ error: `${catalogItem.name} is currently sold out.` });
      }
      const quantity = Math.max(1, Math.min(25, Math.floor(Number(item.quantity) || 1)));
      const lineTotal = catalogItem.price * quantity;
      subtotal += lineTotal;
      verifiedItems.push({
        id: catalogItem.id,
        name: catalogItem.name,
        unitPrice: catalogItem.price,
        quantity,
        lineTotal,
      });
    }

    const taxes = Math.round(subtotal * 0.05);
    const total = subtotal + taxes;
    const orderCode = `CFX-${Date.now().toString(36).toUpperCase().slice(-5)}-${Math.floor(100 + Math.random() * 900)}`;

    const orderRecord = {
      orderCode,
      status: 'Received — Preparing Fresh',
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      orderType: orderType === 'delivery' ? 'Delivery' : orderType === 'dine-in' ? 'Dine-In' : 'Pickup',
      tableOrAddress: typeof tableOrAddress === 'string' ? tableOrAddress.trim() : '',
      notes: typeof notes === 'string' ? notes.trim() : '',
      items: verifiedItems,
      subtotal,
      taxes,
      total,
      currencySymbol: store.brand?.currencySymbol || '₹',
    };

    const existingOrders = await readJsonFile(ORDERS_PATH, []);
    existingOrders.unshift(orderRecord);
    await writeJsonFile(ORDERS_PATH, existingOrders.slice(0, 200));

    res.status(201).json(orderRecord);
  } catch (err) {
    console.error('Order creation failed:', err);
    res.status(500).json({ error: 'Unable to submit your order right now.' });
  }
});

app.get('/api/orders/:orderCode', async (req, res) => {
  try {
    const orders = await readJsonFile(ORDERS_PATH, []);
    const found = orders.find(
      (o) => o.orderCode.toLowerCase() === String(req.params.orderCode).trim().toLowerCase()
    );
    if (!found) {
      return res.status(404).json({ error: 'Order code not found.' });
    }
    res.json(found);
  } catch (err) {
    console.error('Order lookup failed:', err);
    res.status(500).json({ error: 'Unable to fetch order status.' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, guests, preferredTime, message } = req.body ?? {};
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Name is required.' });
    }
    if ((!email || !String(email).trim()) && (!phone || !String(phone).trim())) {
      return res.status(400).json({ error: 'Please provide an email or phone number.' });
    }
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a message or table request.' });
    }

    const inquiry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      email: typeof email === 'string' ? email.trim() : '',
      phone: typeof phone === 'string' ? phone.trim() : '',
      guests: Number(guests) || 2,
      preferredTime: typeof preferredTime === 'string' ? preferredTime.trim() : '',
      message: message.trim(),
    };

    const existing = await readJsonFile(INQUIRIES_PATH, []);
    existing.unshift(inquiry);
    await writeJsonFile(INQUIRIES_PATH, existing.slice(0, 200));

    res.status(201).json({
      success: true,
      id: inquiry.id,
      message: 'Thank you for reaching out to CAFEX. Our café team has logged your request.',
    });
  } catch (err) {
    console.error('Contact submission failed:', err);
    res.status(500).json({ error: 'Unable to submit inquiry.' });
  }
});

// Serve static production build when dist exists
try {
  await fs.access(DIST_DIR);
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} catch {
  // Dev mode: Vite handles frontend
}

app.listen(PORT, () => {
  console.log(`CAFEX API listening on http://localhost:${PORT}`);
});
