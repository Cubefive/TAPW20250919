// src/components/TeamPoints.js

export default function TeamPoints() {
  const container = document.createElement('div');
  container.id = 'teamPointsSection';
  container.className = 'section';

  container.innerHTML = `
    <button class="toggle-btn">Toggle Team Points</button>
    <div class="section-content active">
      <h2>Team Points</h2>
      <button id="exportPointsBtn" class="btn">Export Team Points to Excel</button>
      <button id="importPointsBtn" class="btn">Import Team Points from Excel</button>
      <table id="pointsTable">
        <thead>
          <tr>
            <th>Team</th>
            <th>Points</th>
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

  // Add event listeners for export/import buttons as needed
  // e.g.,
  // container.querySelector('#exportPointsBtn').addEventListener('click', () => { ... });

  return container;
}