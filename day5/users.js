const API_URL = "https://jsonplaceholder.typicode.com/users";

const loadBtn = document.getElementById("load-users");
const filterInput = document.getElementById("filter-input");
const statusEl = document.getElementById("status");
const usersList = document.getElementById("users-list");

// Stored users so filtering never needs a new request
let allUsers = [];

async function loadUsers() {
  statusEl.textContent = "Loading...";
  loadBtn.disabled = true;

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }
    allUsers = await response.json();
    renderUsers(allUsers);
    statusEl.textContent = "Loaded " + allUsers.length + " users successfully.";
  } catch (error) {
    statusEl.textContent = "Error: could not load users (" + error.message + ")";
  } finally {
    loadBtn.disabled = false;
  }
}

function renderUsers(list) {
  usersList.textContent = "";

  if (list.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No users match your filter.";
    usersList.appendChild(li);
    return;
  }

  list.forEach((user) => {
    const li = document.createElement("li");

    const name = document.createElement("strong");
    name.textContent = user.name;

    const email = document.createElement("div");
    email.textContent = "Email: " + user.email;

    const city = document.createElement("div");
    city.textContent = "City: " + user.address.city;

    const company = document.createElement("div");
    company.textContent = "Company: " + user.company.name;

    li.append(name, email, city, company);
    usersList.appendChild(li);
  });
}

loadBtn.addEventListener("click", loadUsers);

filterInput.addEventListener("input", () => {
  const text = filterInput.value.toLowerCase();
  const filtered = allUsers.filter((user) =>
    user.name.toLowerCase().includes(text)
  );
  renderUsers(filtered);
});
