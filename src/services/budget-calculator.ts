import { differenceInCalendarDays, isToday } from 'date-fns';

import type { Budget, Transaction } from '../models/schemas';

export function getTotalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function getTotalIncome(transactions: Transaction[]): number {
  return transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function getTotalBalance(budget: Budget, transactions: Transaction[]): number {
  return budget.initialBalance + getTotalIncome(transactions) - getTotalExpenses(transactions);
}

export function getRemainingDays(endDate: string): number {
  const days = differenceInCalendarDays(new Date(endDate), new Date());

  return Math.max(days, 0);
}

export function getDailyBudget(budget: Budget, transactions: Transaction[]): number {
  const totalBalance = getTotalBalance(budget, transactions);
  const remainingDays = getRemainingDays(budget.endDate);

  if (remainingDays === 0) {
    return totalBalance;
  }

  return Math.floor(totalBalance / remainingDays);
}

export function getTodayExpenses(transactions: Transaction[]): number {
  return transactions
    .filter(transaction => isToday(new Date(transaction.date)))
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function getTodayBalance(budget: Budget, transactions: Transaction[]): number {
  return getDailyBudget(budget, transactions) - getTodayExpenses(transactions);
}

export function getAverageDailyExpenses(budget: Budget, transactions: Transaction[]): number {
  const totalExpenses = getTotalExpenses(transactions);
  const daysPassed = differenceInCalendarDays(new Date(), new Date(budget.startDate)) + 1;

  return Math.floor(totalExpenses / Math.max(daysPassed, 1));
}
