/* =====================================================
   VENOMIX JAVASCRIPT
===================================================== */


/* ================= MOVIE DATA ================= */

const movies = {

    trending: [

        {
            title: "Interstellar",
            year: "2014",
            rating: "8.7",
            image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
            genre: "Sci-Fi"
        },

        {
            title: "Inception",
            year: "2010",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Thriller"
        },

        {
            title: "The Dark Knight",
            year: "2008",
            rating: "9.0",
            image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
            genre: "Action"
        },

        {
            title: "Avatar",
            year: "2009",
            rating: "7.9",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Fantasy"
        },

        {
            title: "Spider-Man",
            year: "2021",
            rating: "8.2",
            image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=600",
            genre: "Action"
        },

        {
            title: "Joker",
            year: "2019",
            rating: "8.4",
            image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=600",
            genre: "Drama"
        },

        {
            title: "Avengers",
            year: "2019",
            rating: "8.4",
            image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600",
            genre: "Action"
        }

    ],


    topRated: [

        {
            title: "The Shawshank Redemption",
            year: "1994",
            rating: "9.3",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
            genre: "Drama"
        },

        {
            title: "The Godfather",
            year: "1972",
            rating: "9.2",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Crime"
        },

        {
            title: "Forrest Gump",
            year: "1994",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
            genre: "Drama"
        },

        {
            title: "Fight Club",
            year: "1999",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
            genre: "Drama"
        },

        {
            title: "Pulp Fiction",
            year: "1994",
            rating: "8.9",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Crime"
        },

        {
            title: "The Matrix",
            year: "1999",
            rating: "8.7",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Sci-Fi"
        }

    ],


    newReleases: [

        {
            title: "Dune",
            year: "2024",
            rating: "8.6",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Sci-Fi"
        },

        {
            title: "Oppenheimer",
            year: "2023",
            rating: "8.9",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
            genre: "Biography"
        },

        {
            title: "Barbie",
            year: "2023",
            rating: "7.2",
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
            genre: "Comedy"
        },

        {
            title: "The Batman",
            year: "2022",
            rating: "7.8",
            image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
            genre: "Action"
        },

        {
            title: "Top Gun",
            year: "2022",
            rating: "8.3",
            image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600",
            genre: "Action"
        },

        {
            title: "No Time To Die",
            year: "2021",
            rating: "7.3",
            image: "https://images.unsplash.com/photo-1517638851339-a711cfcf3279?w=600",
            genre: "Action"
        },

        {
            title: "Tenet",
            year: "2020",
            rating: "7.3",
            image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600",
            genre: "Thriller"
        }

    ],


    recommended: [

        {
            title: "Gladiator",
            year: "2000",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600",
            genre: "Action"
        },

        {
            title: "The Prestige",
            year: "2006",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
            genre: "Mystery"
        },

        {
            title: "Whiplash",
            year: "2014",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
            genre: "Drama"
        },

        {
            title: "Parasite",
            year: "2019",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Thriller"
        },

        {
            title: "La La Land",
            year: "2016",
            rating: "8.0",
            image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
            genre: "Romance"
        },

        {
            title: "The Departed",
            year: "2006",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600",
            genre: "Crime"
        }

    ],


    continueWatching: [

        {
            title: "Interstellar",
            year: "2014",
            rating: "8.7",
            image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
            genre: "Sci-Fi"
        },

        {
            title: "Inception",
            year: "2010",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Thriller"
        },

        {
            title: "The Dark Knight",
            year: "2008",
            rating: "9.0",
            image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
            genre: "Action"
        },

        {
            title: "Avatar",
            year: "2009",
            rating: "7.9",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Fantasy"
        }

    ]

};


/* ================= CREATE MOVIE CARD ================= */

function createMovieCard(movie) {

    return `
        <article class="movie-card">

            <div class="movie-image">

                <img
                    src="${movie.image}"
                    alt="${movie.title}"
                    loading="lazy"
                >

                <div class="movie-rating">
                    ⭐ ${movie.rating}
                </div>

            </div>

            <div class="movie-info">

                <h3>
                    ${movie.title}
                </h3>

                <p>
                    ${movie.year} • ${movie.genre}
                </p>

                <button
                    class="watch-btn"
                    onclick="watchMovie('${movie.title}')">
                    ▶ Watch Now
                </button>

            </div>

        </article>
    `;
}


/* ================= LOAD MOVIES ================= */

function loadMovies() {

    const sections = {

        "trending-list": movies.trending,

        "top-rated-list": movies.topRated,

        "new-list": movies.newReleases,

        "recommended-list": movies.recommended,

        "continue-list": movies.continueWatching

    };


    Object.keys(sections).forEach(id => {

        const container =
            document.getElementById(id);

        if (!container) return;

        container.innerHTML =
            sections[id]
                .map(movie => createMovieCard(movie))
                .join("");

    });

}


/* ================= MOVIE SCROLL ================= */

function scrollMovies(id, direction) {

    const container =
        document.getElementById(id);

    if (!container) return;

    const amount = 500;

    container.scrollBy({

        left: direction * amount,

        behavior: "smooth"

    });

}


/* ================= WATCH MOVIE ================= */

function watchMovie(title) {

    alert(
        `You selected "${title}".\n\nTrailer feature can be connected to YouTube later.`
    );

}


/* ================= SECTION SCROLL ================= */

function scrollToSection(id) {

    const section =
        document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


/* ================= THEME ================= */

const themeBtn =
    document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light");

    if (
        document.body.classList.contains("light")
    ) {

        themeBtn.textContent = "☀️";

        localStorage.setItem(
            "theme",
            "light"
        );

    } else {

        themeBtn.textContent = "🌙";

        localStorage.setItem(
            "theme",
            "dark"
        );

    }

});


/* ================= LOAD SAVED THEME ================= */

if (
    localStorage.getItem("theme") === "light"
) {

    document.body.classList.add("light");

    themeBtn.textContent = "☀️";

}


/* ================= AUTH MODAL ================= */

const modal =
    document.getElementById("authModal");

const loginBtn =
    document.getElementById("loginBtn");

const signupBtn =
    document.getElementById("signupBtn");

const logoutBtn =
    document.getElementById("logoutBtn");

const closeModal =
    document.getElementById("closeModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalSubtitle =
    document.getElementById("modalSubtitle");

const nameField =
    document.getElementById("nameField");

const authName =
    document.getElementById("authName");

const authForm =
    document.getElementById("authForm");

const switchAuth =
    document.getElementById("switchAuth");

const switchText =
    document.getElementById("switchText");


let isSignup = false;


/* ================= OPEN LOGIN ================= */

loginBtn.addEventListener("click", function () {

    isSignup = false;

    updateAuthModal();

    modal.classList.add("active");

});


/* ================= OPEN SIGNUP ================= */

signupBtn.addEventListener("click", function () {

    isSignup = true;

    updateAuthModal();

    modal.classList.add("active");

});


/* ================= CLOSE MODAL ================= */

closeModal.addEventListener("click", function () {

    modal.classList.remove("active");

});


/* ================= CLICK OUTSIDE MODAL ================= */

modal.addEventListener("click", function (event) {

    if (event.target === modal) {

        modal.classList.remove("active");

    }

});


/* ================= UPDATE AUTH MODAL ================= */

function updateAuthModal() {

    if (isSignup) {

        modalTitle.textContent =
            "Create Account";

        modalSubtitle.textContent =
            "Join the VENOMIX community";

        nameField.style.display =
            "block";

        authName.required = true;

        authForm.querySelector(
            ".primary-btn"
        ).textContent =
            "Sign Up";

        switchText.textContent =
            "Already have an account?";

        switchAuth.textContent =
            "Sign In";

    } else {

        modalTitle.textContent =
            "Sign In";

        modalSubtitle.textContent =
            "Welcome back to VENOMIX";

        nameField.style.display =
            "none";

        authName.required = false;

        authForm.querySelector(
            ".primary-btn"
        ).textContent =
            "Sign In";

        switchText.textContent =
            "Don't have an account?";

        switchAuth.textContent =
            "Sign Up";

    }

}


/* ================= SWITCH LOGIN / SIGNUP ================= */

switchAuth.addEventListener("click", function () {

    isSignup = !isSignup;

    updateAuthModal();

});


/* ================= AUTH SUBMIT ================= */

authForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email =
        document.getElementById("authEmail").value;

    if (isSignup) {

        localStorage.setItem(
            "venomixUser",
            email
        );

        alert(
            "Account created successfully!"
        );

    } else {

        localStorage.setItem(
            "venomixUser",
            email
        );

        alert(
            "Signed in successfully!"
        );

    }

    modal.classList.remove("active");

    updateLoginState();

    authForm.reset();

});


/* ================= LOGIN STATE ================= */

function updateLoginState() {

    const user =
        localStorage.getItem("venomixUser");

    if (user) {

        loginBtn.style.display =
            "none";

        signupBtn.style.display =
            "none";

        logoutBtn.style.display =
            "block";

    } else {

        loginBtn.style.display =
            "block";

        signupBtn.style.display =
            "block";

        logoutBtn.style.display =
            "none";

    }

}


/* ================= LOGOUT ================= */

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem(
        "venomixUser"
    );

    updateLoginState();

    alert(
        "You have been logged out."
    );

});


/* ================= SEARCH ================= */

const searchInput =
    document.getElementById("searchInput");

searchInput.addEventListener(
    "input",
    function () {

        const search =
            this.value.toLowerCase().trim();

        if (!search) {

            loadMovies();

            return;

        }


        const allMovies = [

            ...movies.trending,

            ...movies.topRated,

            ...movies.newReleases,

            ...movies.recommended,

            ...movies.continueWatching

        ];


        const uniqueMovies = [];

        const names = new Set();


        allMovies.forEach(movie => {

            if (!names.has(movie.title)) {

                names.add(movie.title);

                uniqueMovies.push(movie);

            }

        });


        const results =
            uniqueMovies.filter(movie =>

                movie.title
                    .toLowerCase()
                    .includes(search)

            );


        document.querySelectorAll(
            ".movie-list"
        ).forEach(container => {

            container.innerHTML = "";

        });


        const firstSection =
            document.getElementById(
                "trending-list"
            );


        if (results.length === 0) {

            firstSection.innerHTML = `
                <div class="no-results">
                    No movies found for "${this.value}"
                </div>
            `;

        } else {

            firstSection.innerHTML =
                results
                    .map(movie =>
                        createMovieCard(movie)
                    )
                    .join("");

        }

        scrollToSection("trending");

    }
);


/* ================= CONTACT FORM ================= */

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        alert(
            "Thank you! Your message has been sent."
        );

        contactForm.reset();

    }
);


/* ================= LOADING SCREEN ================= */

window.addEventListener("load", function () {

    setTimeout(function () {

        const loader =
            document.getElementById("loader");

        if (loader) {

            loader.classList.add("hide");

        }

    }, 1000);

});


/* BACKUP LOADER */

setTimeout(function () {

    const loader =
        document.getElementById("loader");

    if (loader) {

        loader.classList.add("hide");

    }

}, 2000);


/* ================= INITIALIZE ================= */

loadMovies();

updateLoginState();