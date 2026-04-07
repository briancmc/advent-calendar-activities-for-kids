import express from 'express';
import fs from 'fs';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = 4000;
const FILE = './opened.txt';

app.use(cors());
app.use(bodyParser.json());

// Ensure file exists
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, '');
}

// Get opened entries
app.get('/opened', (req, res) => {
  const data = fs.readFileSync(FILE, 'utf-8');
  const entries = data
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const [index, message] = line.split('|');
      return { index: Number(index), message };
    });
  res.json(entries);
});

// Mark a box as opened
app.post('/opened', (req, res) => {
  const { index, message } = req.body;
  const data = fs.readFileSync(FILE, 'utf-8');
  const lines = data.split('\n').map(l => l.trim()).filter(Boolean);

  const already = lines.some(line => Number(line.split('|')[0]) === index);
  if (!already) {
    fs.appendFileSync(FILE, `${index}|${message}\n`);
    lines.push(`${index}|${message}`);
  }

  const entries = lines.map(line => {
    const [i, msg] = line.split('|');
    return { index: Number(i), message: msg };
  });
  res.json(entries);
});

// Reset all boxes
app.post('/reset', (req, res) => {
  fs.writeFileSync(FILE, '');
  res.json([]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
