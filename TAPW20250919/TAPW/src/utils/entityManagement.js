export function addEntity(data, newItem, isDuplicate, generateId) {
  if (isDuplicate && isDuplicate(newItem)) {
    if (!confirm(`Spelaren "${newItem.firstName} ${newItem.lastName}" finns redan. Vill du lägga till ändå?`)) {
      console.log('User cancelled adding duplicate player');
      alert('Spelare inte tillagd.');
      return false;
    }
  }
  const id = generateId(data);
  data.push({ id, ...newItem });
  return true;
}

export function editEntity(data, id, updatedItem) {
  const index = data.findIndex(p => p.id === id);
  if (index === -1) {
    alert('Player not found');
    return false;
  }
  data[index] = { id, ...updatedItem };
  return true;
}

export function deleteEntity(data, id) {
  const index = data.findIndex(p => p.id === id);
  if (index === -1) {
    alert('Player not found');
    return false;
  }
  const removed = data.splice(index, 1)[0];
  alert(`Player ${removed.firstName} ${removed.lastName} deleted`);
  return true;
}

export function deleteAllEntities(data) {
  if (data.length === 0) {
    alert('No players to delete.');
    return;
  }
  if (confirm('Are you sure you want to delete ALL players? This action cannot be undone.')) {
    data.length = 0;
    alert('All players deleted.');
    return true;
  }
  return false;
}

export function filterEntities(data, searchTerm, fields) {
  if (!searchTerm) return data;
  const lowerTerm = searchTerm.toLowerCase();
  return data.filter(p => {
    const firstName = (p.firstName || '').toLowerCase();
    const lastName = (p.lastName || '').toLowerCase();
    const nickname = (p.nickname || '').toLowerCase();
    const team = (p.team || '').toLowerCase();
    return firstName.includes(lowerTerm) ||
      lastName.includes(lowerTerm) ||
      nickname.includes(lowerTerm) ||
      team.includes(lowerTerm);
  });
}