/* =====================================================
   VENOMIX JAVASCRIPT — STREAMING PLATFORM ENGINE
   Liquid Glass Nav, Notification Center, Multi-Profile,
   Theatre Hero Carousel, Movie Cards Hover Interaction,
   and Authentication Flow
===================================================== */

/* ================= FEATURED MOVIES (CINEMATIC HERO) ================= */

const featuredMovies = [
    {
        id: "feat-1",
        title: "INTERSTELLAR",
        badge: "🔥 #1 IN TRENDING TODAY",
        rating: "8.7",
        year: "2014",
        duration: "2h 49m",
        genre: "Sci-Fi / Adventure",
        synopsis: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft along with a team of researchers across a wormhole to find a new home for humanity.",
        backdrop: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1600&q=80"
    },
    {
        id: "feat-2",
        title: "INCEPTION",
        badge: "⭐ CRITICS' CHOICE PREMIERE",
        rating: "8.8",
        year: "2010",
        duration: "2h 28m",
        genre: "Sci-Fi / Mind-Bender",
        synopsis: "A skilled thief who steals corporate secrets through dream-sharing technology is offered a chance to have his criminal history erased as payment for the impossible: planting an idea into the mind of a powerful CEO.",
        backdrop: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600&q=80"
    },
    {
        id: "feat-3",
        title: "THE DARK KNIGHT",
        badge: "⚡ 4K ULTRA HD REMASTER",
        rating: "9.0",
        year: "2008",
        duration: "2h 32m",
        genre: "Action / Crime Thriller",
        synopsis: "When the menace known as the Joker unleashes chaos in Gotham City, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice and protect the innocent.",
        backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1600&q=80"
    },
    {
        id: "feat-4",
        title: "DUNE: PART TWO",
        badge: "🆕 NEW EXCLUSIVE RELEASE",
        rating: "8.6",
        year: "2024",
        duration: "2h 46m",
        genre: "Sci-Fi / Epic Saga",
        synopsis: "Paul Atreides unites with Chani and the Fremen while seeking vengeance against the conspirators who destroyed his family. Facing a choice between love and the fate of the universe, he strives to prevent a terrible future.",
        backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&q=80"
    },
    {
        id: "feat-5",
        title: "OPPENHEIMER",
        badge: "🏆 7 ACADEMY AWARDS WINNER",
        rating: "8.9",
        year: "2023",
        duration: "3h 00m",
        genre: "Biography / Historical Drama",
        synopsis: "The gripping story of American theoretical physicist J. Robert Oppenheimer, director of the Los Alamos Laboratory during the Manhattan Project, whose groundbreaking work changed the course of human history forever.",
        backdrop: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600&q=80"
    }
];


/* ================= MOVIE DATASETS ================= */

const movies = {
    trending: [
        {
            title: "Interstellar",
            year: "2014",
            rating: "8.7",
            image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
            genre: "Sci-Fi",
            description: "A team of explorers travels through a wormhole in space in an epic search for a new home for humanity."
        },
        {
            title: "Inception",
            year: "2010",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Thriller",
            description: "A thief who steals corporate secrets through dream-sharing is tasked with planting an idea into a CEO's mind."
        },
        {
            title: "The Dark Knight",
            year: "2008",
            rating: "9.0",
            image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
            genre: "Action",
            description: "Batman raises the stakes against organized crime as he faces the psychotic mastermind known as the Joker."
        },
        {
            title: "Avatar",
            year: "2009",
            rating: "7.9",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Fantasy",
            description: "A paraplegic Marine dispatched to Pandora becomes torn between his orders and protecting an alien civilization."
        },
        {
            title: "Spider-Man",
            year: "2021",
            rating: "8.2",
            image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=600",
            genre: "Action",
            description: "With his identity unmasked, Peter Parker turns to Doctor Strange, unleashing dangerous multiverse villains."
        },
        {
            title: "Joker",
            year: "2019",
            rating: "8.4",
            image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=600",
            genre: "Drama",
            description: "In Gotham City, mentally troubled comedian Arthur Fleck embarks on a dark downward spiral that inspires a revolution."
        },
        {
            title: "Avengers",
            year: "2019",
            rating: "8.4",
            image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=600",
            genre: "Action",
            description: "After devastating losses, the remaining Avengers assemble once more to undo Thanos's actions and restore balance."
        }
    ],

    topRated: [
        {
            title: "The Shawshank Redemption",
            year: "1994",
            rating: "9.3",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
            genre: "Drama",
            description: "Two imprisoned men bond over decades, discovering solace, hope, and eventual redemption within Shawshank prison."
        },
        {
            title: "The Godfather",
            year: "1972",
            rating: "9.2",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Crime",
            description: "The aging patriarch of an organized crime dynasty transfers control of his empire to his reluctant youngest son."
        },
        {
            title: "Forrest Gump",
            year: "1994",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
            genre: "Drama",
            description: "The history of the United States unfolds from the perspective of an Alabama man with kindness, innocence, and optimism."
        },
        {
            title: "Fight Club",
            year: "1999",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
            genre: "Drama",
            description: "An unfulfilled office worker and a soap maker form an underground fight club that spirals out of control."
        },
        {
            title: "Pulp Fiction",
            year: "1994",
            rating: "8.9",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Crime",
            description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four iconic tales of violence and humor."
        },
        {
            title: "The Matrix",
            year: "1999",
            rating: "8.7",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Sci-Fi",
            description: "A computer hacker discovers the world is an elaborate simulation controlled by machines and joins the human rebellion."
        }
    ],

    newReleases: [
        {
            title: "Dune: Part Two",
            year: "2024",
            rating: "8.6",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Sci-Fi",
            description: "Paul Atreides unites with Chani and the Fremen while seeking vengeance against those who destroyed his family."
        },
        {
            title: "Oppenheimer",
            year: "2023",
            rating: "8.9",
            image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
            genre: "Biography",
            description: "The dramatic story of American scientist J. Robert Oppenheimer and his role in the historic Manhattan Project."
        },
        {
            title: "Barbie",
            year: "2023",
            rating: "7.2",
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600",
            genre: "Comedy",
            description: "Barbie and Ken embark on a journey of self-discovery from the idyllic Barbieland into the complexities of the real world."
        },
        {
            title: "The Batman",
            year: "2022",
            rating: "7.8",
            image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
            genre: "Action",
            description: "Batman ventures into Gotham City's underworld when a sadistic killer leaves behind a trail of cryptic clues."
        },
        {
            title: "Top Gun: Maverick",
            year: "2022",
            rating: "8.3",
            image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600",
            genre: "Action",
            description: "After thirty years of service, Pete 'Maverick' Mitchell trains a detachment of Top Gun graduates for a dangerous mission."
        },
        {
            title: "No Time To Die",
            year: "2021",
            rating: "7.3",
            image: "https://images.unsplash.com/photo-1517638851339-a711cfcf3279?w=600",
            genre: "Action",
            description: "James Bond is pulled out of retirement to rescue a kidnapped scientist, leading him on the trail of a mysterious villain."
        },
        {
            title: "Tenet",
            year: "2020",
            rating: "7.3",
            image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600",
            genre: "Thriller",
            description: "Armed with only one word, a secret agent manipulates the flow of time to prevent an impending third World War."
        }
    ],

    recommended: [
        {
            title: "Gladiator",
            year: "2000",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600",
            genre: "Action",
            description: "A betrayed Roman general fights his way through the gladiatorial arena to avenge the murder of his family and emperor."
        },
        {
            title: "The Prestige",
            year: "2006",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
            genre: "Mystery",
            description: "Two rival magicians in 1890s London engage in a bitter feud to perform the ultimate teleportation illusion."
        },
        {
            title: "Whiplash",
            year: "2014",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
            genre: "Drama",
            description: "An ambitious young jazz drummer is pushed to his absolute mental and physical limits by an abusive music instructor."
        },
        {
            title: "Parasite",
            year: "2019",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Thriller",
            description: "A destitute family infiltrates the household of a wealthy clan, sparking a chain of unforeseen and shocking events."
        },
        {
            title: "La La Land",
            year: "2016",
            rating: "8.0",
            image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600",
            genre: "Romance",
            description: "A dedicated jazz pianist and an aspiring actress pursue their dreams in Los Angeles while navigating love and ambition."
        },
        {
            title: "The Departed",
            year: "2006",
            rating: "8.5",
            image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=600",
            genre: "Crime",
            description: "An undercover cop and a mole in the Massachusetts State Police race to discover each other's true identities."
        }
    ],

    continueWatching: [
        {
            title: "Interstellar",
            year: "2014",
            rating: "8.7",
            image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
            genre: "Sci-Fi",
            description: "Resume Cooper's voyage across the wormhole in search of a habitable world to ensure human survival."
        },
        {
            title: "Inception",
            year: "2010",
            rating: "8.8",
            image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
            genre: "Thriller",
            description: "Continue Cobb's intricate dream-heist inside the subconscious mind of Robert Fischer."
        },
        {
            title: "The Dark Knight",
            year: "2008",
            rating: "9.0",
            image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
            genre: "Action",
            description: "Resume Gotham's dark night as Batman battles the Joker to preserve hope and justice."
        },
        {
            title: "Avatar",
            year: "2009",
            rating: "7.9",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
            genre: "Fantasy",
            description: "Continue Jake Sully's journey discovering the Na'vi connection to the bioluminescent forests of Pandora."
        }
    ]
};


/* ================= NOTIFICATION DATA ================= */

let notifications = [
    {
        id: "n1",
        title: "Dune: Part Two is Now Available",
        desc: "Stream the epic sequel in 4K UHD with Dolby Atmos audio.",
        time: "2 hours ago",
        icon: "🎬",
        unread: true
    },
    {
        id: "n2",
        title: "Oppenheimer Reaches #1 Trending",
        desc: "Over 2.5 million fans are streaming Christopher Nolan's masterpiece.",
        time: "5 hours ago",
        icon: "🔥",
        unread: true
    },
    {
        id: "n3",
        title: "Recommended: The Prestige",
        desc: "Based on your interest in Inception & Interstellar.",
        time: "1 day ago",
        icon: "🎯",
        unread: true
    },
    {
        id: "n4",
        title: "Ultra HD HDR Streaming Enabled",
        desc: "Your device is now streaming with adaptive bitrate 4K HDR.",
        time: "2 days ago",
        icon: "⚡",
        unread: false
    },
    {
        id: "n5",
        title: "Cross-Device Watchlist Synchronized",
        desc: "Your saved movies are ready to resume anytime.",
        time: "3 days ago",
        icon: "🍿",
        unread: false
    }
];

/* ================= USER PROFILES ================= */

const defaultProfiles = [
    {
        id: "p1",
        name: "Alex",
        fullName: "Alex Hunter",
        avatar: "🦊",
        color: "linear-gradient(135deg, #ff416c, #ff4b2b)",
        email: "alex@venomix.stream",
        badge: "⭐ VIP PREMIUM"
    },
    {
        id: "p2",
        name: "Venom",
        fullName: "Venom Studio",
        avatar: "⚡",
        color: "linear-gradient(135deg, #e50914, #8b0000)",
        email: "venom@venomix.stream",
        badge: "🔥 ACTION VIP"
    },
    {
        id: "p3",
        name: "Cyber",
        fullName: "Cyber Voyager",
        avatar: "🚀",
        color: "linear-gradient(135deg, #00c6ff, #0072ff)",
        email: "cyber@venomix.stream",
        badge: "🛸 SCI-FI PRO"
    },
    {
        id: "p4",
        name: "Kids",
        fullName: "Kids Zone",
        avatar: "🍿",
        color: "linear-gradient(135deg, #f7971e, #ffd200)",
        email: "kids@venomix.stream",
        badge: "🧸 FAMILY SAFE"
    }
];

let activeProfileIndex = 0;


/* ================= THEATRE HERO CAROUSEL ================= */

let currentHeroIndex = 0;
let heroAutoTimer = null;

const heroStage = document.getElementById("heroStage");
const heroBackdrop = document.getElementById("heroBackdrop");
const heroBadge = document.getElementById("heroBadge");
const heroTitle = document.getElementById("heroTitle");
const heroRating = document.getElementById("heroRating");
const heroYear = document.getElementById("heroYear");
const heroDuration = document.getElementById("heroDuration");
const heroGenre = document.getElementById("heroGenre");
const heroSynopsis = document.getElementById("heroSynopsis");
const heroWatchBtn = document.getElementById("heroWatchBtn");
const heroListBtn = document.getElementById("heroListBtn");
const heroListIcon = document.getElementById("heroListIcon");
const heroListText = document.getElementById("heroListText");
const heroPrevBtn = document.getElementById("heroPrevBtn");
const heroNextBtn = document.getElementById("heroNextBtn");
const heroIndicators = document.getElementById("heroIndicators");

function getMyList() {
    try {
        const saved = localStorage.getItem("venomixMyList");
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        return [];
    }
}

function toggleMyList(movieTitle) {
    const user = localStorage.getItem("venomixUser");

    if (!user) {
        alert("Please sign up or sign in to save movies to your watchlist!");
        openAuthModal(true);
        return;
    }

    let list = getMyList();
    const index = list.indexOf(movieTitle);

    if (index > -1) {
        list.splice(index, 1);
        localStorage.setItem("venomixMyList", JSON.stringify(list));
        updateHeroListButton(false);
        alert(`Removed "${movieTitle}" from your watchlist.`);
    } else {
        list.push(movieTitle);
        localStorage.setItem("venomixMyList", JSON.stringify(list));
        updateHeroListButton(true);
        alert(`Added "${movieTitle}" to your watchlist!`);
    }
}

function updateHeroListButton(isInList) {
    if (!heroListBtn) return;

    if (isInList) {
        heroListBtn.classList.add("in-list");
        if (heroListIcon) heroListIcon.textContent = "✓";
        if (heroListText) heroListText.textContent = "In My List";
    } else {
        heroListBtn.classList.remove("in-list");
        if (heroListIcon) heroListIcon.textContent = "+";
        if (heroListText) heroListText.textContent = "My List";
    }
}

function renderHeroSlide(index) {
    if (!featuredMovies[index]) return;

    const movie = featuredMovies[index];
    currentHeroIndex = index;

    if (heroBackdrop) {
        heroBackdrop.style.opacity = "0.2";

        setTimeout(() => {
            heroBackdrop.style.backgroundImage = `url('${movie.backdrop}')`;
            heroBackdrop.style.opacity = "1";
        }, 150);
    }

    if (heroBadge) heroBadge.textContent = movie.badge;
    if (heroTitle) heroTitle.textContent = movie.title;
    if (heroRating) heroRating.textContent = `⭐ ${movie.rating}`;
    if (heroYear) heroYear.textContent = movie.year;
    if (heroDuration) heroDuration.textContent = movie.duration;
    if (heroGenre) heroGenre.textContent = movie.genre;
    if (heroSynopsis) heroSynopsis.textContent = movie.synopsis;

    const myList = getMyList();
    updateHeroListButton(myList.includes(movie.title));

    if (heroIndicators) {
        heroIndicators.querySelectorAll(".indicator-dot").forEach((dot, idx) => {
            dot.classList.toggle("active", idx === index);
        });
    }
}

function initHeroCarousel() {
    if (!heroIndicators) return;

    heroIndicators.innerHTML = featuredMovies
        .map((_, i) => `
            <button
                type="button"
                class="indicator-dot ${i === 0 ? "active" : ""}"
                aria-label="Go to movie ${i + 1}"
                onclick="goToHeroSlide(${i})">
            </button>
        `)
        .join("");

    renderHeroSlide(0);
    startHeroAutoPlay();

    if (heroPrevBtn) {
        heroPrevBtn.addEventListener("click", () => {
            const nextIndex =
                (currentHeroIndex - 1 + featuredMovies.length) %
                featuredMovies.length;

            renderHeroSlide(nextIndex);
            resetHeroAutoPlay();
        });
    }

    if (heroNextBtn) {
        heroNextBtn.addEventListener("click", () => {
            const nextIndex =
                (currentHeroIndex + 1) % featuredMovies.length;

            renderHeroSlide(nextIndex);
            resetHeroAutoPlay();
        });
    }

    if (heroWatchBtn) {
        heroWatchBtn.addEventListener("click", () => {
            const currentMovie = featuredMovies[currentHeroIndex];
            watchMovie(currentMovie.title);
        });
    }

    if (heroListBtn) {
        heroListBtn.addEventListener("click", () => {
            const currentMovie = featuredMovies[currentHeroIndex];
            toggleMyList(currentMovie.title);
        });
    }

    if (heroStage) {
        heroStage.addEventListener("mouseenter", stopHeroAutoPlay);
        heroStage.addEventListener("mouseleave", startHeroAutoPlay);
    }
}

function goToHeroSlide(index) {
    renderHeroSlide(index);
    resetHeroAutoPlay();
}

function startHeroAutoPlay() {
    stopHeroAutoPlay();

    heroAutoTimer = setInterval(() => {
        const nextIndex =
            (currentHeroIndex + 1) % featuredMovies.length;

        renderHeroSlide(nextIndex);
    }, 5500);
}

function stopHeroAutoPlay() {
    if (heroAutoTimer) {
        clearInterval(heroAutoTimer);
        heroAutoTimer = null;
    }
}

function resetHeroAutoPlay() {
    stopHeroAutoPlay();
    startHeroAutoPlay();
}


/* ================= NOTIFICATION SYSTEM ================= */

const notifBtn = document.getElementById("notifBtn");
const notifBadge = document.getElementById("notifBadge");
const notifDropdown = document.getElementById("notifDropdown");
const notifList = document.getElementById("notifList");
const unreadCount = document.getElementById("unreadCount");
const markAllReadBtn = document.getElementById("markAllReadBtn");

function renderNotifications() {
    if (!notifList) return;

    notifList.innerHTML = notifications.map(n => `
        <div
            class="notif-item ${n.unread ? "unread" : ""}"
            onclick="markNotificationRead('${n.id}')">
            <div class="notif-icon">${n.icon}</div>
            <div class="notif-content">
                <div class="notif-title">${n.title}</div>
                <div class="notif-desc">${n.desc}</div>
                <div class="notif-time">${n.time}</div>
            </div>
        </div>
    `).join("");

    const unread = notifications.filter(n => n.unread).length;

    if (unreadCount) {
        unreadCount.textContent =
            unread > 0 ? `${unread} New` : "All Read";
    }

    if (notifBadge) {
        if (unread > 0) {
            notifBadge.textContent = unread;
            notifBadge.classList.remove("hide");
        } else {
            notifBadge.classList.add("hide");
        }
    }
}

function markNotificationRead(id) {
    const item = notifications.find(n => n.id === id);

    if (item && item.unread) {
        item.unread = false;
        renderNotifications();
    }
}

function markAllNotificationsRead() {
    notifications.forEach(n => {
        n.unread = false;
    });

    renderNotifications();
}

if (notifBtn) {
    notifBtn.addEventListener("click", event => {
        event.stopPropagation();
        closeAllDropdowns(notifDropdown);

        if (notifDropdown) {
            notifDropdown.classList.toggle("active");
        }
    });
}

if (markAllReadBtn) {
    markAllReadBtn.addEventListener("click", markAllNotificationsRead);
}


/* ================= PROFILE & SWITCHER SYSTEM ================= */

const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");
const navAvatar = document.getElementById("navAvatar");
const navProfileName = document.getElementById("navProfileName");
const menuCurrentAvatar = document.getElementById("menuCurrentAvatar");
const menuProfileName = document.getElementById("menuProfileName");
const menuProfileEmail = document.getElementById("menuProfileEmail");
const profileSwitchGrid = document.getElementById("profileSwitchGrid");

function initProfileSystem() {
    const savedIndex = localStorage.getItem("venomixActiveProfile");

    if (savedIndex !== null) {
        activeProfileIndex = parseInt(savedIndex, 10) || 0;
    }

    renderActiveProfile();
    renderProfileSwitcher();
}

function renderActiveProfile() {
    const userJson = localStorage.getItem("venomixUser");
    let loggedUser = null;

    if (userJson) {
        try {
            loggedUser = JSON.parse(userJson);
        } catch (e) {
            loggedUser = {
                name: userJson,
                email: `${userJson}@stream.com`
            };
        }
    }

    const current =
        defaultProfiles[activeProfileIndex] || defaultProfiles[0];

    const displayName = loggedUser ? loggedUser.name : current.name;
    const displayEmail = loggedUser ? loggedUser.email : current.email;

    if (navAvatar) {
        navAvatar.textContent = current.avatar;
        navAvatar.style.background = current.color;
    }

    if (navProfileName) {
        navProfileName.textContent = displayName;
    }

    if (menuCurrentAvatar) {
        menuCurrentAvatar.textContent = current.avatar;
        menuCurrentAvatar.style.background = current.color;
    }

    if (menuProfileName) {
        menuProfileName.textContent = displayName;
    }

    if (menuProfileEmail) {
        menuProfileEmail.textContent = displayEmail;
    }
}

function renderProfileSwitcher() {
    if (!profileSwitchGrid) return;

    profileSwitchGrid.innerHTML = defaultProfiles.map((profile, index) => `
        <div
            class="profile-switch-card ${index === activeProfileIndex ? "active" : ""}"
            onclick="switchProfile(${index})">
            <div
                class="profile-switch-avatar"
                style="background: ${profile.color};">
                ${profile.avatar}
            </div>
            <span class="profile-switch-name">${profile.name}</span>
        </div>
    `).join("");
}

function switchProfile(index) {
    if (!defaultProfiles[index]) return;

    activeProfileIndex = index;
    localStorage.setItem("venomixActiveProfile", index);

    renderActiveProfile();
    renderProfileSwitcher();
}

if (profileBtn) {
    profileBtn.addEventListener("click", event => {
        event.stopPropagation();
        closeAllDropdowns(profileDropdown);

        if (profileDropdown) {
            profileDropdown.classList.toggle("active");
        }
    });
}

/* ================= CLOSE DROPDOWNS ON OUTSIDE CLICK ================= */

function closeAllDropdowns(exceptElement) {
    if (notifDropdown && notifDropdown !== exceptElement) {
        notifDropdown.classList.remove("active");
    }

    if (profileDropdown && profileDropdown !== exceptElement) {
        profileDropdown.classList.remove("active");
    }
}

window.addEventListener("click", () => {
    closeAllDropdowns(null);
});

if (notifDropdown) {
    notifDropdown.addEventListener("click", event => event.stopPropagation());
}

if (profileDropdown) {
    profileDropdown.addEventListener("click", event => event.stopPropagation());
}


/* ================= CREATE MOVIE CARD ================= */

function createMovieCard(movie) {
    const description = movie.description ||
        "Stream this critically acclaimed movie in 4K Ultra HD on VENOMIX.";

    return `
        <article class="movie-card">
            <div class="movie-image">
                <img
                    src="${movie.image}"
                    alt="${movie.title}"
                    loading="lazy">
                <div class="movie-rating">
                    ⭐ ${movie.rating}
                </div>
            </div>

            <div class="movie-info">
                <div class="movie-header-info">
                    <h3 class="movie-card-title">${movie.title}</h3>
                    <p class="movie-meta-line">
                        ${movie.year} •
                        <span class="card-genre-pill">${movie.genre}</span>
                    </p>
                </div>

                <p class="movie-desc">${description}</p>

                <button
                    type="button"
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
        const container = document.getElementById(id);

        if (!container) return;

        container.innerHTML = sections[id]
            .map(movie => createMovieCard(movie))
            .join("");
    });
}


/* ================= MOVIE HORIZONTAL SCROLL ================= */

function scrollMovies(id, direction) {
    const container = document.getElementById(id);

    if (!container) return;

    container.scrollBy({
        left: direction * 540,
        behavior: "smooth"
    });
}


/* ================= PROMISE-BASED TRAILER PLAYER ================= */

// Trailer IDs are mapped to the movie titles displayed by the demo.
// Check that the selected YouTube videos are still available.
const trailerIds = {
    "interstellar": "zSWdZVtXT7E",
    "inception": "YoHD9XEInc0",
    "the dark knight": "EXeTwQWrcwY",
    "avatar": "5PSNL1qE6VY",
    "spider-man": "JfVOs4VSpmA",
    "spider-man: no way home": "JfVOs4VSpmA",
    "joker": "t433PEQGErc",
    "avengers": "TcMBFSGVi1c",
    "the shawshank redemption": "NmzuHjWmXOc",
    "the godfather": "sY1S34973zA",
    "forrest gump": "bLvqoHBptjg",
    "fight club": "BdJKm16Co6M",
    "pulp fiction": "s7EdQ4FqbhY",
    "the matrix": "vKQi3bBA1y8",
    "dune: part two": "Way9Dexny3w",
    "oppenheimer": "uYPbbksJxIg",
    "barbie": "pBk4NYhWNMM",
    "the batman": "mqqft2x_Aa4",
    "top gun: maverick": "qSqVVswa420",
    "no time to die": "9m2T4qZG3Z4",
    "tenet": "L3pk_TBkihU",
    "gladiator": "P5ieIbInFpg",
    "the prestige": "o4gHCmTQDVI",
    "whiplash": "7d_jQycdQGo",
    "parasite": "5xH0HfJHsaY",
    "la la land": "0pdqf4P9MB8",
    "the departed": "iojhqm0JTW4"
};

function normalizeMovieTitle(title) {
    return String(title || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

// Promise: resolve with the trailer URL or reject if it is not configured.
function getTrailerUrl(title) {
    return new Promise((resolve, reject) => {
        const normalizedTitle = normalizeMovieTitle(title);
        const videoId = trailerIds[normalizedTitle];

        if (!videoId) {
            reject(
                new Error(`No trailer has been configured for "${title}" yet.`)
            );
            return;
        }

        resolve(
            `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
        );
    });
}

function createTrailerModal() {
    let modal = document.getElementById("trailerModal");

    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "trailerModal";
    modal.className = "trailer-modal";
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <div
            class="trailer-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="trailerTitle">

            <div class="trailer-header">
                <div>
                    <p class="trailer-eyebrow">VENOMIX PREVIEW</p>
                    <h2 id="trailerTitle">Movie Trailer</h2>
                </div>

                <button
                    type="button"
                    class="trailer-close"
                    id="closeTrailer"
                    aria-label="Close trailer">
                    ✕
                </button>
            </div>

            <div class="trailer-video">
                <iframe
                    id="trailerFrame"
                    title="Movie trailer"
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>
            </div>

            <p class="trailer-footnote">
                Trailer provided by YouTube.
                Full movies are not hosted by this demo.
            </p>
        </div>
    `;

    document.body.appendChild(modal);

    const closeTrailer = () => {
        const frame = modal.querySelector("#trailerFrame");

        if (frame) {
            frame.src = "";
        }

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
    };

    modal.querySelector("#closeTrailer")
        .addEventListener("click", closeTrailer);

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            closeTrailer();
        }
    });

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {
            closeTrailer();
        }
    });

    return modal;
}

function showTrailerPlayer(title, videoUrl) {
    const modal = createTrailerModal();
    const titleElement = modal.querySelector("#trailerTitle");
    const frame = modal.querySelector("#trailerFrame");

    titleElement.textContent = `${title} — Trailer`;

    const videoWrap = modal.querySelector(".trailer-video");

    if (videoWrap) {
        videoWrap.style.display = "";
    }

    const previousError = modal.querySelector(".trailer-error");

    if (previousError) {
        previousError.remove();
    }

    frame.src = videoUrl;
    frame.title = `${title} trailer on YouTube`;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    modal.querySelector("#closeTrailer").focus();
}

// All card buttons and the hero Watch Now button use this function.
async function watchMovie(title) {
    try {
        const videoUrl = await getTrailerUrl(title);
        showTrailerPlayer(title, videoUrl);
    } catch (error) {
        console.error("VENOMIX trailer error:", error);
        showTrailerError(error.message);
    }
}

function showTrailerError(message) {
    const modal = createTrailerModal();
    const titleElement = modal.querySelector("#trailerTitle");
    const frame = modal.querySelector("#trailerFrame");

    if (frame) {
        frame.src = "";
    }

    titleElement.textContent = "Trailer unavailable";

    const videoWrap = modal.querySelector(".trailer-video");

    if (videoWrap) {
        videoWrap.style.display = "none";
    }

    let errorText = modal.querySelector(".trailer-error");

    if (!errorText) {
        errorText = document.createElement("p");
        errorText.className = "trailer-error";

        const dialog = modal.querySelector(".trailer-dialog");
        const footnote = modal.querySelector(".trailer-footnote");

        dialog.insertBefore(errorText, footnote || null);
    }

    errorText.textContent = message;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    modal.querySelector("#closeTrailer").focus();
}


/* ================= ACTIVE SECTION NAVIGATION ================= */

const trackedSectionIds = [
    "home",
    "trending",
    "top-rated",
    "new-releases",
    "recommended",
    "continue",
    "about",
    "contact"
];

let navigationScrollLock = false;
let navigationScrollTimer = null;
let sectionScrollFrame = null;

function setActiveNavigation(sectionId) {
    document.querySelectorAll(".nav-link, .sidebar-link")
        .forEach(link => {
            const href = link.getAttribute("href") || "";
            const isActive = href === `#${sectionId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
}

function updateActiveSectionFromScroll() {
    const scrollPosition = window.scrollY;
    const headerHeight =
        document.querySelector(".topbar")?.offsetHeight || 72;

    const marker = scrollPosition + headerHeight + 20;
    let currentId = "home";

    trackedSectionIds.forEach(id => {
        const section = document.getElementById(id);

        if (!section) return;

        const sectionTop =
            section.getBoundingClientRect().top + scrollPosition;

        if (sectionTop <= marker) {
            currentId = id;
        }
    });

    // Keep Contact active near the bottom of the page.
    if (
        window.innerHeight + scrollPosition >=
        document.documentElement.scrollHeight - 10
    ) {
        currentId = "contact";
    }

    setActiveNavigation(currentId);
}

function releaseNavigationScrollLock() {
    clearTimeout(navigationScrollTimer);

    navigationScrollTimer = setTimeout(() => {
        navigationScrollLock = false;
        updateActiveSectionFromScroll();
    }, 200);
}

function initSectionNavigation() {
    document.querySelectorAll(".nav-link, .sidebar-link")
        .forEach(link => {
            link.addEventListener("click", event => {
                const targetId =
                    (link.getAttribute("href") || "").slice(1);

                if (!trackedSectionIds.includes(targetId)) {
                    return;
                }

                event.preventDefault();
                scrollToSection(targetId);
            });
        });

    window.addEventListener("scroll", () => {
        // Don't let the scroll listener fight the clicked navigation.
        if (navigationScrollLock) {
            releaseNavigationScrollLock();
            return;
        }

        if (sectionScrollFrame !== null) return;

        sectionScrollFrame = requestAnimationFrame(() => {
            updateActiveSectionFromScroll();
            sectionScrollFrame = null;
        });
    }, { passive: true });

    window.addEventListener("resize", () => {
        if (!navigationScrollLock) {
            updateActiveSectionFromScroll();
        }
    });

    updateActiveSectionFromScroll();
}

/* ================= SECTION SCROLL ================= */

function scrollToSection(id) {
    const section = document.getElementById(id);

    if (!section) return;

    // Lock the active state while smooth scrolling is in progress.
    navigationScrollLock = true;

    clearTimeout(navigationScrollTimer);

    // Highlight both navbars immediately.
    setActiveNavigation(id);

    // Scroll to the selected section on the same page.
    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Recheck the active section after scrolling settles.
    releaseNavigationScrollLock();
}


/* ================= THEME TOGGLE ================= */

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            themeBtn.textContent = "☀️";
            localStorage.setItem("theme", "light");
        } else {
            themeBtn.textContent = "🌙";
            localStorage.setItem("theme", "dark");
        }
    });
}

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");

    if (themeBtn) {
        themeBtn.textContent = "☀️";
    }
}


/* ================= AUTH MODAL LOGIC ================= */

const modal = document.getElementById("authModal");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const nameField = document.getElementById("nameField");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authForm = document.getElementById("authForm");
const switchAuth = document.getElementById("switchAuth");
const switchText = document.getElementById("switchText");

let isSignup = true;

function openAuthModal(signupMode = true) {
    if (!modal) return;

    isSignup = signupMode;
    updateAuthModal();
    modal.classList.add("active");
}

function closeAuthModal() {
    if (!modal) return;

    modal.classList.remove("active");

    if (authForm) {
        authForm.reset();
    }
}

function updateAuthModal() {
    if (!authForm) return;

    const submitBtn =
        authForm.querySelector(".primary-watch-btn") ||
        authForm.querySelector("button[type='submit']");

    if (isSignup) {
        if (modalTitle) {
            modalTitle.textContent = "Create Account";
        }

        if (modalSubtitle) {
            modalSubtitle.textContent =
                "Join the VENOMIX streaming community to unlock 4K movies & watchlists";
        }

        if (nameField) {
            nameField.style.display = "block";
        }

        if (authName) {
            authName.required = true;
        }

        if (submitBtn) {
            submitBtn.textContent = "Sign Up";
        }

        if (switchText) {
            switchText.textContent = "Already have an account?";
        }

        if (switchAuth) {
            switchAuth.textContent = "Sign In";
        }
    } else {
        if (modalTitle) {
            modalTitle.textContent = "Sign In";
        }

        if (modalSubtitle) {
            modalSubtitle.textContent =
                "Welcome back to VENOMIX Video Streaming Portal";
        }

        if (nameField) {
            nameField.style.display = "none";
        }

        if (authName) {
            authName.required = false;
        }

        if (submitBtn) {
            submitBtn.textContent = "Sign In";
        }

        if (switchText) {
            switchText.textContent = "Don't have an account?";
        }

        if (switchAuth) {
            switchAuth.textContent = "Sign Up";
        }
    }
}

if (loginBtn) {
    loginBtn.addEventListener("click", () => openAuthModal(false));
}

if (signupBtn) {
    signupBtn.addEventListener("click", () => openAuthModal(true));
}

if (closeModal) {
    closeModal.addEventListener("click", closeAuthModal);
}

if (modal) {
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeAuthModal();
        }
    });
}

if (switchAuth) {
    switchAuth.addEventListener("click", function () {
        isSignup = !isSignup;
        updateAuthModal();
    });
}

if (authForm) {
    authForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = authEmail.value.trim();
        const name = authName.value.trim();

        if (isSignup) {
            const userName = name || email.split("@")[0];

            const userData = {
                name: userName,
                email: email
            };

            localStorage.setItem(
                "venomixUser",
                JSON.stringify(userData)
            );

            alert(
                `Welcome to VENOMIX, ${userName}! Your account has been created.`
            );
        } else {
            let userName = email.split("@")[0];

            const savedUser = localStorage.getItem("venomixUser");

            if (savedUser) {
                try {
                    const parsed = JSON.parse(savedUser);

                    if (parsed && parsed.name) {
                        userName = parsed.name;
                    }
                } catch (error) {
                    userName = savedUser;
                }
            }

            const userData = {
                name: userName,
                email: email
            };

            localStorage.setItem(
                "venomixUser",
                JSON.stringify(userData)
            );

            alert(
                `Welcome back, ${userName}! Signed in successfully.`
            );
        }

        closeAuthModal();
        updateLoginState();
        renderActiveProfile();
    });
}


/* ================= LOGIN & LOGOUT STATE ================= */

function updateLoginState() {
    const user = localStorage.getItem("venomixUser");

    if (user) {
        if (loginBtn) {
            loginBtn.style.display = "none";
        }

        if (signupBtn) {
            signupBtn.style.display = "none";
        }

        if (profileBtn) {
            profileBtn.style.display = "flex";
        }
    } else {
        if (loginBtn) {
            loginBtn.style.display = "block";
        }

        if (signupBtn) {
            signupBtn.style.display = "block";
        }

        if (profileBtn) {
            profileBtn.style.display = "flex";
        }
    }
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        closeAllDropdowns(null);

        localStorage.removeItem("venomixUser");

        updateLoginState();
        renderActiveProfile();

        alert("You have been logged out.");

        openAuthModal(true);
    });
}


/* ================= SEARCH FILTER ================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const search = this.value.toLowerCase().trim();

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

        const results = uniqueMovies.filter(movie =>
            movie.title.toLowerCase().includes(search) ||
            movie.genre.toLowerCase().includes(search) ||
            movie.year.includes(search)
        );

        document.querySelectorAll(".movie-list").forEach(container => {
            container.innerHTML = "";
        });

        const firstSection = document.getElementById("trending-list");

        if (!firstSection) return;

        if (results.length === 0) {
            firstSection.innerHTML = `
                <div class="no-results">
                    No movies found matching "${this.value}".
                    Try searching for another title or genre.
                </div>
            `;
        } else {
            firstSection.innerHTML = results
                .map(movie => createMovieCard(movie))
                .join("");
        }

        scrollToSection("trending");
    });
}


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert(
            "Thank you! Your message has been received by VENOMIX support."
        );

        contactForm.reset();
    });
}


/* ================= LOADING SCREEN & AUTO AUTH FLOW ================= */

let loaderHandled = false;

function handleLoaderAndAuth() {
    if (loaderHandled) return;

    loaderHandled = true;

    const loader = document.getElementById("loader");

    if (loader) {
        loader.classList.add("hide");
    }

    setTimeout(function () {
        const currentUser = localStorage.getItem("venomixUser");

        if (!currentUser) {
            openAuthModal(true);
        }
    }, 350);
}

window.addEventListener("load", function () {
    setTimeout(handleLoaderAndAuth, 1000);
});

// Fallback loader timeout
setTimeout(handleLoaderAndAuth, 2200);


/* ================= INITIALIZATION ================= */

loadMovies();
initHeroCarousel();
renderNotifications();
initProfileSystem();
updateLoginState();
initSectionNavigation();
