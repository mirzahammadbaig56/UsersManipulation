const form = document.querySelector("form");
const username = document.querySelector("#name");
const role = document.querySelector("#role");
const bio = document.querySelector("#bio");
const photo = document.querySelector("#photo");
const userDiv = document.querySelector(".users");


let userManager = {
    users: [],
    init: function () {
        const data = localStorage.getItem("Users");

        if (data) {
            this.users = JSON.parse(data);
            this.showUsers();
        }

        form.addEventListener("submit", this.addUser.bind(this));

    },
    addUser: function (e) {
        e.preventDefault();
        this.users.push({
            username: username.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value
        });
        localStorage.setItem("Users", JSON.stringify(this.users))
        form.reset();
        this.showUsers();
    },
    showUsers: function () {
        userDiv.innerHTML = "";
        this.users.forEach((us) => {
            const card = document.createElement("div");
            card.className =
                "bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 border border-blue-100 hover:scale-105 transition duration-300";

            // Image
            const img = document.createElement("img");
            img.src = us.photo;
            img.alt = us.username;
            img.className =
                "w-28 h-28 rounded-full mx-auto object-cover border-4 border-blue-200";

            // Name
            const name = document.createElement("h3");
            name.textContent = us.username;
            name.className = "text-2xl font-bold text-center mt-4 text-gray-800";

            // Role
            const role = document.createElement("p");
            role.textContent = us.role;
            role.className = "text-center text-blue-600 font-semibold";

            // Bio
            const bio = document.createElement("p");
            bio.textContent = us.bio;
            bio.className = "text-gray-600 text-center mt-3";

            // Remove Button
            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove User";
            removeBtn.className =
                "mt-5 w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition";

            // Remove card on click
            removeBtn.addEventListener("click", () => {
                this.removeUser(us);
            });

            // Append elements
            card.appendChild(img);
            card.appendChild(name);
            card.appendChild(role);
            card.appendChild(bio);
            card.appendChild(removeBtn);

            // Add card to users div
            userDiv.appendChild(card);
        });
    },
    removeUser: function (user) {
        this.users = this.users.filter(us => us !== user);
        localStorage.setItem("Users", JSON.stringify(this.users))
        this.showUsers();
    },

}

userManager.init();