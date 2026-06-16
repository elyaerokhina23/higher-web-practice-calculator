import { BudgetSchema, TransactionSchema } from '../models/schemas';

export function validateBudgetForm(
  initialBalance: string,
  startDate: string,
  endDate: string
): string | null {
  const today = new Date().toISOString().slice(0, 10);

  if (!startDate) {
    return 'Выберите дату начала периода';
  }

  if (!endDate) {
    return 'Выберите дату окончания периода';
  }

  if (startDate > today) {
    return 'Дата начала не должна быть позже сегодняшнего дня';
  }

  if (endDate <= startDate) {
    return 'Дата окончания должна быть позже даты начала';
  }

  const result = BudgetSchema.safeParse({
    initialBalance: Number(initialBalance),
    startDate,
    endDate,
    createdAt: today,
  });

  if (!result.success) {
    return result.error.issues[0]?.message ?? 'Ошибка валидации';
  }

  return null;
}

export function validateTransactionForm(amount: string): string | null {
  const result = TransactionSchema.omit({ id: true }).safeParse({
    amount: Number(amount),
    type: 'expense',
    date: new Date().toISOString(),
  });

  if (!result.success) {
    return result.error.issues[0]?.message ?? 'Ошибка валидации';
  }

  return null;
}
