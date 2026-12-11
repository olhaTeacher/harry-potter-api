
const API_URL = "https://hp-api.onrender.com/api/characters";

const container = document.getElementById("characters");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("search");
const sortButtons = document.querySelectorAll(".sort-btn");
const houseButtons = document.querySelectorAll(".house-btn");


let allCharacters = []; 
let currentSort = "name-asc"; 
let currentHouse = "all"; 
let searchText = ""; 


const houseNames = {
  Gryffindor: "Ґрифіндор",
  Slytherin: "Слизерин",
  Ravenclaw: "Рейвенклов",
  Hufflepuff: "Гафелпаф",
};

// -----------------------------------------------------
// ЗАВДАННЯ 1. Отримати дані через fetch (~5 хв)
// -----------------------------------------------------
async function getCharacters() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Помилка запиту: " + response.status);
    }

    const data = await response.json();

    allCharacters = data.filter((item) => item.image !== "");

    update();
  } catch (error) {
    statusText.textContent = "Не вдалося завантажити дані 😢 " + error.message;
  }
}

// -----------------------------------------------------
// ЗАВДАННЯ 2. Дописати картку персонажа (~5 хв)
// -----------------------------------------------------
function render(list) {
  container.innerHTML = "";

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    const house = item.house ? houseNames[item.house] : "Без факультету";
    const houseClass = item.house || "none";
    const role = item.hogwartsStudent
      ? "Учень Гоґвортсу"
      : item.hogwartsStaff
      ? "Працівник Гоґвортсу"
      : "Чарівник";

    // TODO 2.1: створи змінні year, patronus, actor.
    const year = item.yearOfBirth || "невідомо"
    const patronus = item.patronus || "-"
    const actor = item.actor

    card.innerHTML = `
      <span class="badge ${houseClass}">
        ${house}
      </span>
      <img src="${item.image}" alt="${item.name}">
      <div class="card-body">
          <h3>${item.name}</h3>
          <p class="role">${role}</p>
          <p>Рік народження: ${year}</p>
          <p>Патронус: ${patronus}</p>
          <p>Актор: ${actor}</p>
      </div>
    `
    container.appendChild(card);
  });

  statusText.textContent = "Знайдено персонажів: " + list.length;
}

// -----------------------------------------------------
// ЗАВДАННЯ 3. Сортування (~8 хв)
// -----------------------------------------------------
function sortCharacters(list) {
  const sorted = [...list]; 
  switch (currentSort) {
    // Приклад ✅
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    // TODO 3.1: "name-desc" — ім'я від Я до А
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    // TODO 3.2: "year-asc" — старші спочатку (менший yearOfBirth — вище)
     case "year-asc":
      sorted.sort((a, b) => (a.yearOfBirth || 9999) - (b.yearOfBirth || 9999));
      break;
    // TODO 3.3: "year-desc" — молодші спочатку
    case "year-desc":
      sorted.sort((a, b) => (b.yearOfBirth || 0) - (a.yearOfBirth || 0));
      break;
  }
  return sorted;
}

// -----------------------------------------------------
// ЗАВДАННЯ 4. Фільтр і пошук (~7 хв)
// -----------------------------------------------------
// 5 == "5"
// 5 === "5"
function filterCharacters(list) {
  return list.filter((item) => {
 
    const houseOk = currentHouse === "all" || item.house === currentHouse
    
    const searchOk = item.name.toLowerCase().includes(searchText) || item.actor.toLowerCase().includes(searchText)

    return houseOk && searchOk;
  });
}


function update() {
  const result = sortCharacters(filterCharacters(allCharacters));
  render(result);
}


function setActive(buttons, activeBtn) {
  buttons.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

// -----------------------------------------------------
// ЗАВДАННЯ 5. Кнопки та пошук (~5 хв)
// -----------------------------------------------------


sortButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentSort = btn.dataset.sort; // беремо значення з data-sort="..."
    setActive(sortButtons, btn);
    update();
  });
});

houseButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentHouse = btn.dataset.house; 
    setActive(houseButtons, btn);
    update();
  });
});

searchInput.addEventListener("input", ()=> {
  searchText = searchInput.value.trim().toLowerCase()
  update()
})

sortButtons[0].classList.add("active");
getCharacters();

// =====================================================
//  БОНУС (якщо залишився час)
// 1. Додай кнопку "Тільки живі" (поле item.alive)
// 2. Додай кнопку "Випадковий персонаж" — показує одну випадкову картку
// 3. Покажи біля кожної кнопки факультету кількість персонажів
// =====================================================
