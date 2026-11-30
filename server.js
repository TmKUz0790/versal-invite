const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// SEATS="kod1:1,kod2:2,..." (Railway o'zgaruvchisi) yoki lokal seats.local.txt
const raw = process.env.SEATS ||
  (fs.existsSync(path.join(__dirname, 'seats.local.txt')) ? fs.readFileSync(path.join(__dirname, 'seats.local.txt'), 'utf8') : '');
const SEATS = new Map(raw.split(/[,\s]+/).filter(Boolean).map(p => {
  const [k, n] = p.split(':');
  return [k, Number(n)];
}));

app.get('/api/seat', (req, res) => {
  res.set('Cache-Control', 'no-store');
  const n = SEATS.get(String(req.query.k || ''));
  if (!n) return res.status(404).json({});
  res.json({ stol: n });
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}, ${SEATS.size} seat codes`);
});
