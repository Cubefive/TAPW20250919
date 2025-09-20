// src/components/SeatingCards.js

export default function SeatingCards() {
  const container = document.createElement('div');
  container.id = 'seatingCardsSection';
  container.className = 'section';

  container.innerHTML = `
    <button class="toggle-btn">Toggle Seating Cards</button>
    <div class="section-content active">
      <h2>Seating Cards</h2>
      <button id="generateSeatingCardsBtn" class="btn">Generate Seating Cards</button>
      <button id="deleteAllCardsBtn" class="btn">Delete All Cards</button>
      <button id="printAllCardsSequentialBtn" class="btn">Print All Cards (Sequential)</button>
      <div id="printContainer"></div>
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

  // Add event listeners for buttons if needed
  // e.g.,
  // container.querySelector('#generateSeatingCardsBtn').addEventListener('click', () => { ... });

  return container;
}