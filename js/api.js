const EDAMAM_ID = "YOUR_ID";
const EDAMAM_KEY = "YOUR_KEY";

const RAPID_KEY = "YOUR_RAPIDAPI_KEY";

export async function searchFood(food){

const res = await fetch(
`https://api.edamam.com/api/nutrition-data?app_id=${EDAMAM_ID}&app_key=${EDAMAM_KEY}&ingr=${food}`
);

return await res.json();
}


export async function searchExercise(name){

const res = await fetch(
`https://exercisedb.p.rapidapi.com/exercises/name/${name}`,
{
headers:{
'X-RapidAPI-Key':RAPID_KEY,
'X-RapidAPI-Host':'exercisedb.p.rapidapi.com'
}
});

return await res.json();
}
