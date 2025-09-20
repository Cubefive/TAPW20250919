import { generateUUIDv4 } from '../utils/uuidUtils.js';
import { initPlayerManagement } from './PlayerManagement.js';
import { initTeamManagement } from './TeamManagement.js';
import { initBlindStructure } from './BlindStructure.js';
import { initPlayerCheckIn } from './PlayerCheckIn.js';
import { initSeatingCards } from './SeatingCards.js';
import { initTeamPoints } from './TeamPoints.js';
import { initTournamentTimer } from './TournamentTimer.js';
import { initNotificationsSection } from './NotificationsSection.js';
import { initMainContent } from './MainContent.js';
import { initNotifications } from './Notifications.js';
import { initLogin } from './Login.js';
import { getPlayerDatabase, getTeamDatabase } from '../utils/database.js';

export default class App {
  constructor(store, notificationSystem) {
    this.store = store;
    this.notificationSystem = notificationSystem;
  }

  mount(container) {
    console.log('App mounting, container:', container);
    container.innerHTML = `
      <h1>Welcome to Poker Team Tournament Manager</h1>
      <p>Your unique session ID: ${generateUUIDv4()}</p>
      <div id="appSections"></div>
    `;
    const appSections = container.querySelector('#appSections');
    if (!appSections) {
      console.error('appSections (#appSections) not found');
      return;
    }

    // Create main content container
    const mainContent = initMainContent();
    if (!(mainContent instanceof HTMLElement)) {
      console.error('MainContent did not return a valid HTMLElement:', mainContent);
      return;
    }
    appSections.appendChild(mainContent);

    // Initialize and mount TeamManagement component
    const teamManagementComponent = initTeamManagement(mainContent);
    if (teamManagementComponent instanceof HTMLElement) {
      mainContent.appendChild(teamManagementComponent);
      teamManagementComponent.style.display = 'block';
      console.log('TeamManagement appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('TeamManagement did not return a valid HTMLElement:', teamManagementComponent);
    }

    // Initialize and mount PlayerManagement component
    const playerManagementComponent = initPlayerManagement(mainContent);
    if (playerManagementComponent instanceof HTMLElement) {
      mainContent.appendChild(playerManagementComponent);
      playerManagementComponent.style.display = 'block';
      console.log('PlayerManagement appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('PlayerManagement did not return a valid HTMLElement:', playerManagementComponent);
    }

    // Append other components
    const blindStructureComponent = initBlindStructure(mainContent);
    if (blindStructureComponent instanceof HTMLElement) {
      mainContent.appendChild(blindStructureComponent);
      console.log('BlindStructure appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('BlindStructure did not return a valid HTMLElement:', blindStructureComponent);
    }

    const playerCheckInComponent = initPlayerCheckIn(mainContent);
    if (playerCheckInComponent instanceof HTMLElement) {
      mainContent.appendChild(playerCheckInComponent);
      console.log('PlayerCheckIn appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('PlayerCheckIn did not return a valid HTMLElement:', playerCheckInComponent);
    }

    const seatingCardsComponent = initSeatingCards(mainContent);
    if (seatingCardsComponent instanceof HTMLElement) {
      mainContent.appendChild(seatingCardsComponent);
      console.log('SeatingCards appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('SeatingCards did not return a valid HTMLElement:', seatingCardsComponent);
    }

    const teamPointsComponent = initTeamPoints(mainContent);
    if (teamPointsComponent instanceof HTMLElement) {
      mainContent.appendChild(teamPointsComponent);
      console.log('TeamPoints appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('TeamPoints did not return a valid HTMLElement:', teamPointsComponent);
    }

    const tournamentTimerComponent = initTournamentTimer(mainContent);
    if (tournamentTimerComponent instanceof HTMLElement) {
      mainContent.appendChild(tournamentTimerComponent);
      console.log('TournamentTimer appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('TournamentTimer did not return a valid HTMLElement:', tournamentTimerComponent);
    }

    const notificationsSectionComponent = initNotificationsSection(mainContent);
    if (notificationsSectionComponent instanceof HTMLElement) {
      mainContent.appendChild(notificationsSectionComponent);
      console.log('NotificationsSection appended to mainContent:', mainContent.innerHTML);
    } else {
      console.error('NotificationsSection did not return a valid HTMLElement:', notificationsSectionComponent);
    }

    // Create a container div for Notifications and mount inside it
    const notificationsContainer = document.createElement('div');
    document.body.appendChild(notificationsContainer);
    const notifications = initNotifications(this.notificationSystem);
    notifications.mount(notificationsContainer);
    console.log('Notifications mounted:', notificationsContainer.innerHTML);
  }

  initLogin(container) {
    const loginComponent = initLogin(() => this.mount(container));
    if (loginComponent instanceof HTMLElement) {
      container.appendChild(loginComponent);
      console.log('Login appended to container:', container.innerHTML);
    } else {
      console.error('Login did not return a valid HTMLElement:', loginComponent);
    }
  }
}