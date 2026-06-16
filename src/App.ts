import { renderHistoryPage } from './pages/history-page';
import { renderMainPage } from './pages/main-page';
import { renderStartPage } from './pages/start-page';
import {
  clearTransactionsFromDb,
  deleteBudgetFromDb,
  deleteTransactionFromDb,
  getBudgetFromDb,
  getTransactionsFromDb,
  saveBudgetToDb,
  saveTransactionToDb,
} from './utils/db';
import {
  addTransaction,
  deleteTransaction,
  getState,
  resetState,
  setBudget,
  setPage,
  setTransactions,
} from './utils/state';
import { validateBudgetForm, validateTransactionForm } from './utils/validation';

function renderPage(): void {
  const app = document.querySelector<HTMLDivElement>('#app');

  if (!app) {
    return;
  }

  const { page } = getState();

  if (page === 'start') {
    app.innerHTML = renderStartPage();
  }

  if (page === 'main') {
    app.innerHTML = renderMainPage();
  }

  if (page === 'history') {
    app.innerHTML = renderHistoryPage();
  }

  bindEvents();
}

function bindEvents(): void {
  const calculateButton = document.querySelector<HTMLButtonElement>('#calculate-button');

  calculateButton?.addEventListener('click', async () => {
    const balanceInput = document.querySelector<HTMLInputElement>('#initial-balance');
    const startDateInput = document.querySelector<HTMLInputElement>('#start-date');
    const endDateInput = document.querySelector<HTMLInputElement>('#end-date');
    const errorElement = document.querySelector<HTMLParagraphElement>('#start-page-error');

    const error = validateBudgetForm(
      balanceInput?.value ?? '',
      startDateInput?.value ?? '',
      endDateInput?.value ?? ''
    );

    if (errorElement) {
      errorElement.textContent = error ?? '';
    }

    if (error) {
      return;
    }

    const today = new Date().toISOString().slice(0, 10);

    const budget = {
      initialBalance: Number(balanceInput?.value ?? 0),
      startDate: startDateInput?.value ?? '',
      endDate: endDateInput?.value ?? '',
      createdAt: today,
    };

    await saveBudgetToDb(budget);
    setBudget(budget);

    setPage('main');
    renderPage();
  });

  const saveTransactionButton = document.querySelector<HTMLButtonElement>(
    '#save-transaction-button'
  );

  saveTransactionButton?.addEventListener('click', async () => {
    const amountInput = document.querySelector<HTMLInputElement>('#transaction-amount');
    const errorElement = document.querySelector<HTMLParagraphElement>('#transaction-error');

    const error = validateTransactionForm(amountInput?.value ?? '');

    if (errorElement) {
      errorElement.textContent = error ?? '';
    }

    if (error) {
      return;
    }

    const transaction = {
      id: Date.now(),
      amount: Number(amountInput?.value ?? 0),
      type: 'expense' as const,
      date: new Date().toISOString(),
    };

    await saveTransactionToDb(transaction);
    addTransaction(transaction);

    renderPage();
  });

  const goHistoryButtons = document.querySelectorAll<HTMLButtonElement>('.go-history-button');

  goHistoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      setPage('history');
      renderPage();
    });
  });

  const goMainButton = document.querySelector<HTMLButtonElement>('#go-main-button');

  goMainButton?.addEventListener('click', () => {
    setPage('main');
    renderPage();
  });

  const resetBudgetButton = document.querySelector<HTMLButtonElement>('#reset-budget-button');

  resetBudgetButton?.addEventListener('click', async () => {
    await deleteBudgetFromDb();
    await clearTransactionsFromDb();

    resetState();
    renderPage();
  });

  const deleteButtons = document.querySelectorAll<HTMLButtonElement>('.delete-transaction-button');

  deleteButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const id = Number(button.dataset.id);

      await deleteTransactionFromDb(id);
      deleteTransaction(id);

      renderPage();
    });
  });
}

async function loadInitialData(): Promise<void> {
  const budget = await getBudgetFromDb();
  const transactions = await getTransactionsFromDb();

  if (budget) {
    setBudget(budget);
    setPage('main');
  }

  setTransactions(transactions);
}

export async function initApp(): Promise<void> {
  await loadInitialData();
  renderPage();
}
