import { getAverageDailyExpenses } from '../services/budget-calculator';
import { getState } from '../utils/state';

export function renderHistoryPage(): string {
  const { budget, transactions } = getState();

  const averageExpenses = budget ? getAverageDailyExpenses(budget, transactions) : 0;

  return `
    <main class="min-h-screen bg-gray-50 p-4 sm:flex sm:justify-center sm:py-20">
      <section class="w-full max-w-[560px] bg-white sm:rounded-xl sm:border sm:border-gray-200 sm:p-6 sm:shadow">
        <h1 class="text-2xl font-semibold text-gray-900">
          История расходов
        </h1>

        <p class="mt-1 text-sm text-blue-500">
          Средние траты в день: ${averageExpenses} ₽
        </p>

        <div class="mt-5">
          ${
            transactions.length === 0
              ? '<p class="text-sm text-gray-500">История пока пустая</p>'
              : transactions
                  .map(
                    transaction => `
                      <div class="flex items-center justify-between border-b border-gray-400 py-2 last:border-b-0">
                        <span class="text-lg font-semibold text-gray-900">
                          ${transaction.amount}
                        </span>

                        <div class="flex items-center gap-3">
                          <span class="text-base text-gray-500">
                            ${new Date(transaction.date).toLocaleDateString('ru-RU', {
                              day: 'numeric',
                              month: 'long',
                            })}
                          </span>

                          <button
                            class="delete-transaction-button text-xl leading-none text-gray-500 transition hover:text-red-500"
                            data-id="${transaction.id}"
                            aria-label="Удалить транзакцию"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    `
                  )
                  .join('')
          }
        </div>

        <button
          id="go-main-button"
          class="fixed bottom-4 left-4 right-4 rounded-lg border border-blue-500 px-4 py-3 font-medium text-blue-500 transition hover:bg-blue-50 sm:static sm:mt-6 sm:w-full"
        >
          Вернуться
        </button>
      </section>
    </main>
  `;
}
