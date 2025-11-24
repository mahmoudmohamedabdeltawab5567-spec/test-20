class MealsPage {
  constructor() {
    this.mealList = [];
    this.rowData = document.getElementById("rowData");
    this.lightContainer = document.getElementById("lightContainer");
    this.searchName = document.getElementById("searchName");

    this.init();
  }

  async init() {
    await this.getMeals();
    this.searchName.addEventListener("input", () => {
      this.getMeals(this.searchName.value);
    });
  }

  async getMeals(name = "") {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    const data = await res.json();
    this.mealList = data.meals || [];
    this.displayMeals();
  }

  displayMeals() {
    this.rowData.innerHTML = "";

    this.mealList.forEach(meal => {
      const col = document.createElement("div");
      col.classList.add("col-md-3", "mb-4");
      col.innerHTML = `
        <div class="card bg-dark text-white h-100 meal-card" data-id="${meal.idMeal}" style="cursor:pointer">
          <div class="card border-0 my-card position-relative">
            <img class="shadow rounded" src="${meal.strMealThumb}" />
            <div class="layer"><h3>${meal.strMeal}</h3></div>
          </div>
        </div>
      `;
      this.rowData.appendChild(col);
    });

    this.attachCardEvents();
  }

  attachCardEvents() {
    document.querySelectorAll('.meal-card').forEach(card => {
      card.addEventListener('click', () => {
        this.showMealDetails(card.dataset.id);
      });
    });
  }

  async showMealDetails(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    const meal = data.meals[0];

    this.rowData.classList.add("d-none");
    this.lightContainer.classList.remove("d-none");

    this.lightContainer.innerHTML = `
      <div class="box-container text-white">
        <div class="container py-4">
          <div class="d-flex justify-content-between">
            <i id="closeSlideIcon" class="fa-solid fa-circle-xmark" style="cursor:pointer;"></i>
          </div>

          <div class="row">
            <div class="col-md-4">
              <img class="w-100 shadow rounded" src="${meal.strMealThumb}">
              <h3>${meal.strMeal}</h3>
            </div>

            <div class="col-md-8">
              <h3>Instructions</h3>
              <p>${meal.strInstructions}</p>

              <h4>Area: <span>${meal.strArea}</span></h4>
              <h4>Category: <span>${meal.strCategory}</span></h4>

              <h4>Recipes:</h4>
              <p class="d-flex flex-wrap" id="mealRecipes"></p>

              <h4>Tags:</h4>
              <p class="d-flex flex-wrap" id="mealTags"></p>

              <button class="btn btn-success" id="sourceBtn">Source</button>
              <button class="btn btn-danger" id="youtubeBtn">Youtube</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const recipesBox = document.getElementById("mealRecipes");
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim() !== "") {
        const span = document.createElement("span");
        span.className = "badge bg-warning text-dark m-1 p-2 rounded-pill";
        span.innerText = `${measure} ${ing}`;
        recipesBox.appendChild(span);
      }
    }

    const tagsBox = document.getElementById("mealTags");
    if (meal.strTags) {
      meal.strTags.split(",").forEach(tag => {
        const span = document.createElement("span");
        span.className = "badge bg-success m-1 p-2 rounded-pill";
        span.innerText = tag;
        tagsBox.appendChild(span);
      });
    }

    const sourceBtn = document.getElementById("sourceBtn");
    const youtubeBtn = document.getElementById("youtubeBtn");

    if (meal.strSource) {
      sourceBtn.onclick = () => window.open(meal.strSource, "_blank");
    } else {
      sourceBtn.style.display = "none";
    }

    if (meal.strYoutube) {
      youtubeBtn.onclick = () => window.open(meal.strYoutube, "_blank");
    } else {
      youtubeBtn.style.display = "none";
    }

    document.getElementById("closeSlideIcon").onclick = () => {
      this.lightContainer.classList.add("d-none");
      this.rowData.classList.remove("d-none");
    };

    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

new MealsPage();





