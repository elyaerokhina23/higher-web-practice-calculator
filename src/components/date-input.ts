export function renderDateInput(id: string, label: string): string {
  return `
    <label class="block">
      <span class="text-sm text-gray-500">
        ${label}
      </span>

      <input
        id="${id}"
        class="mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        type="date"
      />
    </label>
  `;
}
