async function searchMovie() {

    const movieName =
        document.getElementById("movieInput").value;

    const apiKey = "18390648";

    const url =
        `https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        const moviesContainer =
            document.getElementById("movies");

        moviesContainer.innerHTML = "";

        if (data.Response === "False") {

            moviesContainer.innerHTML =
                "<p>No movies found!</p>";

            return;
        }

        data.Search.forEach(movie => {

            const movieCard = `
                <div class="movie-card">
                    <img src="${movie.Poster}" alt="${movie.Title}">
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>
                </div>
            `;

            moviesContainer.innerHTML += movieCard;
        });

    } catch (error) {

        console.log(error);

        document.getElementById("movies").innerHTML =
            "Error fetching movies!";
    }
}