import {totalCalories} from './tracker.js';

export function loadDashboard(){

document.getElementById('calories').textContent =
totalCalories();

}


const goalBar = document.getElementById('goal-bar');

const calories = totalCalories();

const percent = Math.min((calories / 2000) * 100,100);

goalBar.style.width = percent + "%";