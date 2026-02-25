// ==================== DATA MODELS ====================
let users = [];
let fixtures = [];
let results = [];
let sports = [];

// Initialize with sample data
function initializeData() {
    users = [
        { id: 1, name: "John Smith", role: "player", sport: "Football", team: "Team A", email: "john@example.com", status: "active", joined: "2023-01-15" },
        { id: 2, name: "Sarah Johnson", role: "coach", sport: "Volleyball", team: "Team B", email: "sarah@example.com", status: "active", joined: "2023-02-20" }
    ];

    fixtures = [
        { id: 1, date: getFormattedDate(2), sport: "Football", team1: "Team A", team2: "Team B", venue: "Main Stadium", time: "14:00", status: "upcoming" },
        { id: 2, date: getFormattedDate(3), sport: "Hockey", team1: "Team C", team2: "Team D", venue: "Hockey Field", time: "10:00", status: "upcoming" }
    ];

    results = [
        { id: 1, date: getFormattedDate(-1), sport: "Football", team1: "Team A", team2: "Team B", score1: "3", score2: "1", winner: "Team A", summary: "Great match with excellent teamwork" },
        { id: 2, date: getFormattedDate(-2), sport: "Hockey", team1: "Team C", team2: "Team D", score1: "3", score2: "2", winner: "Team C", summary: "Intense game with great defense" }
    ];

    sports = [
        // Outdoor Sports (8)
        { id: 1, name: "Football", type: "outdoor", icon: "fas fa-futbol", description: "Team sport played with a spherical ball" },
        { id: 2, name: "Cricket", type: "outdoor", icon: "fas fa-baseball-ball", description: "Bat-and-ball game played between two teams" },
        { id: 3, name: "Hockey", type: "outdoor", icon: "fas fa-hockey-puck", description: "Team sport played on a field with sticks and a ball" },
        { id: 4, name: "Cycling", type: "outdoor", icon: "fas fa-bicycle", description: "Riding bicycles for sport, recreation, or competition" },
        { id: 5, name: "Baseball", type: "outdoor", icon: "fas fa-baseball-ball", description: "Bat-and-ball game with bases" },
        { id: 6, name: "Swimming", type: "outdoor", icon: "fas fa-swimmer", description: "Individual or team racing sport in water" },
        { id: 7, name: "Badminton", type: "outdoor", icon: "fas fa-table-tennis", description: "Racquet sport played using racquets" },
        { id: 8, name: "Volleyball", type: "outdoor", icon: "fas fa-volleyball-ball", description: "Team sport with two teams separated by a net" },
        // Indoor Sports (4)
        { id: 9, name: "Chess", type: "indoor", icon: "fas fa-chess", description: "Strategy board game for two players" },
        { id: 10, name: "Yoga", type: "indoor", icon: "fas fa-spa", description: "Group of physical, mental, and spiritual practices" },
        { id: 11, name: "Table Tennis", type: "indoor", icon: "fas fa-table-tennis", description: "Fast-paced indoor sport with small balls" },
        { id: 12, name: "Basketball", type: "indoor", icon: "fas fa-basketball-ball", description: "Team sport played on a rectangular court" }
    ];
}

function getFormattedDate(daysFromToday) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);
    return date.toISOString().split('T')[0];
}

// ==================== UI INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    initializeNavigation();
    loadHomePage();
    initializeForms();
    showSection('home');
});

// ==================== NAVIGATION FUNCTIONS ====================
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            showSection(sectionId);
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show the requested section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Load data for the section
        switch(sectionId) {
            case 'home':
                loadHomePage();
                break;
            case 'admin':
                loadAdminData();
                break;
            case 'player':
                loadPlayerDashboard();
                break;
            case 'coach':
                loadCoachDashboard();
                break;
            case 'sports':
                loadSportsSection();
                break;
            case 'fixtures':
                loadFixtures();
                break;
            case 'results':
                loadResults();
                break;
        }
    }
}

// ==================== HOME PAGE FUNCTIONS ====================
function loadHomePage() {
    loadSportsGallery();
    loadHomeSportsIcons();
}

function loadSportsGallery() {
    const sportsGallery = document.getElementById('sportsGallery');
    if (!sportsGallery) return;
    
    const galleryImages = [
        { url: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" },
        { url: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" },
        { url: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" },
        { url: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" },
        { url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" },
        { url: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" }
    ];
    
    sportsGallery.innerHTML = '';
    
    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `<img src="${image.url}" alt="Sports Image ${index + 1}">`;
        galleryItem.addEventListener('click', () => showSection('sports'));
        sportsGallery.appendChild(galleryItem);
    });
}

function loadHomeSportsIcons() {
    const homeSportsGrid = document.getElementById('homeSportsGrid');
    if (!homeSportsGrid) return;
    
    homeSportsGrid.innerHTML = '';
    
    sports.forEach((sport) => {
        const iconCard = document.createElement('div');
        iconCard.className = `sport-icon-card ${sport.type}`;
        iconCard.innerHTML = `
            <i class="${sport.icon} sport-icon"></i>
            <div>${sport.name}</div>
        `;
        iconCard.addEventListener('click', () => {
            showSection('sports');
        });
        homeSportsGrid.appendChild(iconCard);
    });
}

// ==================== ADMIN FUNCTIONS ====================
function loadAdminData() {
    loadUsersTable();
}

function loadUsersTable() {
    const usersTableBody = document.getElementById('usersTableBody');
    if (!usersTableBody) return;
    
    usersTableBody.innerHTML = '';
    
    const displayUsers = users.slice(0, 2);
    
    displayUsers.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${user.id.toString().padStart(3, '0')}</td>
            <td>${user.name}</td>
            <td><span class="badge ${user.role === 'admin' ? 'badge-admin' : user.role === 'coach' ? 'badge-coach' : 'badge-player'}">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span></td>
            <td>${user.sport}</td>
            <td>${user.team}</td>
            <td>${user.joined}</td>
            <td><span class="badge ${user.status === 'active' ? 'badge-active' : user.status === 'inactive' ? 'badge-inactive' : 'badge-pending'}">${user.status}</span></td>
            <td class="action-buttons">
                <button class="btn" onclick="editUser(${user.id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger" onclick="deleteUser(${user.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        usersTableBody.appendChild(row);
    });
}

// ==================== PLAYER FUNCTIONS ====================
function loadPlayerDashboard() {
    const player = users.find(u => u.role === 'player') || users[0];
    
    if (player) {
        document.getElementById('playerNameDisplay').textContent = player.name;
        document.getElementById('playerSportDisplay').textContent = player.sport;
        document.getElementById('playerTeamDisplay').textContent = player.team;
        
        loadPlayerUpcomingMatches();
        loadPlayerAchievements();
    }
}

function loadPlayerUpcomingMatches() {
    const container = document.getElementById('playerUpcomingMatches');
    if (!container) return;
    
    container.innerHTML = '';
    
    const upcomingFixtures = fixtures.filter(f => f.status === 'upcoming');
    
    if (upcomingFixtures.length === 0) {
        const noMatches = document.createElement('div');
        noMatches.className = 'stat-item';
        noMatches.innerHTML = `<span class="stat-label">No upcoming matches scheduled</span>`;
        container.appendChild(noMatches);
        return;
    }
    
    upcomingFixtures.forEach(fixture => {
        const matchItem = document.createElement('div');
        matchItem.className = 'stat-item';
        matchItem.style.flexDirection = 'column';
        matchItem.style.alignItems = 'flex-start';
        matchItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; width: 100%;">
                <strong>${fixture.team1} vs ${fixture.team2}</strong>
                <span class="badge badge-player">${fixture.date}</span>
            </div>
            <small style="color: #666;">${fixture.sport} | ${fixture.time} | ${fixture.venue}</small>
        `;
        container.appendChild(matchItem);
    });
}

function loadPlayerAchievements() {
    const container = document.getElementById('playerAchievements');
    if (!container) return;
    
    container.innerHTML = '';
    
    const achievements = [
        { title: "Player of the Match", icon: "fas fa-trophy", color: "gold", date: "April 20" },
        { title: "Top Scorer Award", icon: "fas fa-star", color: "#4caf50", date: "Month of April" },
        { title: "Most Improved Player", icon: "fas fa-award", color: "#ff9800", date: "Quarter 1, 2024" }
    ];
    
    achievements.forEach(achievement => {
        const achievementItem = document.createElement('div');
        achievementItem.className = 'stat-item';
        achievementItem.style.flexDirection = 'column';
        achievementItem.style.alignItems = 'flex-start';
        achievementItem.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="${achievement.icon}" style="color: ${achievement.color};"></i>
                <strong>${achievement.title}</strong>
            </div>
            <small style="color: #666;">${achievement.date}</small>
        `;
        container.appendChild(achievementItem);
    });
}

// ==================== COACH FUNCTIONS ====================
function loadCoachDashboard() {
    const coach = users.find(u => u.role === 'coach') || users[1];
    
    if (coach) {
        loadCoachTrainingSchedule();
        loadCoachPlayerRoster();
    }
}

function loadCoachTrainingSchedule() {
    const container = document.getElementById('coachTrainingSchedule');
    if (!container) return;
    
    container.innerHTML = '';
    
    const trainings = [
        { title: "Morning Training", date: "Today", time: "7:00 AM - 9:00 AM", venue: "Main Field" },
        { title: "Tactical Session", date: "Tomorrow", time: "4:00 PM - 6:00 PM", venue: "Training Hall" },
        { title: "Fitness Assessment", date: getFormattedDate(3), time: "10:00 AM - 12:00 PM", venue: "Gym" }
    ];
    
    trainings.forEach(training => {
        const trainingItem = document.createElement('div');
        trainingItem.className = 'stat-item';
        trainingItem.style.flexDirection = 'column';
        trainingItem.style.alignItems = 'flex-start';
        trainingItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; width: 100%;">
                <strong>${training.title}</strong>
                <span class="badge badge-coach">${training.date}</span>
            </div>
            <small style="color: #666;">${training.time} | ${training.venue}</small>
        `;
        container.appendChild(trainingItem);
    });
}

function loadCoachPlayerRoster() {
    const tableBody = document.getElementById('coachPlayersTable');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    const teamPlayers = users.filter(u => u.role === 'player');
    
    if (teamPlayers.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="6" style="text-align: center; padding: 2rem; color: #666;">No players found</td>`;
        tableBody.appendChild(row);
        return;
    }
    
    teamPlayers.forEach(player => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${player.name}</td>
            <td>${getRandomPosition()}</td>
            <td><span style="color: ${getRandomFitnessColor()}; font-weight: 600;">${getRandomFitness()}</span></td>
            <td>${getRandomPerformance()}/10</td>
            <td>${getRandomPerformance()}/10</td>
            <td class="action-buttons">
                <button class="btn" onclick="viewPlayerDetails(${player.id})"><i class="fas fa-eye"></i></button>
                <button class="btn btn-secondary" onclick="assessPlayer(${player.id})"><i class="fas fa-chart-line"></i></button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ==================== SPORTS SECTION FUNCTIONS ====================
function loadSportsSection() {
    loadSportsCategories();
}

function loadSportsCategories() {
    const container = document.getElementById('sportsCategoryGrid');
    if (!container) return;
    
    container.innerHTML = '';
    
    sports.forEach(sport => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <i class="${sport.icon}"></i>
            <h4>${sport.name}</h4>
            <p>${sport.description}</p>
            <small style="color: ${sport.type === 'outdoor' ? 'var(--outdoor)' : sport.type === 'indoor' ? 'var(--indoor)' : 'var(--primary)'};">${sport.type}</small>
        `;
        container.appendChild(categoryCard);
    });
}

function filterSports(type) {
    const container = document.getElementById('sportsCategoryGrid');
    if (!container) return;
    
    container.innerHTML = '';
    
    let filteredSports = sports;
    if (type !== 'all') {
        filteredSports = sports.filter(sport => sport.type === type);
    }
    
    filteredSports.forEach(sport => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'category-card';
        categoryCard.innerHTML = `
            <i class="${sport.icon}"></i>
            <h4>${sport.name}</h4>
            <p>${sport.description}</p>
            <small style="color: ${sport.type === 'outdoor' ? 'var(--outdoor)' : sport.type === 'indoor' ? 'var(--indoor)' : 'var(--primary)'};">${sport.type}</small>
        `;
        container.appendChild(categoryCard);
    });
}

// ==================== FIXTURES FUNCTIONS ====================
function loadFixtures() {
    const tableBody = document.getElementById('fixturesTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (fixtures.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="6" style="text-align: center; padding: 2rem; color: #666;">No fixtures scheduled</td>`;
        tableBody.appendChild(row);
        return;
    }
    
    fixtures.forEach(fixture => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${fixture.date}</td>
            <td>${fixture.sport}</td>
            <td><span class="team-badge">A</span> ${fixture.team1} vs <span class="team-badge">B</span> ${fixture.team2}</td>
            <td>${fixture.venue}</td>
            <td>${fixture.time}</td>
            <td class="action-buttons">
                <button class="btn" onclick="editFixture(${fixture.id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger" onclick="deleteFixture(${fixture.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ==================== RESULTS FUNCTIONS ====================
function loadResults() {
    const tableBody = document.getElementById('resultsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (results.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = `<td colspan="6" style="text-align: center; padding: 2rem; color: #666;">No results available</td>`;
        tableBody.appendChild(row);
        return;
    }
    
    results.forEach(result => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${result.date}</td>
            <td>${result.sport}</td>
            <td><span class="team-badge">A</span> ${result.team1} vs <span class="team-badge">B</span> ${result.team2}</td>
            <td>${result.score1} - ${result.score2}</td>
            <td><span class="team-badge">${result.winner === result.team1 ? 'A' : result.winner === result.team2 ? 'B' : 'D'}</span> ${result.winner}</td>
            <td class="action-buttons">
                <button class="btn" onclick="editResult(${result.id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger" onclick="deleteResult(${result.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ==================== FORM HANDLERS ====================
function initializeForms() {
    document.getElementById('addUserForm').addEventListener('submit', handleAddUser);
    document.getElementById('addSportForm').addEventListener('submit', handleAddSport);
    document.getElementById('addFixtureForm').addEventListener('submit', handleAddFixture);
    document.getElementById('addResultForm').addEventListener('submit', handleAddResult);
    document.getElementById('editPlayerForm').addEventListener('submit', handleEditPlayer);
    document.getElementById('manageTeamForm').addEventListener('submit', handleManageTeam);
    document.getElementById('addTrainingForm').addEventListener('submit', handleAddTraining);
    document.getElementById('selectLineupForm').addEventListener('submit', handleSelectLineup);
    document.getElementById('addStrategyForm').addEventListener('submit', handleAddStrategy);
    document.getElementById('playerAssessmentForm').addEventListener('submit', handlePlayerAssessment);
}

function handleAddUser(e) {
    e.preventDefault();
    
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: document.getElementById('userName').value,
        role: document.getElementById('userRole').value,
        sport: document.getElementById('userSport').value,
        team: document.getElementById('userTeam').value,
        email: document.getElementById('userEmail').value,
        status: document.getElementById('userStatus').value,
        joined: new Date().toISOString().split('T')[0]
    };
    
    users.push(newUser);
    loadUsersTable();
    
    closeModal('manageUsersModal');
    alert('User added successfully!');
    e.target.reset();
}

function handleAddSport(e) {
    e.preventDefault();
    
    const newSport = {
        id: sports.length > 0 ? Math.max(...sports.map(s => s.id)) + 1 : 1,
        name: document.getElementById('sportName').value,
        type: document.getElementById('sportType').value,
        icon: document.getElementById('sportIcon').value,
        description: document.getElementById('sportDescription').value
    };
    
    sports.push(newSport);
    loadSportsCategories();
    loadHomeSportsIcons();
    
    closeModal('addSportModal');
    alert('Sport added successfully!');
    e.target.reset();
}

function handleAddFixture(e) {
    e.preventDefault();
    
    const newFixture = {
        id: fixtures.length > 0 ? Math.max(...fixtures.map(f => f.id)) + 1 : 1,
        date: document.getElementById('fixtureDate').value,
        time: document.getElementById('fixtureTime').value,
        sport: document.getElementById('fixtureSport').value,
        venue: document.getElementById('fixtureVenue').value,
        team1: document.getElementById('team1').value,
        team2: document.getElementById('team2').value,
        status: 'upcoming'
    };
    
    fixtures.push(newFixture);
    loadFixtures();
    
    closeModal('addFixtureModal');
    alert('Match scheduled successfully!');
    e.target.reset();
}

function handleAddResult(e) {
    e.preventDefault();
    
    const winner = document.getElementById('winner').value;
    const team1 = document.getElementById('resultTeam1').value;
    const team2 = document.getElementById('resultTeam2').value;
    
    const newResult = {
        id: results.length > 0 ? Math.max(...results.map(r => r.id)) + 1 : 1,
        date: document.getElementById('resultDate').value,
        sport: document.getElementById('resultSport').value,
        team1: team1,
        team2: team2,
        score1: document.getElementById('resultScore1').value,
        score2: document.getElementById('resultScore2').value,
        winner: winner === 'team1' ? team1 : winner === 'team2' ? team2 : 'Draw',
        summary: document.getElementById('resultNotes').value
    };
    
    results.push(newResult);
    loadResults();
    
    closeModal('addResultModal');
    alert('Result added successfully!');
    e.target.reset();
}

function handleEditPlayer(e) {
    e.preventDefault();
    
    const playerName = document.getElementById('editPlayerName').value;
    document.getElementById('playerNameDisplay').textContent = playerName;
    document.getElementById('playerPositionDisplay').textContent = document.getElementById('editPlayerPosition').value;
    
    closeModal('editPlayerModal');
    alert('Player profile updated successfully!');
    e.target.reset();
}

function handleManageTeam(e) {
    e.preventDefault();
    
    const teamName = document.getElementById('teamName').value;
    const captain = document.getElementById('teamCaptain').value;
    const viceCaptain = document.getElementById('teamViceCaptain').value;
    
    closeModal('manageTeamModal');
    alert(`Team information updated successfully!\n\nTeam: ${teamName}\nCaptain: ${captain}\nVice Captain: ${viceCaptain}`);
    e.target.reset();
}

function handleAddTraining(e) {
    e.preventDefault();
    
    closeModal('addTrainingModal');
    alert('Training session scheduled successfully!');
    e.target.reset();
}

function handleSelectLineup(e) {
    e.preventDefault();
    
    closeModal('selectLineupModal');
    alert('Match lineup saved successfully!');
    e.target.reset();
}

function handleAddStrategy(e) {
    e.preventDefault();
    
    const strategyName = document.getElementById('strategyName').value;
    closeModal('addStrategyModal');
    alert(`Strategy "${strategyName}" added successfully!`);
    e.target.reset();
}

function handlePlayerAssessment(e) {
    e.preventDefault();
    
    const player = document.getElementById('assessPlayer').value;
    closeModal('playerAssessmentModal');
    alert('Player assessment saved successfully!');
    e.target.reset();
}

// ==================== ACTION FUNCTIONS ====================
function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        alert(`Editing user: ${user.name}\n\nIn a real application, this would open an edit form.`);
    }
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        users = users.filter(u => u.id !== userId);
        loadUsersTable();
        alert('User deleted successfully!');
    }
}

function editFixture(fixtureId) {
    const fixture = fixtures.find(f => f.id === fixtureId);
    if (fixture) {
        alert(`Editing fixture: ${fixture.team1} vs ${fixture.team2}\n\nIn a real application, this would open an edit form.`);
    }
}

function deleteFixture(fixtureId) {
    if (confirm('Are you sure you want to delete this fixture?')) {
        fixtures = fixtures.filter(f => f.id !== fixtureId);
        loadFixtures();
        alert('Fixture deleted successfully!');
    }
}

function editResult(resultId) {
    const result = results.find(r => r.id === resultId);
    if (result) {
        alert(`Editing result: ${result.team1} vs ${result.team2}\n\nIn a real application, this would open an edit form.`);
    }
}

function deleteResult(resultId) {
    if (confirm('Are you sure you want to delete this result?')) {
        results = results.filter(r => r.id !== resultId);
        loadResults();
        alert('Result deleted successfully!');
    }
}

function viewPlayerDetails(playerId) {
    const player = users.find(u => u.id === playerId);
    if (player) {
        alert(`Player Details:\n\nName: ${player.name}\nSport: ${player.sport}\nTeam: ${player.team}\nEmail: ${player.email}\nStatus: ${player.status}`);
    }
}

function assessPlayer(playerId) {
    alert(`Assessing player performance for ID: ${playerId}\n\nIn a real application, this would open a player assessment form.`);
}

function generateAdminReport() {
    alert('Generating comprehensive system report...\n\nThis would include user statistics, sports categories, fixtures, and results.');
}

function generateCoachReport() {
    alert('Generating comprehensive team report...\n\nThis would include player statistics, match analysis, training schedules, and recommendations.');
}

// ==================== MODAL FUNCTIONS ====================
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// ==================== HELPER FUNCTIONS ====================
function getRandomPosition() {
    const positions = ['Forward', 'Midfielder', 'Defender', 'Goalkeeper', 'Center', 'Guard', 'Setter', 'Spiker'];
    return positions[Math.floor(Math.random() * positions.length)];
}

function getRandomFitness() {
    const fitnessLevels = ['Excellent', 'Good', 'Fair', 'Needs Improvement'];
    return fitnessLevels[Math.floor(Math.random() * fitnessLevels.length)];
}

function getRandomFitnessColor() {
    const colors = ['#4caf50', '#8bc34a', '#ff9800', '#f44336'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomPerformance() {
    return (Math.random() * 2 + 8).toFixed(1);
}