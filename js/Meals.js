class SearchApp {
  constructor() {
    this.searchName = document.getElementById("searchName");
    this.searchLitter = document.getElementById("searchLitter");
    this.searchResults = document.getElementById("searchResults");
    this.lightContainer = document.getElementById("lightContainer");
    this.detailsContent = document.getElementById("detailsContent");
    this.test = document.getElementById("test");

    this.init();
  }

  init() {
    this.searchName.addEventListener("input", () => this.handleNameSearch());
    this.searchLitter.addEventListener("input", () => this.handleLetterSearch());

    this.lightContainer.addEventListener("click", (e) => {
      if (e.target.id === "lightContainer") this.closeDetails();
    });

    const closeIcon = document.getElementById("closeSlideIcon");
    if (closeIcon) closeIcon.onclick = () => this.closeDetails();
  }

  // ==================== SEARCH BY NAME ====================
  async searchByName(name) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    const data = await res.json();
    this.displayResults(data.meals);
  }

  // ==================== SEARCH BY FIRST LETTER ====================
  async searchByFirstLetter(letter) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    const data = await res.json();
    this.displayResults(data.meals);
  }

  // ==================== DISPLAY RESULTS ====================
  displayResults(list) {
    this.searchResults.innerHTML = "";

    if (!list) {
      this.searchResults.innerHTML = `<h2 class="text-center text-white">No Results Found</h2>`;
      return;
    }

    list.forEach(meal => {
      const col = document.createElement("div");
      col.classList.add("col-md-3", "mb-4");

      col.innerHTML = `
        <div class="card bg-dark text-white h-100 meal-card" data-id="${meal.idMeal}" style="cursor:pointer">
          <div class="my-card position-relative">
            <img class="shadow rounded w-100" src="${meal.strMealThumb}" alt="">
            <div class="layer"><h3>${meal.strMeal}</h3></div>
          </div>
        </div>
      `;

      this.searchResults.appendChild(col);
    });

    this.attachDetailsClick();
  }

  // ==================== ATTACH CLICK ====================
  attachDetailsClick() {
    document.querySelectorAll(".meal-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        this.showMealDetails(id);
      });
    });
  }

  // ==================== SHOW DETAILS ====================
  async showMealDetails(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    const meal = data.meals[0];

    this.lightContainer.classList.remove("d-none");
    this.searchResults.classList.add("d-none");
    if (this.test) this.test.classList.add("d-none");

    this.detailsContent.innerHTML = `
      <div class="row">
        <div class="col-md-4">
          <img class="w-100 shadow rounded" src="${meal.strMealThumb}">
          <h3 class="mt-2">${meal.strMeal}</h3>
        </div>
        <div class="col-md-8">
          <h4>Instructions</h4>
          <p>${meal.strInstructions}</p>
          <h5>Area: <span class="badge bg-secondary p-2">${meal.strArea}</span></h5>
          <h5>Category: <span class="badge bg-secondary p-2">${meal.strCategory}</span></h5>
          <h5 class="mt-3">Ingredients</h5>
          <div id="detail-ingredients" class="d-flex flex-wrap"></div>
          <h5 class="mt-3">Tags</h5>
          <div id="detail-tags" class="d-flex flex-wrap"></div>
          <button id="sourceBtn" class="btn btn-success mt-3 me-2">Source</button>
          <button id="youtubeBtn" class="btn btn-danger mt-3">Youtube</button>
        </div>
      </div>
    `;

    this.addIngredients(meal);
    this.addTags(meal);
    this.addButtons(meal);
  }

  // ==================== ADD INGREDIENTS ====================
  addIngredients(meal) {
    const ingBox = document.getElementById("detail-ingredients");
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim() !== "") {
        const span = document.createElement("span");
        span.className = "badge bg-warning text-dark m-1 p-2 rounded-pill";
        span.textContent = `${measure} ${ing}`;
        ingBox.appendChild(span);
      }
    }
  }

  // ==================== ADD TAGS ====================
  addTags(meal) {
    const tagBox = document.getElementById("detail-tags");
    if (meal.strTags) {
      meal.strTags.split(",").forEach(tag => {
        const span = document.createElement("span");
        span.className = "badge bg-success text-white m-1 p-2 rounded-pill";
        span.textContent = tag;
        tagBox.appendChild(span);
      });
    }
  }

  // ==================== ADD BUTTONS ====================
  addButtons(meal) {
    const sourceBtn = document.getElementById("sourceBtn");
    const youtubeBtn = document.getElementById("youtubeBtn");

    if (meal.strSource) sourceBtn.onclick = () => window.open(meal.strSource, "_blank");
    else sourceBtn.style.display = "none";

    if (meal.strYoutube) youtubeBtn.onclick = () => window.open(meal.strYoutube, "_blank");
    else youtubeBtn.style.display = "none";
  }

  // ==================== HANDLE INPUT EVENTS ====================
  handleNameSearch() {
    const value = this.searchName.value.trim();
    if (value === "") {
      this.searchResults.innerHTML = "";
      return;
    }
    this.searchByName(value);
  }

  handleLetterSearch() {
    let letter = this.searchLitter.value.trim();
    if (letter.length > 1) letter = letter[0];

    if (letter === "") {
      this.searchResults.innerHTML = "";
      return;
    }
    this.searchByFirstLetter(letter);
  }

  // ==================== CLOSE DETAILS ====================
  closeDetails() {
    this.lightContainer.classList.add("d-none");
    this.searchResults.classList.remove("d-none");
    if (this.test) this.test.classList.remove("d-none");
  }
}


const app = new SearchApp();
