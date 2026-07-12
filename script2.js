const button = document.getElementById("loadBtn");
const usersDiv = document.getElementById("users");
const message = document.getElementById("message");

button.addEventListener("click", loadUsers);

async function loadUsers() {

    usersDiv.innerHTML = "";
    message.textContent = "";

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch data.");
        }

        const users = await response.json();

        users.forEach(user => {

            const card = document.createElement("div");

            card.className = "user";

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> ${user.website}</p>
            `;

            usersDiv.appendChild(card);

        });

    } catch (error) {
        message.textContent = error.message;
    }

}