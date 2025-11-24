class IngredientsApp {
  constructor() {
    this.ingredientsRow = document.getElementById("ingredientsRow");
    this.detailsContent = document.getElementById("detailsContent");
    this.lightContainer = document.getElementById("lightContainer");

    this.init();
  }

  async init() {
    await this.getIngredients();
    this.lightContainer.addEventListener("click", (e) => {
      if (e.target.id === "lightContainer") this.closeDetails();
    });
  }

  async getIngredients() {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
      const data = await res.json();
      this.displayIngredients(data.meals.slice(0, 20));
    } catch (error) {
      console.error(error);
    }
  }

  displayIngredients(arr) {
    let cartona = "";
    arr.forEach(item => {
      cartona += `
        <div class="col-md-3">
          <div class="ingredient-item text-center p-3" onclick="app.getMealsByIngredient('${item.strIngredient}')">
            <i class="fa-solid fa-drumstick-bite ingredient-icon"></i>
            <h3 class="mt-3">${item.strIngredient}</h3>
            <p class="text-white-50">${item.strDescription?.split(" ").slice(0, 20).join(" ")}...</p>
          </div>
        </div>
      `;
    });
    this.ingredientsRow.innerHTML = cartona;
  }

  async getMealsByIngredient(ing) {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
      const data = await res.json();
      this.displayMeals(data.meals);
    } catch (error) {
      console.error(error);
    }
  }

  displayMeals(arr) {
    let cartona = "";
    arr.forEach(meal => {
      cartona += `
        <div class="col-md-3">
          <div class="ingredient-item text-center p-3" onclick="app.getMealDetails('${meal.idMeal}')">
            <img src="${meal.strMealThumb}" class="w-100 rounded">
            <h4 class="mt-2">${meal.strMeal}</h4>
          </div>
        </div>
      `;
    });
    this.ingredientsRow.innerHTML = cartona;
  }

  async getMealDetails(id) {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      this.displayMealDetails(data.meals[0]);
    } catch (error) {
      console.error(error);
    }
  }

  displayMealDetails(meal) {
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        ingredients.push(`${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}`);
      }
    }

    const content = `
      <div class="d-flex justify-content-between">
        <i id="closeSlideIcon" class="fa-solid fa-circle-xmark" style="cursor:pointer;font-size:25px"></i>
      </div>
      <div class="row">
        <div class="col-md-4">
          <img src="${meal.strMealThumb}" class="w-100 shadow rounded">
          <h3 class="mt-2">${meal.strMeal}</h3>
        </div>
        <div class="col-md-8">
          <h3>Instructions</h3>
          <p>${meal.strInstructions}</p>
          <h4>Area : <span>${meal.strArea}</span></h4>
          <h4>Category : <span>${meal.strCategory}</span></h4>

          <h4>Recipes :</h4>
          <p class="d-flex flex-wrap">
            ${ingredients.map(i => `<span class="badge m-2 py-2 fs-6 text-bg-info">${i}</span>`).join("")}
          </p>

          <h4>Tags :</h4>
          <a href="${meal.strSource || '#'}" target="_blank" class="btn btn-success m-1">Source</a>
          <a href="${meal.strYoutube || '#'}" target="_blank" class="btn btn-danger m-1">Youtube</a>
        </div>
      </div>
    `;

    this.detailsContent.innerHTML = content;
    this.lightContainer.classList.remove("d-none");

    document.getElementById("closeSlideIcon").onclick = () => this.closeDetails();
  }

  closeDetails() {
    this.lightContainer.classList.add("d-none");
  }
}

const app = new IngredientsApp();
