//references from in class examples and especially references homework 3
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to fetch the top 50 coins from CoinGecko from exam guidelines
const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1';

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/api/portfolio', async (req, res) => {
  try {
    const response = await axios.get(COINGECKO_URL);
    const coins = response.data;

    const selected = pickRandomCoins(coins, 3);

    // name, symbol, price, 24h change, and how many units you could buy for $1000
    const portfolio = selected.map((coin) => ({
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      currentPrice: coin.current_price,
      priceChangePct: coin.price_change_percentage_24h,
      unitsFor1000: Number((1000 / coin.current_price).toFixed(6))
    }));

    res.json({ success: true, portfolio });
  } catch (err) {
    console.error('CoinGecko request failed:', err.message);
    res.status(500).json({ success: false, message: 'Failed to load market data. Please try again.' });
  }
});

// Function to pick n random coins from the array
function pickRandomCoins(arr, n) {
  const copy = [...arr];
  const result = [];
  for (let i = 0; i < n && copy.length > 0; i++) {
    const randomIndex = Math.floor(Math.random() * copy.length);
    result.push(copy[randomIndex]);
    copy.splice(randomIndex, 1);
  }
  return result;
}

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Crypto Portfolio Calculator running on http://localhost:${PORT}`);
});
