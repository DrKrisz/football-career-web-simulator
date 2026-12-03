let userName, userClub;
let energy = 50, strength = 50, year = 0;

function saveName() {
    userName = document.getElementById('userName').value;
    userClub = document.getElementById('clubs').value;

    if (!userName) return alert("Please add a valid name");
    render();
}

function nextSeason() {
    year++;
    render();
}

function render() {
    document.querySelector("#mainDiv").innerHTML = `
        <p>Your name: ${userName}</p>
        <p>Your current club: ${userClub}</p>
        <p>Current season: ${year}</p>
        <div>
            <p>Energy: ${energy}</p>
            <p>Strength: ${strength}</p>
        </div>
        <div class="controlMenu">
            <button onclick="nextSeason()" class="standardButton">Next Year</button>
            <button onclick="window.location.reload();" class="standardButton">Back</button>
        </div>
    `;
}