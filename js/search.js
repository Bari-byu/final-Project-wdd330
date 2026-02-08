import {searchFood, searchExercise} from './api.js';
import {addMeal} from './tracker.js';

const foodBtn = document.getElementById('food-btn');
const exerciseBtn = document.getElementById('exercise-btn');

foodBtn.addEventListener('click', async () => {

const query = document.getElementById('food-input').value;

const data = await searchFood(query);

const container = document.getElementById('food-results');

container.innerHTML = `
<div class="card animate">
<h3>${query}</h3>
<p>Calories: ${Math.round(data.calories)}</p>
<p>Protein: ${Math.round(data.totalNutrients.PROCNT?.quantity || 0)}g</p>

<button id="save-meal">Save Meal</button>
</div>
`;

document.getElementById('save-meal')
.addEventListener('click',()=>{

addMeal({
mealName:query,
calories:Math.round(data.calories),
protein:data.totalNutrients.PROCNT?.quantity || 0,
carbs:data.totalNutrients.CHOCDF?.quantity || 0,
fat:data.totalNutrients.FAT?.quantity || 0,
date:new Date().toISOString()
});

alert("Meal Saved!");

});

});

exerciseBtn.addEventListener('click', async () => {

const query = document.getElementById('exercise-input').value;

const exercises = await searchExercise(query);

const container = document.getElementById('exercise-results');

container.innerHTML = exercises.slice(0,6).map(ex=>`

<div class="card animate">

<h3>${ex.name}</h3>
<p>Target: ${ex.target}</p>
<p>Equipment: ${ex.equipment}</p>

<img src="${ex.gifUrl}" width="120">

</div>

`).join('');

});