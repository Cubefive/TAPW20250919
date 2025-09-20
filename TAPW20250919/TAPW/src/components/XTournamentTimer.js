// src/components/TournamentTimer.js

export default function TournamentTimer() {
  const container = document.createElement('div');
  container.id = 'timerSection';
  container.className = 'section';

  container.innerHTML = `
    <button class="toggle-btn">Toggle Tournament Timer</button>
    <div class="section-content active">
      <h2>Tournament Timer</h2>
      <div class="timer-display">
        <div id="timerClock" class="timer-clock">20:00</div>
        <div id="currentLevel">Level: 1 | Blinds: 100/200 | Next: TBD/TBD</div>
      </div>
      <div class="timer-controls">
        <button id="startTimerBtn" class="btn">Start Timer</button>
        <button id="pauseTimerBtn" class="btn">Pause Timer</button>
        <button id="resetTimerBtn" class="btn">Reset Timer</button>
        <button id="toggleTimerBtn" class="btn">Enable/Disable Timer</button>
      </div>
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

  // Add event listeners for timer buttons here as needed
  // e.g.,
  // container.querySelector('#startTimerBtn').addEventListener('click', () => { ... });

  return container;
}