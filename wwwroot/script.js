
const API_URL = "/pizza";

let pizzas = [];

const pizzaForm = document.getElementById("pizzaForm");
const pizzaId = document.getElementById("pizzaId");
const pizzaName = document.getElementById("pizzaName");
const isGlutenFree = document.getElementById("isGlutenFree");
const pizzaTable = document.getElementById("pizzaTable");
const saveButton = document.getElementById("saveButton");
const searchInput = document.getElementById("searchInput");

// Display notification
function showMessage(message, isError = false) {

    const element = document.getElementById("message");

    element.textContent = message;
    element.className = isError ? "error" : "success";
}

// GET: Retrieve all pizzas
async function loadPizzas() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve pizzas.");
        }

        pizzas = await response.json();

        renderTable();
        updateStatistics();

    } catch (error) {

        showMessage(error.message, true);
    }
}

// Display pizza records
function renderTable() {

    const search = searchInput.value.toLowerCase();

    const filteredPizzas = pizzas.filter(pizza =>
        pizza.name.toLowerCase().includes(search)
    );

    pizzaTable.replaceChildren();

    if (filteredPizzas.length === 0) {

        const row = pizzaTable.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 4;
        cell.textContent = "No pizzas found.";

        return;
    }

    filteredPizzas.forEach(pizza => {

        const row = pizzaTable.insertRow();

        row.insertCell().textContent = pizza.id;
        row.insertCell().textContent = pizza.name;

        const glutenCell = row.insertCell();

        glutenCell.textContent =
            pizza.isGlutenFree ? "Yes" : "No";

        glutenCell.className =
            pizza.isGlutenFree ? "yes" : "no";

        const actions = row.insertCell();

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.onclick = () => editPizza(pizza.id);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = () => deletePizza(pizza.id);

        actions.append(editButton, deleteButton);
    });
}

// Update dashboard statistics
function updateStatistics() {

    const glutenFree = pizzas.filter(
        pizza => pizza.isGlutenFree
    ).length;

    document.getElementById("totalPizzas")
        .textContent = pizzas.length;

    document.getElementById("glutenFreeCount")
        .textContent = glutenFree;

    document.getElementById("regularCount")
        .textContent = pizzas.length - glutenFree;
}

// POST or PUT: Save pizza
pizzaForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const id = pizzaId.value;
    const name = pizzaName.value.trim();

    if (!name) {

        showMessage("Please enter a pizza name.", true);
        return;
    }

    const pizza = {
        id: id ? Number(id) : 0,
        name: name,
        isGlutenFree: isGlutenFree.checked
    };

    const method = id ? "PUT" : "POST";

    const url = id
        ? `${API_URL}/${id}`
        : API_URL;

    saveButton.disabled = true;

    try {

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(pizza)
        });

        if (!response.ok) {

            throw new Error(
                `Unable to save pizza (${response.status}).`
            );
        }

        resetForm();

        showMessage(
            id
                ? "Pizza updated successfully!"
                : "Pizza added successfully!"
        );

        await loadPizzas();

    } catch (error) {

        showMessage(error.message, true);

    } finally {

        saveButton.disabled = false;
    }
});

// Populate form for editing
function editPizza(id) {

    const pizza = pizzas.find(p => p.id === id);

    if (!pizza) return;

    pizzaId.value = pizza.id;
    pizzaName.value = pizza.name;
    isGlutenFree.checked = pizza.isGlutenFree;

    saveButton.textContent = "Save Changes";

    pizzaName.focus();
}

// DELETE: Remove pizza
async function deletePizza(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this pizza?"
    );

    if (!confirmed) return;

    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {

            throw new Error("Unable to delete pizza.");
        }

        if (Number(pizzaId.value) === id) {
            resetForm();
        }

        showMessage("Pizza deleted successfully!");

        await loadPizzas();

    } catch (error) {

        showMessage(error.message, true);
    }
}

// Reset input fields
function resetForm() {

    pizzaForm.reset();

    pizzaId.value = "";

    saveButton.textContent = "+ Add Pizza";
}

// Search functionality
searchInput.addEventListener("input", renderTable);

// Reset button
document.getElementById("resetButton")
    .addEventListener("click", resetForm);

// Load records when page opens
loadPizzas();
