const walletState = {
  connected: false,
  googleConnected: false,
  address: '',
  chain: 'Ethereum',
  balances: [
    { symbol: 'ETH', name: 'Ethereum', amount: 2.184, price: 3150, change: 2.4 },
    { symbol: 'USDC', name: 'USD Coin', amount: 3220, price: 1, change: 0.0 },
    { symbol: 'MATIC', name: 'Polygon', amount: 1420, price: 0.74, change: -1.1 },
    { symbol: 'ARB', name: 'Arbitrum', amount: 680, price: 1.18, change: 3.2 }
  ],
  activities: [
    ['Live', 'Wallet sync heartbeat', 'Ethereum', '+$18.42'],
    ['2m ago', 'USDC received', 'Polygon', '+$240.00'],
    ['9m ago', 'Swap ETH to ARB', 'Arbitrum', '-$86.20'],
    ['18m ago', 'Gas fee detected', 'Ethereum', '-$5.42']
  ]
};

const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const shortAddress = (address) => address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Not connected';
const walletTotal = () => walletState.balances.reduce((sum, asset) => sum + (asset.amount * asset.price), 0);

const screens = {
  overview: {
    title: 'Dashboard',
    empty: {
      icon: '◇',
      title: 'Your dashboard is waiting for data',
      body: 'Add your first transaction or connect a wallet to start seeing income, expenses, and insights.',
      action: 'Add transaction'
    },
    html: () => `
      <div class="connection-strip">
        <div><p class="muted">Account status</p><strong>${walletState.googleConnected ? 'Google linked' : 'Guest mode'}</strong></div>
        <div><p class="muted">Wallet monitor</p><strong>${walletState.connected ? shortAddress(walletState.address) : 'Not connected'}</strong></div>
        <button class="primary-btn" data-connect-wallet>${walletState.connected ? 'Refresh wallet' : 'Connect wallet'}</button>
      </div>
      <div class="demo-grid">
        <article class="demo-card"><p class="muted">Total net worth</p><strong>${fmt.format(7720 + walletTotal())}</strong><span class="positive">Live wallet included</span></article>
        <article class="demo-card"><p class="muted">Income this month</p><strong>$6,240</strong><span>Salary, DAO, staking</span></article>
        <article class="demo-card"><p class="muted">Financial runway</p><strong>5.8 mo</strong><span>Based on average spend</span></article>
      </div>
      <div class="table-card">
        <h3>Recent transactions</h3>
        <table>
          <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Account</th><th>Amount</th></tr></thead>
          <tbody>
            <tr><td>Apr 18</td><td>DAO Contributor Pay</td><td>Income</td><td>USDC Wallet</td><td class="positive">+$1,600</td></tr>
            <tr><td>Apr 17</td><td>Uniswap Swap</td><td>DeFi</td><td>ETH Wallet</td><td class="negative">-$420</td></tr>
            <tr><td>Apr 16</td><td>Apartment Rent</td><td>Housing</td><td>Bank</td><td class="negative">-$980</td></tr>
            <tr><td>Apr 15</td><td>Gas Fee</td><td>Gas fees</td><td>ETH Wallet</td><td class="negative">-$24</td></tr>
          </tbody>
        </table>
      </div>`
  },
  transactions: {
    title: 'Transactions',
    empty: { icon: '↧', title: 'No transactions yet', body: 'Start by adding your first income, expense, or wallet transaction.', action: 'Add transaction' },
    html: () => `
      <div class="table-card">
        <h3>All money movement</h3>
        <table>
          <thead><tr><th>Date</th><th>Description</th><th>Type</th><th>Category</th><th>Status</th><th>Amount</th></tr></thead>
          <tbody>
            <tr><td>Apr 18</td><td>Freelance invoice</td><td>Income</td><td>Freelance</td><td>Completed</td><td class="positive">+$900</td></tr>
            <tr><td>Apr 17</td><td>NFT mint</td><td>Expense</td><td>NFT purchase</td><td>Completed</td><td class="negative">-$180</td></tr>
            <tr><td>Apr 15</td><td>Wallet to exchange</td><td>Transfer</td><td>Transfer</td><td>Matched</td><td>$0</td></tr>
            <tr><td>Apr 13</td><td>Groceries</td><td>Expense</td><td>Food</td><td>Completed</td><td class="negative">-$72</td></tr>
          </tbody>
        </table>
      </div>`
  },
  wallets: {
    title: 'Wallets',
    empty: { icon: '◎', title: 'No wallets connected', body: 'Connect a wallet to track balances, gas fees, swaps, and Web3 spending.', action: 'Connect wallet' },
    html: () => walletMonitorHtml()
  },
  budgets: {
    title: 'Budgets',
    empty: { icon: '⌁', title: 'No budgets created', body: 'Budgets help you stay in control before spending gets out of hand.', action: 'Create budget' },
    html: () => `<div class="demo-grid"><article class="demo-card"><p class="muted">Food</p><strong>$420 / $600</strong><span class="positive">$180 left for 12 days</span></article><article class="demo-card"><p class="muted">Gas fees</p><strong>$124 / $160</strong><span>Alert at 90%</span></article><article class="demo-card"><p class="muted">DeFi</p><strong>$820 / $900</strong><span class="negative">Close to limit</span></article></div>`
  },
  insights: {
    title: 'Insights',
    empty: { icon: '✦', title: 'Not enough data for insights yet', body: 'Add more transactions so VaultWise can identify trends and opportunities.', action: 'Add transaction' },
    html: () => `<div class="demo-grid"><article class="demo-card"><p class="muted">Web3 cost alert</p><h3>Gas fees are eating into returns.</h3><p>You paid $124 in gas fees, equal to 8% of crypto inflows.</p></article><article class="demo-card"><p class="muted">Savings opportunity</p><h3>You could save $230 this month.</h3><p>Subscriptions, gas fees, and dining out increased vs average.</p></article><article class="demo-card"><p class="muted">Income volatility</p><h3>Income varies by 42%.</h3><p>Build a larger emergency fund because income is irregular.</p></article></div>`
  },
  goals: {
    title: 'Goals',
    empty: { icon: '◉', title: 'No financial goals yet', body: 'Create a goal so your dashboard can show how today\'s spending affects your future.', action: 'Create goal' },
    html: () => `<div class="demo-grid"><article class="demo-card"><p class="muted">Emergency Fund</p><strong>$3,200 / $10,000</strong><span>32% complete</span></article><article class="demo-card"><p class="muted">Monthly Savings</p><strong>$840</strong><span class="positive">Recommended contribution</span></article><article class="demo-card"><p class="muted">Crypto Risk Limit</p><strong>$500</strong><span>Max monthly speculative spend</span></article></div>`
  }
};

let currentScreen = 'overview';
let emptyMode = false;

const screenTitle = document.querySelector('#screenTitle');
const screenContent = document.querySelector('#screenContent');
const navItems = document.querySelectorAll('.nav-item');
const emptyStateBtn = document.querySelector('#emptyStateBtn');
const menuBtn = document.querySelector('#menuBtn');
const mobileNav = document.querySelector('#mobileNav');

function walletMonitorHtml() {
  const rows = walletState.balances.map((asset) => `
    <article class="asset-card">
      <div><span class="coin-badge">${asset.symbol.slice(0, 1)}</span><strong>${asset.symbol}</strong><p class="muted">${asset.name}</p></div>
      <div><strong>${fmt.format(asset.amount * asset.price)}</strong><span class="${asset.change >= 0 ? 'positive' : 'negative'}">${asset.change >= 0 ? '+' : ''}${asset.change}% live</span></div>
    </article>`).join('');
  const activityRows = walletState.activities.map(([time, desc, chain, amount]) => `<tr><td>${time}</td><td>${desc}</td><td>${chain}</td><td class="${amount.startsWith('+') ? 'positive' : 'negative'}">${amount}</td></tr>`).join('');
  return `
    <div class="wallet-hero-card">
      <div><p class="eyebrow">Realtime wallet monitor</p><h3>${walletState.connected ? shortAddress(walletState.address) : 'Connect extension wallet'}</h3><p class="muted">Auto-refreshes demo prices every few seconds. Real extension connection uses injected wallets like MetaMask, Rabby, or OKX.</p></div>
      <div class="live-orb"><span></span>Live</div>
      <button class="primary-btn" data-connect-wallet>${walletState.connected ? 'Sync now' : 'Connect wallet'}</button>
    </div>
    <div class="asset-grid">${rows}</div>
    <div class="table-card"><h3>Live wallet activity</h3><table><thead><tr><th>Time</th><th>Event</th><th>Network</th><th>Value</th></tr></thead><tbody>${activityRows}</tbody></table></div>`;
}

function renderScreen() {
  const screen = screens[currentScreen];
  screenTitle.textContent = screen.title;
  if (emptyMode) {
    screenContent.innerHTML = `<div class="empty-state"><div><div class="empty-icon">${screen.empty.icon}</div><h3>${screen.empty.title}</h3><p class="muted">${screen.empty.body}</p><button class="primary-btn" ${currentScreen === 'wallets' ? 'data-connect-wallet' : 'data-open-transaction'}>${screen.empty.action}</button></div></div>`;
  } else {
    screenContent.innerHTML = screen.html();
  }
  updateHeroWalletStats();
}

function updateHeroWalletStats() {
  const total = walletTotal();
  document.querySelector('#heroNetWorth').textContent = fmt.format(7720 + total);
  document.querySelector('#heroWalletValue').textContent = fmt.format(total);
  document.querySelector('#heroWalletMeta').textContent = walletState.connected ? `${shortAddress(walletState.address)} synced` : 'Demo assets';
  document.querySelector('#walletStatusPill').textContent = walletState.connected ? 'Wallet live' : 'Demo live';
}

async function connectWallet() {
  const message = document.querySelector('#authMessage');
  try {
    if (window.ethereum?.request) {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      walletState.address = accounts[0];
    } else {
      walletState.address = '0x82f4c2159bc93f827bbf01e6dd293b87359191a4';
      if (message) message.textContent = 'No extension detected, showing safe demo wallet data.';
    }
    walletState.connected = true;
    emptyMode = false;
    currentScreen = 'wallets';
    navItems.forEach((nav) => nav.classList.toggle('active', nav.dataset.screen === 'wallets'));
    closeModals();
    renderScreen();
  } catch (error) {
    if (message) message.textContent = 'Wallet connection was cancelled.';
  }
}

function connectGoogle() {
  walletState.googleConnected = true;
  const message = document.querySelector('#authMessage');
  if (message) message.textContent = 'Google account linked in prototype mode. Add OAuth client ID when backend is ready.';
  renderScreen();
}

function tickRealtimeWallet() {
  walletState.balances = walletState.balances.map((asset) => ({ ...asset, price: Math.max(0.01, asset.price * (1 + ((Math.random() - 0.48) / 160))) }));
  if (walletState.connected) {
    walletState.activities[0] = ['Live', 'Balance refresh', walletState.chain, `${Math.random() > 0.45 ? '+' : '-'}$${(Math.random() * 24 + 2).toFixed(2)}`];
  }
  renderScreen();
}

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    currentScreen = item.dataset.screen;
    emptyMode = false;
    navItems.forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
    renderScreen();
  });
});

emptyStateBtn.addEventListener('click', () => {
  emptyMode = !emptyMode;
  renderScreen();
});

menuBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav.addEventListener('click', () => mobileNav.classList.remove('open'));

function openModal(modal) {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModals() {
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
}

document.addEventListener('click', (event) => {
  if (event.target.matches('[data-open-auth]')) openModal(document.querySelector('#authModal'));
  if (event.target.matches('[data-open-transaction]')) openModal(document.querySelector('#transactionModal'));
  if (event.target.matches('[data-connect-wallet], #walletConnectBtn, #heroWalletConnect, #modalWalletConnect')) connectWallet();
  if (event.target.matches('#googleConnectBtn, #heroGoogleConnect, #modalGoogleConnect')) connectGoogle();
  if (event.target.matches('[data-close-modal]') || event.target.classList.contains('modal')) closeModals();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModals();
});

document.querySelector('#signupForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#authMessage').textContent = 'Account prototype created. Next step: onboarding goal selection.';
});

document.querySelector('#transactionForm').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#txMessage').textContent = 'Transaction saved in prototype mode.';
  emptyMode = false;
  renderScreen();
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
renderScreen();
setInterval(tickRealtimeWallet, 4500);
