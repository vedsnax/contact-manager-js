// Load contacts from localStorage
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = null;

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const contactList = document.getElementById("contactList");
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("search");
const messageDiv = document.getElementById("message");

// =======================
// DISPLAY CONTACTS
// =======================
function displayContacts(filter = "") {
    contactList.innerHTML = "";

    contacts
        .filter(contact =>
            contact.name.toLowerCase().includes(filter.toLowerCase()) ||
            contact.email.toLowerCase().includes(filter.toLowerCase())
        )
        .forEach((contact, index) => {
            const div = document.createElement("div");
            div.className = "contact-item";

            div.innerHTML = `
                <div class="contact-left">
                    <div class="avatar">${contact.name.charAt(0).toUpperCase()}</div>
                    <div class="contact-details">
                        <p><strong>${contact.name}</strong></p>
                        <p>${contact.email}</p>
                        <p>${contact.phone}</p>
                    </div>
                </div>
                <div>
                    <button onclick="editContact(${index})">Edit</button>
                    <button onclick="deleteContact(${index})">Delete</button>
                </div>
            `;

            contactList.appendChild(div);
        });
}

// =======================
// ADD / UPDATE CONTACT
// =======================
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    if (name === "" || email === "" || phone === "") {
        showMessage("All fields are required!", "red");
        return;
    }

    const contact = { name, email, phone };

    if (editIndex === null) {
        contacts.push(contact);
        showMessage("Contact added successfully!", "green");
    } else {
        contacts[editIndex] = contact;
        editIndex = null;
        showMessage("Contact updated successfully!", "green");
    }

    localStorage.setItem("contacts", JSON.stringify(contacts));

    form.reset();
    displayContacts(searchInput.value);
});

// =======================
// DELETE CONTACT
// =======================
function deleteContact(index) {
    contacts.splice(index, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    showMessage("Contact deleted!", "orange");
    displayContacts(searchInput.value);
}

// =======================
// EDIT CONTACT
// =======================
function editContact(index) {
    const contact = contacts[index];

    nameInput.value = contact.name;
    emailInput.value = contact.email;
    phoneInput.value = contact.phone;

    editIndex = index;
}

// =======================
// SEARCH FILTER
// =======================
searchInput.addEventListener("input", () => {
    displayContacts(searchInput.value);
});

// =======================
// SUCCESS / ERROR MESSAGE
// =======================
function showMessage(text, color) {
    messageDiv.textContent = text;
    messageDiv.style.color = color;

    setTimeout(() => {
        messageDiv.textContent = "";
    }, 2000);
}

// =======================
// DARK MODE
// =======================
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});

// =======================
// INITIAL LOAD
// =======================
displayContacts();


