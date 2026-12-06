
const coffeeContainer = document.getElementById("coffeeContainer");


// Coffee icons
function getCoffeeIcon(name) {

    const icons = {
        "Espresso": "☕",
        "Cappuccino": "🥛",
        "Latte": "☕",
        "Mocha": "🍫",
        "Americano": "🖤",
        "Cold Coffee": "🧋"
    };

    return icons[name] || "☕";
}


// Display coffee items
function displayCoffees(coffees) {

    coffeeContainer.innerHTML = "";

    coffees.forEach(coffee => {

        const card = document.createElement("div");
        card.className = "coffee-card";

        const icon = document.createElement("div");
        icon.className = "coffee-icon";
        icon.textContent = getCoffeeIcon(coffee.name);

        const heading = document.createElement("h2");
        heading.textContent = coffee.name;

        const description = document.createElement("p");
        description.textContent = coffee.description;

        const count = document.createElement("div");
        count.className = "vote-count";
        count.textContent = "Votes: " + coffee.votes;

        const button = document.createElement("button");
        button.className = "vote-btn";
        button.textContent = "Vote ❤️";

        button.onclick = function() {
            voteCoffee(coffee.id, button, count);
        };

        card.appendChild(icon);
        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(count);
        card.appendChild(button);

        coffeeContainer.appendChild(card);

    });
}


// Load coffee items
function loadCoffees() {

    fetch("/coffees")
    .then(response => response.json())
    .then(coffees => {
        displayCoffees(coffees);
    })
    .catch(error => {
        console.log(error);
        coffeeContainer.textContent = "Unable to load coffee items.";
    });

}


// Vote for coffee
function voteCoffee(id, button, count) {

    button.disabled = true;

    fetch("/vote/" + id, {
        method: "POST"
    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Voting failed");
        }

        return response.json();

    })

    .then(coffee => {

        count.textContent = "Votes: " + coffee.votes;

    })

    .catch(error => {

        console.log(error);
        alert("Unable to submit your vote.");

    })

    .finally(() => {

        button.disabled = false;

    });

}


// Load coffees when page opens
loadCoffees();
