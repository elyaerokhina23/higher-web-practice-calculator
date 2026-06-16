import { renderDateInput } from './date-input';

export function renderPeriodSelect(): string {
  return `
    <div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
      ${renderDateInput('start-date', 'Дата начала периода')}
      ${renderDateInput('end-date', 'Дата окончания периода')}
    </div>
  `;
}
