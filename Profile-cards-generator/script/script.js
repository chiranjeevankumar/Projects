
document.getElementById("profileForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const image = document.getElementById("image").value.trim();

    if (name === "" || bio === "" || image === "") {
        alert("Please fill all fields.");
        return;
    }

    fetch("/generate-profile", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            bio: bio,
            image: image
        })
    })

    .then(response => {
        if (!response.ok) {
            throw new Error("Profile generation failed");
        }

        return response.json();
    })

    .then(profile => {

        const container = document.getElementById("profileContainer");

        container.innerHTML = "";

        const card = document.createElement("div");
        card.className = "profile-card";

        const profileImage = document.createElement("img");
        profileImage.src = profile.image;
        profileImage.alt = "Profile picture";

        profileImage.onerror = function() {
            this.src = "https://placehold.co/120x120?text=Profile";
        };

        const heading = document.createElement("h2");
        heading.textContent = profile.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = profile.bio;

        card.appendChild(profileImage);
        card.appendChild(heading);
        card.appendChild(paragraph);

        container.appendChild(card);

    })

    .catch(error => {
        console.log(error);
        alert("Something went wrong.");
    });

});
