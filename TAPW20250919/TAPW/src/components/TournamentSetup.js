export function initTournamentSetup() {
  const container = document.createElement('div');
  container.id = 'setupSection';
  container.className = 'section';
  container.innerHTML = `
    <button class="toggle-btn">Toggle Tournament Setup</button>
    <div class="section-content active">
      <h2>Tournament Setup</h2>
      <form class="setup-form" onsubmit="return false;">
        <input type="number" id="numTablesInput" placeholder="Number of tables" min="1" />
        <input type="number" id="seatsPerTableInput" placeholder="Seats per table" min="1" />
        <button type="button" id="suggestSetupBtn" class="btn">Suggest Setup</button>
        <button type="button" id="printSetupBtn" class="btn">Print Setup Suggestion</button>
        <button type="button" id="exportSetupBtn" class="btn">Export Setup to Excel</button>
        <button type="button" id="importSetupBtn" class="btn">Import Setup from Excel</button>
        <button type="button" id="exportAllBtn" class="btn">Export All Data</button>
      </form>
      <p>Checked-in: <span id="checkedInPlayers3">0</span> players, <span id="checkedInTeams3">0</span> teams</p>
      <table id="setupTable">
        <thead>
          <tr>
            <th>Table</th>
            <th>Available Seats</th>
            <th>Distributed Teams</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  `;
  // Example toggle of section content visibility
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
  return container;
}