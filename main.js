let userName;

function saveName() {
    userName = document.getElementById('userName').value;
    const div = document.querySelector("#mainDiv")
    div.innerHTML = `
    <p>Your name: ${userName}</p>
    <button onclick="window.location.reload();" class="standardButton">Back</button>
    `;
}