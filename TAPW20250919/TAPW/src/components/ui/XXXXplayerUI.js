import { updateDropdown, renderTable } from '../utils/uiUtils.js';
     import { isValidUUID } from '../utils/uuidUtils.js';

     export function refreshPlayerTable(container, playerDatabase, teamDatabase) {
       console.log('Player table rendered:', playerDatabase);
       const tbody = container.querySelector('#playerDatabaseTable tbody');
       if (!tbody) {
         console.error('Player table body not found');
         return;
       }
       const fields = [
         { key: 'name', label: 'Name' },
         { key: 'nickname', label: 'Nickname' },
         { key: 'teamId', label: 'Team', transform: (teamId) => {
           const team = teamDatabase.find(t => t.id === teamId);
           return team ? team.name : 'No Team';
         }},
         { key: 'isCaptain', label: 'Captain', transform: (isCaptain) => isCaptain ? 'Yes' : 'No' }
       ];
       renderTable(container, playerDatabase, fields, (player, isEditMode) => {
         if (!isValidUUID(player.id)) {
           console.warn('Invalid player ID:', player.id);
           return '';
         }
         const team = teamDatabase.find(t => t.id === player.teamId);
         return `
           <tr data-player-id="${player.id}">
             <td>${player.name.split(' ')[0] || ''}</td>
             <td>${player.name.split(' ').slice(1).join(' ') || ''}</td>
             <td>${player.nickname || ''}</td>
             <td>${team ? team.name : 'No Team'}</td>
             <td>${player.isCaptain ? 'Yes' : 'No'}</td>
             <td>
               <button class="edit-player-btn btn">Edit</button>
               <button class="delete-player-btn btn">Delete</button>
             </td>
           </tr>
         `;
       }, false);
     }

     export function refreshTeamSelectDropdown(container, teamDatabase) {
       updateDropdown(container, '#teamSelect', teamDatabase.map(team => ({
         value: team.id,
         label: team.name
       })), 'Select Team');
     }