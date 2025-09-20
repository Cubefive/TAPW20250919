export function loadData(storageKey, defaultValue = []) {
  console.log('Loading data from localStorage...'); // Debug
  const stored = localStorage.getItem(storageKey);
  console.log('Raw localStorage data:', stored); // Debug
  try {
    const data = stored ? JSON.parse(stored) : defaultValue;
    console.log('Parsed data:', data); // Debug
    return data;
  } catch (err) {
    console.error('Error parsing localStorage data:', err);
    return defaultValue;
  }
}

export function saveData(storageKey, data) {
  console.log('Saving data to localStorage:', data); // Debug
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    console.log('Successfully saved to localStorage');
  } catch (err) {
    console.error('Error saving to localStorage:', err);
    alert('Failed to save data: ' + err.message);
  }
}