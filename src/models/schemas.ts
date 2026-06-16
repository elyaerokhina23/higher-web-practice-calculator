import { z } from 'zod';

export const BudgetSchema = z.object({
  initialBalance: z.number().positive('Баланс должен быть больше 0'),
  startDate: z.string(),
  endDate: z.string(),
  createdAt: z.string(),
});

export const TransactionSchema = z.object({
  id: z.number(),
  amount: z.number().positive('Сумма должна быть больше 0'),
  type: z.enum(['expense', 'income']),
  date: z.string(),
});

export type Budget = z.infer<typeof BudgetSchema>;
export type Transaction = z.infer<typeof TransactionSchema>;
