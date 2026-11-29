let userName;
let userClub;

function saveName() {
    userName = document.getElementById('userName').value;
    userClub = document.getElementById('clubs').value;
    if (userName === "") {
        alert("Please add a valid name")
    } else {
        const div = document.querySelector("#mainDiv")
        div.innerHTML = `
        <p>Your name: ${userName}</p>
        <p>Your current club: ${userClub}</p>
        <button onclick="window.location.reload();" class="standardButton">Back</button>
        `;
    }
}