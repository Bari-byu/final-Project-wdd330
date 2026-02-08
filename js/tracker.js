import {Storage} from './storage.js';

export function addMeal(meal){

const meals = Storage.get('meals');

meals.push(meal);

Storage.save('meals',meals);
}


export function totalCalories(){

const meals = Storage.get('meals');

return meals.reduce((sum,m)=>sum+m.calories,0);
}
