
class CategoriesPage {
  constructor() {
    this.pageContent = document.getElementById('pageContent');
    this.lightContainer = document.getElementById('lightContainer');
    this.detailsContent = document.getElementById('detailsContent');
    this.getCategories();
  }

  async getCategories() {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
    const data = await res.json();
    this.renderCategories(data.categories);
  }

  renderCategories(categories) {
    this.pageContent.innerHTML = '';
    categories.forEach(cat => {
      const col = document.createElement('div');
      col.className = 'col-md-3';
      col.innerHTML = `
        <div class="card my-card position-relative category-card" data-name="${cat.strCategory}">
          <img class="w-100 shadow rounded" src="${cat.strCategoryThumb}" alt="${cat.strCategory}">
          <div class="layer"><h5>${cat.strCategory}</h5></div>
        </div>
      `;
      this.pageContent.appendChild(col);
    });
    this.attachCategoryClick();
  }

  attachCategoryClick() {
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', async () => {
        await this.getMealsByCategory(card.dataset.name);
      });
    });
  }

  async getMealsByCategory(category) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    const data = await res.json();
    this.renderMeals(data.meals);
  }

  renderMeals(meals) {
    this.pageContent.innerHTML = '';
    meals.forEach(meal => {
      const col = document.createElement('div');
      col.className = 'col-md-3';
      col.innerHTML = `
        <div class="card my-card position-relative meal-card" data-id="${meal.idMeal}">
          <img class="w-100 shadow rounded" src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <div class="layer"><h5>${meal.strMeal}</h5></div>
        </div>
      `;
      this.pageContent.appendChild(col);
    });
    this.attachMealClick();
  }

  attachMealClick() {
    document.querySelectorAll('.meal-card').forEach(card => {
      card.addEventListener('click', () => this.showMealDetails(card.dataset.id));
    });
  }

  async showMealDetails(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const meal = (await res.json()).meals[0];
    this.pageContent.style.display = 'none';
    this.lightContainer.style.display = 'block';
    this.detailsContent.innerHTML = `
      <div class="row">
        <div class="col-md-4">
          <img class="w-100 shadow rounded" src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h3>${meal.strMeal}</h3>
        </div>
        <div class="col-md-8">
          <h5>Instructions</h5>
          <p>${meal.strInstructions}</p>
          <p><strong>Area:</strong> ${meal.strArea}</p>
          <p><strong>Category:</strong> ${meal.strCategory}</p>
          <h6>Ingredients:</h6>
          <p id="mealIngredients" class="d-flex flex-wrap"></p>
          <h6>Tags:</h6>
          <p id="mealTags" class="d-flex flex-wrap"></p>
          <button class="btn btn-success" id="sourceBtn">Source</button>
          <button class="btn btn-danger" id="youtubeBtn">Youtube</button>
        </div>
      </div>
    `;
    const ingredientsBox = document.getElementById('mealIngredients');
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim() !== '') {
        const span = document.createElement('span');
        span.className = 'badge bg-info text-dark m-1';
        span.textContent = `${measure} ${ing}`;
        ingredientsBox.appendChild(span);
      }
    }
    const tagsBox = document.getElementById('mealTags');
    if (meal.strTags) {
      meal.strTags.split(',').forEach(tag => {
        const span = document.createElement('span');
        span.className = 'badge bg-success text-white m-1';
        span.textContent = tag;
        tagsBox.appendChild(span);
      });
    }
    const sourceBtn = document.getElementById('sourceBtn');
    const youtubeBtn = document.getElementById('youtubeBtn');
    sourceBtn.style.display = meal.strSource ? 'inline-block' : 'none';
    youtubeBtn.style.display = meal.strYoutube ? 'inline-block' : 'none';
    if(meal.strSource) sourceBtn.onclick = () => window.open(meal.strSource, "_blank");
    if(meal.strYoutube) youtubeBtn.onclick = () => window.open(meal.strYoutube, "_blank");
    document.getElementById('closeSlideIcon').onclick = () => {
      this.lightContainer.style.display = 'none';
      this.pageContent.style.display = 'flex';
    };
  }
}

new CategoriesPage();
