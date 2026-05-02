const screens = {
  overview: {
    title: 'Dashboard',
    empty: {
      icon: '◇',
      title: 'Your dashboard is waiting for data',
      body: 'Add your first transaction or connect a wallet to start seeing income, expenses, and insights.',
      action: 'Add transaction'
    },
    html: `
      <div class="demo-grid">
        <article class="demo-card"><p class="muted">Total net worth</p><strong>$24,860</strong><span class="positive">+8.4% this month</span></article>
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
    html: `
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
    html: `
      <div class="demo-grid">
        <article class="demo-card"><p class="muted">Main ETH Wallet</p><strong>$12,480</strong><span>0x82f...91A4</span></article>
        <article class="demo-card"><p class="muted">USDC Savings</p><strong>$3,200</strong><span>Polygon network</span></article>
        <article class="demo-card"><p class="muted">Gas fees</p><strong>$124</strong><span class="negative">18% higher than last month</span></article>
      </div>
      <div class="table-card"><h3>Wallet activity</h3><p class="muted">VaultWise uses read-only access and cannot approve or move assets.</p></div>`
  },
  budgets: {
    title: 'Budgets',
    empty: { icon: '⌁', title: 'No budgets created', body: 'Budgets help you stay in control before spending gets out of hand.', action: 'Create budget' },
    html: `
      <div class="demo-grid">
        <article class="demo-card"><p class="muted">Food</p><strong>$420 / $600</strong><span class="positive">$180 left for 12 days</span></article>
        <article class="demo-card"><p class="muted">Gas fees</p><strong>$124 / $160</strong><span>Alert at 90%</span></article>
        <article class="demo-card"><p class="muted">DeFi</p><strong>$820 / $900</strong><span class="negative">Close to limit</span></article>
      </div>`
  },
  insights: {
    title: 'Insights',
    empty: { icon: '✦', title: 'Not enough data for insights yet', body: 'Add more transactions so VaultWise can identify trends and opportunities.', action: 'Add transaction' },
    html: `
      <div class="demo-grid">
        <article class="demo-card"><p class="muted">Web3 cost alert</p><h3>Gas fees are eating into returns.</h3><p>You paid $124 in gas fees, equal to 8% of crypto inflows.</p></article>
        <article class="demo-card"><p class="muted">Savings opportunity</p><h3>You could save $230 this month.</h3><p>Subscriptions, gas fees, and dining out increased vs average.</p></article>
        <article class="demo-card"><p class="muted">Income volatility</p><h3>Income varies by 42%.</h3><p>Build a larger emergency fund because income is irregular.</p></article>
      </div>`
  },
  goals: {
    title: 'Goals',
    empty: { icon: '◉', title: 'No financial goals yet', body: 'Create a goal so your dashboard can show how today\'s spending affects your future.', action: 'Create goal' },
    html: `
      <div class="demo-grid">
        <article class="demo-card"><p class="muted">Emergency Fund</p><strong>$3,200 / $10,000</strong><span>32% complete</span></article>
        <article class="demo-card"><p class="muted">Monthly Savings</p><strong>$840</strong><span class="positive">Recommended contribution</span></article>
        <article class="demo-card"><p class="muted">Crypto Risk Limit</p><strong>$500</strong><span>Max monthly speculative spend</span></article>
      </div>`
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

function renderScreen() {
  const screen = screens[currentScreen];
  screenTitle.textContent = screen.title;
  if (emptyMode) {
    screenContent.innerHTML = `
      <div class="empty-state">
        <div>
          <div class="empty-icon">${screen.empty.icon}</div>
          <h3>${screen.empty.title}</h3>
          <p class="muted">${screen.empty.body}</p>
          <button class="primary-btn" data-open-transaction>${screen.empty.action}</button>
        </div>
      </div>`;
  } else {
    screenContent.innerHTML = screen.html;
  }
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
