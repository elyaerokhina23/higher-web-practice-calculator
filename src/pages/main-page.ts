import {
  getAverageDailyExpenses,
  getDailyBudget,
  getRemainingDays,
  getTodayBalance,
  getTotalBalance,
} from '../services/budget-calculator';
import { getState } from '../utils/state';

export function renderMainPage(): string {
  const { budget, transactions } = getState();

  if (!budget) {
    return `
      <main class="min-h-screen bg-white p-4 sm:bg-gray-50">
        <section class="mx-auto max-w-[560px]">
          <p class="text-gray-900">Бюджет не найден</p>
        </section>
      </main>
    `;
  }

  const totalBalance = getTotalBalance(budget, transactions);
  const dailyBudget = getDailyBudget(budget, transactions);
  const todayBalance = getTodayBalance(budget, transactions);
  const remainingDays = getRemainingDays(budget.endDate);
  const averageExpenses = getAverageDailyExpenses(budget, transactions);
  const latestTransactions = transactions.slice(0, 3);

  return `
    <main class="min-h-screen bg-white p-4 sm:flex sm:justify-center sm:bg-gray-50 sm:py-20">
      <section class="w-full max-w-[560px] space-y-6 sm:space-y-3">

        <div class="bg-white sm:rounded-xl sm:border sm:border-gray-200 sm:p-6 sm:shadow">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-base text-gray-500">Общий баланс</p>

              <p class="mt-1 text-3xl font-bold text-gray-900">
                ${totalBalance} ₽
                <span class="text-base font-normal text-gray-500">
                  на ${remainingDays} дней
                </span>
              </p>
            </div>

            <p class="text-base font-medium text-blue-500">
              ${dailyBudget} ₽ в день
            </p>
          </div>

          <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-1">
            <button
              id="reset-budget-button"
              class="rounded-lg border border-blue-500 px-4 py-3 font-medium text-blue-500 transition hover:bg-blue-50"
            >
              Изменить
            </button>

            <button
              class="go-history-button rounded-lg border border-blue-500 px-4 py-3 font-medium text-blue-500 transition hover:bg-blue-50 sm:hidden"
            >
              История расходов
            </button>
          </div>
        </div>

        <div class="bg-white sm:rounded-xl sm:border sm:border-gray-200 sm:p-6 sm:shadow">
          <p class="text-lg text-gray-500">На сегодня доступно</p>

          <p class="mt-1 text-3xl font-bold">
            <span class="text-emerald-500">${todayBalance} ₽</span>
            <span class="text-gray-500">/ ${dailyBudget}</span>
          </p>

          <p class="mt-3 text-sm text-gray-900">
            🎉 Отлично справились — сегодня вы в пределах лимита!
          </p>

          <label class="mt-4 block">
            <span class="text-sm text-gray-500">Введите трату</span>

            <input
              id="transaction-amount"
              class="mt-2 w-full rounded-lg border border-gray-200 px-3 py-3 text-base text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              type="number"
              inputmode="numeric"
              placeholder="0 ₽"
            />
          </label>

          <p id="transaction-error" class="mt-3 text-sm text-red-500"></p>

          <button
            id="save-transaction-button"
            class="mt-4 w-full rounded-lg bg-blue-500 px-4 py-3 font-medium text-white transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            Сохранить
          </button>
        </div>

        <div class="hidden rounded-xl border border-gray-200 bg-white p-6 shadow sm:block">
          <h2 class="text-2xl font-semibold text-gray-500">
            История расходов
          </h2>

          <p class="mt-1 text-sm text-blue-500">
            Средние траты в день: ${averageExpenses} ₽
          </p>

          <div class="mt-4">
            ${
              latestTransactions.length === 0
                ? '<p class="text-sm text-gray-500">История пока пустая</p>'
                : latestTransactions
                    .map(
                      transaction => `
                        <div class="flex justify-between border-b border-gray-400 py-1 last:border-b-0">
                          <span class="text-lg font-semibold text-gray-900">
                            ${transaction.amount} ₽
                          </span>

                          <span class="text-base text-gray-500">
                            ${new Date(transaction.date).toLocaleDateString('ru-RU', {
                              day: 'numeric',
                              month: 'long',
                            })}
                          </span>
                        </div>
                      `
                    )
                    .join('')
            }
          </div>

          <button
            class="go-history-button mt-6 w-full rounded-lg border border-blue-500 px-4 py-3 font-medium text-blue-500 transition hover:bg-blue-50"
          >
            Смотреть всю историю
          </button>
        </div>
      </section>
    </main>
  `;
}
