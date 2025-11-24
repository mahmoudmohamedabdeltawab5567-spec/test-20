class AreasPage {
  constructor() {
    this.areasContainer = document.getElementById("areasContainer");
    this.getAreas();
  }

  async getAreas() {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list");
    const data = await res.json();
    this.renderAreas(data.meals);
  }

  renderAreas(areas) {
    this.areasContainer.innerHTML = "";
    areas.forEach(area => {
      const col = document.createElement("div");
      col.className = "col-md-3 text-center";
      col.innerHTML = `
        <div class="p-4 bg-dark text-white rounded shadow area-card" data-area="${area.strArea}">
          <i class="fa-solid fa-city fa-3x mb-2"></i>
          <h3>${area.strArea}</h3>
        </div>
      `;
      this.areasContainer.appendChild(col);
    });
    this.attachAreaClick();
  }

  attachAreaClick() {
    document.querySelectorAll(".area-card").forEach(card => {
      card.addEventListener("click", () => this.getMealsByArea(card.dataset.area));
    });
  }

  async getMealsByArea(area) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await res.json();
    this.renderMeals(data.meals, area);
  }

  renderMeals(meals, area) {
    this.areasContainer.innerHTML = `<h2 class="mb-4">${area} Meals</h2>`;
    const row = document.createElement("div");
    row.className = "row g-4";
    meals.forEach(meal => {
      const col = document.createElement("div");
      col.className = "col-md-3";
      col.innerHTML = `
        <div class="card meal-card bg-dark text-white" data-id="${meal.idMeal}">
          <img src="${meal.strMealThumb}" class="w-100 rounded shadow" />
          <div class="p-2"><h5>${meal.strMeal}</h5></div>
        </div>
      `;
      row.appendChild(col);
    });
    this.areasContainer.appendChild(row);
    this.attachMealClick();
  }

  attachMealClick() {
    document.querySelectorAll(".meal-card").forEach(card => {
      card.addEventListener("click", async () => {
        const id = card.dataset.id;
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const meal = (await res.json()).meals[0];
        this.showMealDetails(meal);
      });
    });
  }

  showMealDetails(meal) {
    this.areasContainer.innerHTML = `
      <div class="row">
        <div class="col-md-4">
          <img src="${meal.strMealThumb}" class="w-100 rounded shadow" />
          <h3 class="mt-3">${meal.strMeal}</h3>
        </div>
        <div class="col-md-8">
          <h5>Instructions</h5>
          <p>${meal.strInstructions}</p>
          <p><strong>Area:</strong> ${meal.strArea}</p>
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <h6>Ingredients:</h6>
          <p class="d-flex flex-wrap">
            ${[...Array(20)].map((_,i)=>{
              const ing = meal[`strIngredient${i+1}`];
              const measure = meal[`strMeasure${i+1}`];
              return ing ? `<span class="badge bg-info text-dark m-1">${measure} ${ing}</span>` : "";
            }).join("")}
          </p>
          <h6>Tags:</h6>
          <p class="d-flex flex-wrap">
            ${meal.strTags ? meal.strTags.split(",").map(t=>`<span class="badge bg-success text-white m-1">${t}</span>`).join("") : ""}
          </p>
          <a class="btn btn-success" href="${meal.strSource}" target="_blank">Source</a>
          <a class="btn btn-danger" href="${meal.strYoutube}" target="_blank">Youtube</a>
        </div>
      </div>
    `;
  }
}

new AreasPage();
