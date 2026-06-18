export function renderPeriodSelect(): string {
  const today = new Date().toISOString().slice(0, 10);

  return `
    <input id="start-date" type="hidden" value="${today}" />

    <label class="mt-4 block">
      <span class="text-sm text-gray-500">
        На срок
      </span>

      <input
        id="end-date"
        class="mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        type="date"
      />
    </label>
  `;
}
