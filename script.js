const API_URL = 'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=1'
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280'
const SEARCH_API = 'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query='
// NEW: Placeholder image for movies without a poster
const PLACEHOLDER_IMG = 'https://via.placeholder.com/300x450?text=Poster+Not+Available'; 


const main = document.getElementById('main')
const form = document.getElementById('form')
const search = document.getElementById('search')

// Get initial movies
getMovies(API_URL)

async function getMovies(url) {
    const res = await fetch(url)
    const data = await res.json()

    showMovies(data.results)
}

// Function from previous step: Simulates ticket prices
function getTicketPrices() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const basePrice = Math.floor(Math.random() * 6) + 10; 

    let prices = {};
    days.forEach(day => {
        let price = basePrice;
        
        if (day === 'Fri' || day === 'Sat' || day === 'Sun') {
            price += Math.random() < 0.5 ? 2 : 3;
        } else if (day === 'Tue') {
             price -= 1; 
        }
        
        prices[day] = `$${price.toFixed(2)}`;
    });
    return prices;
}

function showMovies(movies) {
    main.innerHTML = ''

    // NEW: Display 'No Results' message if array is empty
    if (movies.length === 0) {
        main.innerHTML = `
            <div class="no-results">
                <h1>No results found. Try another search term! 😥</h1>
            </div>
        `;
        return; 
    }

    movies.forEach((movie) => {
        // UPDATED: Destructuring to include release_date and original_language
        const { title, poster_path, vote_average, overview, release_date, original_language } = movie

        // NEW: Determine the correct image source (use placeholder if poster_path is null)
        const imgSrc = poster_path 
            ? IMG_PATH + poster_path 
            : PLACEHOLDER_IMG; 

        // NEW: Get the release year (first 4 characters)
        const releaseYear = release_date ? release_date.substring(0, 4) : 'N/A';
        // Simple uppercase for language display
        const language = original_language ? original_language.toUpperCase() : 'N/A';


        // Ticket Price logic from previous step
        const prices = getTicketPrices();
        const priceList = Object.entries(prices)
            .map(([day, price]) => `<p><span>${day}:</span> <span>${price}</span></p>`)
            .join('');
        
        const movieEl = document.createElement('div')
        movieEl.classList.add('movie')

        movieEl.innerHTML = `
            <img src="${imgSrc}" alt="${title}">
            <div class="movie-info">
                <h3>${title}</h3>
                <div class="details-row">
                    <p>
                        ${language} (${releaseYear})
                    </p>
                    <span class="${getClassByRate(vote_average)}">${vote_average}</span>
                </div>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                ${overview}
                
                <button class="price-btn" data-prices='${priceList}'>Show Prices</button>
                <div class="price-details"></div>
            </div>
        `
        main.appendChild(movieEl)
    })
    
    // Add Event Listeners for the Price Buttons
    document.querySelectorAll('.price-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const btn = e.target;
            const detailsDiv = btn.nextElementSibling;
            const pricesHTML = btn.getAttribute('data-prices');

            if (detailsDiv.style.maxHeight && detailsDiv.style.maxHeight !== "0px") {
                detailsDiv.style.maxHeight = "0px";
                btn.textContent = 'Show Prices';
            } else {
                detailsDiv.innerHTML = pricesHTML;
                detailsDiv.style.maxHeight = detailsDiv.scrollHeight + 50 + "px"; 
                btn.textContent = 'Hide Prices';
            }
            e.stopPropagation(); 
        });
    });
}

function getClassByRate(vote) {
    if(vote >= 8) {
        return 'green'
    } else if(vote >= 5) {
        return 'orange'
    } else {
        return 'red'
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const searchTerm = search.value

    if(searchTerm && searchTerm !== '') {
        getMovies(SEARCH_API + searchTerm)

        search.value = ''
    } else {
        window.location.reload()
    }
})