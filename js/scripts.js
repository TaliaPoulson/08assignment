import { films } from "../data/films.js";

const posterCards = document.querySelector("#posterCards");
const gridButton = document.querySelector("#gridButton");
const listButton = document.querySelector("#listButton");

const totalFilms = films.length;

function makePosterUrl(number) {
    return `https://resources.dgmuvu.com/films/${number}.webp`;
}

function makeAltText(title) {
    return `${title} movie poster`;
}

const showGrid = () => {
    posterCards.className = "gridView";
    gridButton.className = "activeButton";
    listButton.className = "";
};

const showList = () => {
    posterCards.className = "listView";
    listButton.className = "activeButton";
    gridButton.className = "";
};

for (let index = 0; index < totalFilms; index++) {
    const film = films[index];

    const card = document.createElement("article");
    card.className = "posterCard";

    const image = document.createElement("img");
    image.src = makePosterUrl(index + 1);
    image.alt = makeAltText(film.title);

    const words = document.createElement("div");
    words.className = "posterWords";

    words.innerHTML = `
        <h2>${film.title}</h2>
        <p>Director: ${film.director}</p>
        <p>Producer: ${film.producer}</p>
        <p>Release Date: ${film.release_date}</p>
    `;

    card.appendChild(image);
    card.appendChild(words);
    posterCards.appendChild(card);
}

gridButton.className = "activeButton";

gridButton.addEventListener("click", showGrid);
listButton.addEventListener("click", showList);