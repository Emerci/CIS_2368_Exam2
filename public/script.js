document.getElementById('loadBtn').addEventListener('click', async () => {
  const loadBtn = document.getElementById('loadBtn');
  const spinner = document.getElementById('spinner');
  const errorMsg = document.getElementById('errorMsg');
  const results = document.getElementById('results');

  errorMsg.classList.add('d-none');
  results.innerHTML = '';
  spinner.classList.remove('d-none');
  loadBtn.disabled = true;

  try {
    const response = await fetch('/api/portfolio');
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Something went wrong.');
    }

    renderPortfolio(data.portfolio);
  } catch (err) {
    errorMsg.textContent = err.message || 'Failed to load marketa data. Please try again.';
    errorMsg.classList.remove('d-none');
  } finally {
    spinner.classList.add('d-none');
    loadBtn.disabled = false;
  }
});

function renderPortfolio(portfolio) {
  const results = document.getElementById('results');

  portfolio.forEach((coin) => {
    const isPositive = coin.priceChangePct >= 0;
    const changeClass = isPositive ? 'text-success' : 'text-danger';
    const changeSign = isPositive ? '+' : '';

    const priceFormatted = coin.currentPrice.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    const card = document.createElement('div');
    card.className = 'col-12 col-md-4';
    card.innerHTML = `
      <div class="card shadow-sm h-100">
        <div class="card-body">
          <h5 class="card-title">${coin.name} (${coin.symbol})</h5>
          <p class="card-text mb-1">1 ${coin.symbol} = $${priceFormatted} USD</p>
          <p class="card-text mb-1">
            24h Change:
            <span class="${changeClass} fw-bold">${changeSign}${coin.priceChangePct.toFixed(2)}%</span>
          </p>
          <p class="card-text">
            $1,000 buys: <strong>${coin.unitsFor1000} ${coin.symbol}</strong>
          </p>
        </div>
      </div>
    `;
    results.appendChild(card);
  });
}
