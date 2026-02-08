import {Storage} from './storage.js';

const mealForm = document.getElementById('meal-form');
const workoutForm = document.getElementById('workout-form');

function renderMeals(){

const meals = Storage.get('meals');

document.getElementById('meal-list').innerHTML =
meals.map(m=>`

<div class="card">
<h4>${m.mealName}</h4>
<p>${m.calories} calories</p>
</div>

`).join('');
}

function renderWorkouts(){

const workouts = Storage.get('workouts');

document.getElementById('workout-list').innerHTML =
workouts.map(w=>`

<div class="card">
<h4>${w.name}</h4>
<p>${w.duration} mins</p>
</div>

`).join('');
}

mealForm.addEventListener('submit',e=>{

e.preventDefault();

const meal = {

mealName:meal-name.value,
calories:+meal-calories.value,
protein:+protein.value,
carbs:+carbs.value,
fat:+fat.value,
date:new Date().toISOString()

};

const meals = Storage.get('meals');

meals.push(meal);

Storage.save('meals',meals);

renderMeals();

mealForm.reset();

});

workoutForm.addEventListener('submit',e=>{

e.preventDefault();

const workout = {

name:workout-name.value,
duration:+duration.value,
intensity:intensity.value,
date:new Date().toISOString()

};

const workouts = Storage.get('workouts');

workouts.push(workout);

Storage.save('workouts',workouts);

renderWorkouts();

workoutForm.reset();

});

renderMeals();
renderWorkouts();