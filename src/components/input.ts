interface InputOptions {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  inputMode?: string;
}

export function renderInput({
  id,
  label,
  type = 'text',
  placeholder = '',
  inputMode = 'text',
}: InputOptions): string {
  return `
    <label class="mt-4 block">
      <span class="text-sm text-gray-500">
        ${label}
      </span>

      <input
        id="${id}"
        class="mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-base text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        type="${type}"
        inputmode="${inputMode}"
        placeholder="${placeholder}"
      />
    </label>
  `;
}
