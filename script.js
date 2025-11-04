const apiKey = "7143936e";
const apiUrl = "http://www.omdbapi.com/";

const inpSearch = document.getElementById('inpSearch');
const btnSearch = document.getElementById('btnSearch');
const results = document.getElementById('results');

btnSearch.addEventListener('click', searchMovies);

async function searchMovies(){
    const movieName = inpSearch.value;

    const url = `${apiUrl}?apikey=${apiKey}&s=${movieName}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
        data.Search.forEach(movie => {
            displayMovie(movie);
        });
    } else {
        results.innerHTML = `<p>Filme não encontrado!</p>`;
    }
}

function displayMovie(movie) {
    const movieCard = document.createElement('div');
    movieCard.className = 'movieCard';

    const posterUrl = movie.Poster;

    movieCard.innerHTML = `
            <img src="${posterUrl}" alt="${movie.Title}">
            <div class="movieInfos">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
            </div>`;

    results.appendChild(movieCard);
}