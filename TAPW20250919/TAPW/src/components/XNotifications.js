export default class Notifications {
  constructor(notificationSystem) {
    this.notificationSystem = notificationSystem;
  }

  mount(container) {
    this.container = document.createElement('div');
    this.container.id = 'notifications';
    container.appendChild(this.container);
    this.render();
  }

  render() {
    // TODO: Render notification messages here
    this.container.innerHTML = '<p>Notifications will appear here.</p>';
  }
}