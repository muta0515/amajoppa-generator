const cooking = [
    "🔥 焼く",
    "🍟 揚げる"
];

const sweet = [
    "🍯 メープル",
    "🍯 はちみつ",
    "🥄 砂糖",
    "🟤 黒糖"
];

const salty = [
    "🥓 ベーコン",
    "🧀 チーズ",
    "🥩 生ハム",
    "🌿 塩昆布"
];

const seasoning = [
    "🧂 塩",
    "🍶 醤油",
    "🥣 味噌"
];

const accent = [
    "🧈 バター",
    "⚫ 黒胡椒",
    "✨ シナモン"
];

const finish = [
    "🙂 そのまま",
    "🔥 軽く焦がす",
    "🧈 焦がしバター"
];

function randomItem(array){
    return array[Math.floor(Math.random()*array.length)];
}
const button = document.querySelector("button");
const result = document.getElementById("result");

let currentRecipe = null;

button.addEventListener("click", () => {

    const food = document.querySelector('input[name="food"]:checked').value;
currentRecipe = {
    food,
    cooking: randomItem(cooking),
    sweet: randomItem(sweet),
    salty: randomItem(salty),
    seasoning: randomItem(seasoning),
    accent: randomItem(accent),
    finish: randomItem(finish)
};
    result.innerHTML = `
<h2>${currentRecipe.food}</h2>

<p>${currentRecipe.cooking}</p>

<p>${currentRecipe.sweet}</p>

<p>${currentRecipe.salty}</p>

<p>${currentRecipe.seasoning}</p>

<p>${currentRecipe.accent}</p>

<p>${currentRecipe.finish}</p>
`;

});