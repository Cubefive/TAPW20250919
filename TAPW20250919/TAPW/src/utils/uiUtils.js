export function renderTable(container, data, fields, renderRow, isEditMode) {
  const table = container.querySelector('table');
  if (!table) {
    console.error('Table element not found in container');
    return;
  }
  const tbody = table.querySelector('tbody');
  if (!tbody) {
    console.error('Table body not found');
    return;
  }
  tbody.innerHTML = data.map(item => renderRow(item, isEditMode)).join('');
  table.style.display = 'table';
}

export function updateDropdown(container, selector, options, placeholder = 'Select Option') {
  const select = container.querySelector(selector);
  if (!select) {
    console.error(`Dropdown element ${selector} not found`);
    return;
  }
  console.log(`Updating dropdown ${selector} with options:`, JSON.stringify(options, null, 2));
  select.innerHTML = `<option value="">${placeholder}</option>` + 
    options.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('');
}

export function toggleSection(container, contentSelector, buttonSelector, showText, hideText) {
  const content = container.querySelector(contentSelector);
  const button = container.querySelector(buttonSelector);
  if (!content || !button) {
    console.error('Content or button not found for toggling:', { contentSelector, buttonSelector });
    return;
  }
  const isHidden = content.style.display === 'none';
  content.style.display = isHidden ? 'block' : 'none';
  button.textContent = isHidden ? hideText : showText;
  button.classList.toggle('active', isHidden);
}