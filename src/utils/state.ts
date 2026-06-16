import type { Budget, Transaction } from '../models/schemas';

interface AppState {
  page: 'start' | 'main' | 'history';
  budget: Budget | null;
  transactions: Transaction[];
}

const state: AppState = {
  page: 'start',
  budget: null,
  transactions: [],
};

export function getState(): AppState {
  return state;
}

export function setPage(page: AppState['page']): void {
  state.page = page;
}

export function setBudget(budget: Budget): void {
  state.budget = budget;
}

export function setTransactions(transactions: Transaction[]): void {
  state.transactions = transactions;
}

export function addTransaction(transaction: Transaction): void {
  state.transactions = [transaction, ...state.transactions];
}

export function deleteTransaction(id: number): void {
  state.transactions = state.transactions.filter(transaction => transaction.id !== id);
}

export function resetState(): void {
  state.page = 'start';
  state.budget = null;
  state.transactions = [];
}
