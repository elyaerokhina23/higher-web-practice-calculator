import { openDB } from 'idb';

import type { Budget, Transaction } from '../models/schemas';

const DB_NAME = 'BudgetDB';
const DB_VERSION = 1;

const BUDGET_STORE = 'budget';
const TRANSACTION_STORE = 'transactions';
const BUDGET_ID = 'current-budget';

const dbPromise = openDB(DB_NAME, DB_VERSION, {
  upgrade(db) {
    db.createObjectStore(BUDGET_STORE);
    const transactionStore = db.createObjectStore(TRANSACTION_STORE, {
      keyPath: 'id',
    });

    transactionStore.createIndex('date', 'date');
  },
});

export async function saveBudgetToDb(budget: Budget): Promise<void> {
  const db = await dbPromise;

  await db.put(BUDGET_STORE, budget, BUDGET_ID);
}

export async function getBudgetFromDb(): Promise<Budget | undefined> {
  const db = await dbPromise;

  return db.get(BUDGET_STORE, BUDGET_ID);
}

export async function saveTransactionToDb(transaction: Transaction): Promise<void> {
  const db = await dbPromise;

  await db.put(TRANSACTION_STORE, transaction);
}

export async function getTransactionsFromDb(): Promise<Transaction[]> {
  const db = await dbPromise;

  return db.getAll(TRANSACTION_STORE);
}

export async function deleteTransactionFromDb(id: number): Promise<void> {
  const db = await dbPromise;

  await db.delete(TRANSACTION_STORE, id);
}

export async function deleteBudgetFromDb(): Promise<void> {
  const db = await dbPromise;

  await db.delete(BUDGET_STORE, BUDGET_ID);
}

export async function clearTransactionsFromDb(): Promise<void> {
  const db = await dbPromise;

  await db.clear(TRANSACTION_STORE);
}
