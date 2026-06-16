import { renderInput } from '../components/input';
import { renderPeriodSelect } from '../components/period-select';

export function renderStartPage(): string {
  return `
    <main class="min-h-screen bg-gray-50 p-4 sm:flex sm:items-center sm:justify-center">
      <section class="w-full max-w-[560px] bg-white sm:rounded-xl sm:border sm:border-gray-200 sm:p-8 sm:shadow">
        <h1 class="mb-5 text-3xl font-bold leading-tight text-gray-900">
          Начнём!
        </h1>

        ${renderInput({
          id: 'initial-balance',
          label: 'Укажите баланс',
          type: 'number',
          inputMode: 'numeric',
          placeholder: 'Стартовый баланс',
        })}

        ${renderPeriodSelect()}

        <p id="start-page-error" class="mt-4 text-sm text-red-500"></p>

        <button
          id="calculate-button"
          class="fixed bottom-4 left-4 right-4 rounded-lg bg-blue-500 px-4 py-3 font-medium text-white transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:static sm:mt-6 sm:w-full"
        >
          Рассчитать
        </button>
      </section>
    </main>
  `;
}
