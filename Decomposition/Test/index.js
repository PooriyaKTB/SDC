const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const quotesPath = path.join(__dirname, 'quotes.json');

// Helper: read all quotes
function readQuotes() {
  const data = fs.readFileSync(quotesPath, 'utf-8');
  return JSON.parse(data);
}

// GET /quotes - return all quotes
app.get('/quotes', (req, res) => {
  const quotes = readQuotes();
  res.json(quotes);
});

// GET /random-quote - return one random quote
app.get('/random-quote', (req, res) => {
  const quotes = readQuotes();
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json(randomQuote);
});

// POST /quotes - add a new quote
app.post('/quotes', (req, res) => {
  const { author, quote } = req.body;

  if (!author || !quote) {
    return res.status(400).json({ error: 'Both author and quote are required.' });
  }

  const quotes = readQuotes();
  quotes.push({ author, quote });
  fs.writeFileSync(quotesPath, JSON.stringify(quotes, null, 2));
  res.status(201).json({ author, quote });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
