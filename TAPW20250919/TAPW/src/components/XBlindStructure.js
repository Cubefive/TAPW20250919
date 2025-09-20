// src/components/BlindStructure.js

export default function BlindStructure() {
  const container = document.createElement('div');
  container.id = 'blindStructureSection';
  container.className = 'section';

  container.innerHTML = `
    <button class="toggle-btn">Toggle Blind Structure</button>
    <div class="section-content active">
      <h2>Blind Structure</h2>
      <input type="number" id="smallBlindInput" placeholder="Small Blind" min="1" />
      <input type="number" id="bigBlindInput" placeholder="Big Blind" min="1" />
      <button id="addBlindLevelBtn" class="btn">Add Blind Level</button>
      <button id="exportBlindsBtn" class="btn">Export Blinds to Excel</button>
      <button id="importBlindsBtn" class="btn">Import Blinds from Excel</button>
      <table id="blindTable">
        <thead>
          <tr>
            <th>Level</th>
            <th>Small Blind</th>
            <th>Big Blind</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  `;

  const toggleBtn = container.querySelector('.toggle-btn');
  const sectionContent = container.querySelector('.section-content');

  toggleBtn.addEventListener('click', () => {
    const isActive = sectionContent.classList.contains('active');
    if (isActive) {
      sectionContent.classList.remove('active');
      sectionContent.style.display = 'none';
    } else {
      sectionContent.classList.add('active');
      sectionContent.style.display = 'block';
    }
  });

  // Add event listeners for buttons here if needed
  // e.g.,
  // container.querySelector('#addBlindLevelBtn').addEventListener('click', () => { ... });

  return container;
}