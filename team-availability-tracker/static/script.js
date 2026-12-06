
const userContainer = document.getElementById("userContainer");

const totalUsers = document.getElementById("totalUsers");
const availableUsers = document.getElementById("availableUsers");
const unavailableUsers = document.getElementById("unavailableUsers");


// Update dashboard numbers
function updateSummary(users) {

    let available = users.filter(user => user.available).length;

    totalUsers.textContent = users.length;
    availableUsers.textContent = available;
    unavailableUsers.textContent = users.length - available;
}


// Display team members
function displayUsers(users) {

    userContainer.innerHTML = "";

    updateSummary(users);

    users.forEach(function(user) {

        const card = document.createElement("div");
        card.className = "user-card";

        const info = document.createElement("div");
        info.className = "user-info";

        const name = document.createElement("h3");
        name.textContent = user.name;

        const role = document.createElement("p");
        role.textContent = user.role;

        const status = document.createElement("div");
        status.className = user.available
            ? "status available"
            : "status unavailable";

        status.textContent = user.available
            ? "Available"
            : "Unavailable";

        info.appendChild(name);
        info.appendChild(role);
        info.appendChild(status);

        const label = document.createElement("label");
        label.className = "switch";

        const toggle = document.createElement("input");
        toggle.type = "checkbox";
        toggle.checked = user.available;

        const slider = document.createElement("span");
        slider.className = "slider";

        label.appendChild(toggle);
        label.appendChild(slider);

        toggle.addEventListener("change", async function() {

            const newValue = toggle.checked;

            toggle.disabled = true;

            try {

                const response = await fetch(
                    "/update-availability/" + user.id,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            available: newValue
                        })
                    }
                );

                if (!response.ok) {
                    throw new Error("Update failed");
                }

                user.available = newValue;

                status.textContent = newValue
                    ? "Available"
                    : "Unavailable";

                status.className = newValue
                    ? "status available"
                    : "status unavailable";

                updateSummary(users);

            } catch (error) {

                toggle.checked = !newValue;

                alert("Unable to update availability. Please try again.");

                console.log(error);

            }

            toggle.disabled = false;

        });

        card.appendChild(info);
        card.appendChild(label);

        userContainer.appendChild(card);

    });
}


// Get users from database
async function loadUsers() {

    try {

        const response = await fetch("/users");

        if (!response.ok) {
            throw new Error("Unable to load users");
        }

        const users = await response.json();

        displayUsers(users);

    } catch (error) {

        userContainer.textContent =
            "Unable to load team members. Please refresh the page.";

        console.log(error);

    }
}


// Load users when page opens
loadUsers();

