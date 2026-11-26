// Router hash dan pengikat kejadian: navigasi, filter transaksi,
// tambah/hapus transaksi, geser anggaran, dan setoran target tabungan.

import {
  state, addTransaction, removeTransaction, setBudgetLimit, contributeToGoal,
} from './data.js';
import {
  renderDashboard, renderTransactions, renderBudgets, renderGoals, renderInsights,
} from './views.js';

const app = document.getElementById('app');
const filter = { category: 'all', type: 'all', q: '' };

const PAGES = {
  dashboard: renderDashboard,
  transactions: renderTransactions,
  budgets: renderBudgets,
  goals: renderGoals,
  insights: renderInsights,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return PAGES[hash] ? hash : 'dashboard';
}

function render() {
  const route = currentRoute();
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  app.innerHTML = route === 'transactions'
    ? renderTransactions(filter)
    : PAGES[route]();
  bindPage(route);
  window.scrollTo(0, 0);
}

function bindPage(route) {
  if (route === 'transactions') bindTransactions();
  if (route === 'budgets') bindBudgets();
  if (route === 'goals') bindGoals();
}

function bindTransactions() {
  const form = document.getElementById('addForm');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!data.get('name') || !amount || amount < 1000) return;
    addTransaction({
      date: String(data.get('date')) || '2026-11-26',
      name: String(data.get('name')).trim(),
      category: String(data.get('category')),
      amount,
      income: data.get('kind') === 'in',
    });
    document.getElementById('addMsg').textContent = 'Tersimpan — total sudah diperbarui.';
    form.reset();
    document.getElementById('fDate').value = '2026-11-26';
    render();
  });

  document.getElementById('fltCat').addEventListener('change', (e) => {
    filter.category = e.target.value;
    render();
  });
  document.getElementById('fltType').addEventListener('change', (e) => {
    filter.type = e.target.value;
    render();
  });
  document.getElementById('fltQ').addEventListener('input', (e) => {
    filter.q = e.target.value;
    render();
  });
  app.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeTransaction(Number(btn.dataset.delete));
      render();
    });
  });
}

function bindBudgets() {
  app.querySelectorAll('[data-budget]').forEach((slider) => {
    slider.addEventListener('input', () => {
      setBudgetLimit(slider.dataset.budget, Number(slider.value));
      const label = slider.previousElementSibling;
      if (label) label.querySelector('strong').textContent =
        'Rp ' + new Intl.NumberFormat('id-ID').format(Number(slider.value));
    });
    slider.addEventListener('change', render);
  });
}

function bindGoals() {
  app.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      contributeToGoal(btn.dataset.goal, Number(btn.dataset.amount));
      render();
    });
  });
  app.querySelectorAll('[data-goal-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input');
      const amount = Number(input.value);
      if (amount >= 1000) {
        contributeToGoal(form.dataset.goalForm, amount);
        render();
      }
    });
  });
}

window.addEventListener('hashchange', render);
render();
