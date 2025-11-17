// Enhanced Movie Recommendation System with Multi-Language Support
class EnhancedMovieRecommender {
    constructor() {
        this.movies = [];
        this.currentUser = null;
        this.currentFeatured = null;
        this.watchlist = new Set();
        this.filters = {
            language: 'All',
            genre: '',
            year: '',
            rating: ''
        };
        this.init();
    }

    async init() {
        await this.loadMovies();
        this.setupEventListeners();
        this.updateDateTime();
        this.renderRecommendations();
        setInterval(() => this.updateDateTime(), 1000);
    }

    async loadMovies() {
        // Use the comprehensive movie database
        this.movies = this.getComprehensiveMovieData();
        this.populateFilters();
        this.setFeaturedMovie(this.movies[0]);
        this.loadWatchlist();
    }

    getComprehensiveMovieData() {
        return [
            // YOUR PERSONAL MOVIE - Added at the top so it appears first
           {
                id: 999,
                title: "PANI",
                year: 2024,
                rating: 9.0,
                genres: ["Drama", "Thriller", "Mystery"],
                language: "Tamil",
                description: "A gripping story about water crisis and human survival in a dystopian world.",
                poster_path: "https://i.pinimg.com/736x/03/c2/cf/03c2cfe19bda5349c1a9921267eb6edd.jpg",
                backdrop_path: "https://i.pinimg.com/736x/4d/59/9f/4d599ff9eab292f4aeee629cb429597d.jpg",
                
                // IMDB Professional Approach
                trailers: [
                    {
                        type: "embed",
                        platform: "youtube",
                        video_id: "8q3Jgcjlrv0", // Replace this!
                    }
                ],
                
                director: "joju george",
                cast: ["Lead Actor", "Lead Actress", "Supporting Cast"],
                duration: 138
            },

            // Tamil Movies with local file paths
            {
                id: 101,
                title: "Nayakan",
                year: 1987,
                rating: 8.7,
                genres: ["Crime", "Drama"],
                language: "Tamil",
                description: "A common man's struggles against a corrupt police force put him on the wrong side of the law.",
                poster_path: "https://i.pinimg.com/736x/0c/38/c5/0c38c5de88d2b19efee1239749841b2e.jpg",
                backdrop_path: "https://i.pinimg.com/736x/0d/25/a9/0d25a92fa9a6f8f1a42a5331225e26ae.jpg",
                trailers: [
                    {
                        type: "embed",
                        platform: "youtube",
                        video_id: "Vyaem4eQiw0", // Replace this!
                    }
                ],
                director: "Mani Ratnam",
                cast: ["Kamal Haasan", "Saranya Ponvannan"],
                duration: 156,
                isLocalFile: true
            },
            {
                id: 102,
                title: "Vikram Vedha",
                year: 2017,
                rating: 8.4,
                genres: ["Action", "Crime", "Thriller"],
                language: "Tamil",
                description: "Vikram, a pragmatic police officer, and Vedha, a smuggler and murderer, weave a cat and mouse story.",
                poster_path: "https://i.pinimg.com/1200x/3f/b9/c2/3fb9c2f93363b5ce980a489ec6a212c5.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/vikram_vedha_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/vikram_vedha_trailer.mp4",
                director: "Pushkar-Gayathri",
                cast: ["Madhavan", "Vijay Sethupathi"],
                duration: 147,
                isLocalFile: true
            },
            // ... (rest of your existing movies remain the same)
            {
                id: 103,
                title: "Super Deluxe",
                year: 2019,
                rating: 8.3,
                genres: ["Drama", "Thriller", "Comedy"],
                language: "Tamil",
                description: "An unfaithful newly-wed wife, an estranged father, a priest and an angry son find themselves in unexpected predicaments.",
                poster_path: "https://i.pinimg.com/736x/39/ba/21/39ba21f25a7a792437657646aa09e042.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/super_deluxe_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/super_deluxe_trailer.mp4",
                director: "Thiagarajan Kumararaja",
                cast: ["Vijay Sethupathi", "Fahadh Faasil", "Samantha"],
                duration: 176,
                isLocalFile: true
            },
            {
                id: 104,
                title: "96",
                year: 2018,
                rating: 8.6,
                genres: ["Romance", "Drama"],
                language: "Tamil",
                description: "Two high school sweethearts meet at a reunion after 22 years and reminisce about their past.",
                poster_path: "https://i.pinimg.com/736x/c8/df/6d/c8df6d9f228027c77ccb7ee0149b92ee.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/96_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/96_trailer.mp4",
                director: "C. Prem Kumar",
                cast: ["Vijay Sethupathi", "Trisha"],
                duration: 158,
                isLocalFile: true
            },
            {
                id: 105,
                title: "Jai Bhim",
                year: 2021,
                rating: 8.8,
                genres: ["Crime", "Drama"],
                language: "Tamil",
                description: "A tribal woman and a righteous lawyer battle in court to unravel the mystery around her husband's disappearance.",
                poster_path: "https://i.pinimg.com/1200x/f5/89/40/f589402bb5a70a0268eba7735ab02866.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/jai_bhim_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/jai_bhim_trailer.mp4",
                director: "T.J. Gnanavel",
                cast: ["Suriya", "Lijomol Jose"],
                duration: 164,
                isLocalFile: true
            },

            // Hindi Movies with local file paths
            {
                id: 201,
                title: "Sholay",
                year: 1975,
                rating: 8.2,
                genres: ["Action", "Adventure", "Drama"],
                language: "Hindi",
                description: "After his family is murdered by a notorious bandit, a former police officer enlists the help of two outlaws.",
                poster_path: "file:///C:/Movies/Posters/sholay.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/sholay_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/sholay_trailer.mp4",
                director: "Ramesh Sippy",
                cast: ["Amitabh Bachchan", "Dharmendra", "Hema Malini"],
                duration: 204,
                isLocalFile: true
            },
            {
                id: 202,
                title: "3 Idiots",
                year: 2009,
                rating: 8.4,
                genres: ["Comedy", "Drama"],
                language: "Hindi",
                description: "Two friends search for their long-lost companion and revisit their college days.",
                poster_path: "file:///C:/Movies/Posters/3_idiots.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/3_idiots_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/3_idiots_trailer.mp4",
                director: "Rajkumar Hirani",
                cast: ["Aamir Khan", "Madhavan", "Sharman Joshi"],
                duration: 170,
                isLocalFile: true
            },
            {
                id: 203,
                title: "Gangs of Wasseypur",
                year: 2012,
                rating: 8.2,
                genres: ["Action", "Crime", "Drama"],
                language: "Hindi",
                description: "A clash between Sultan and Shahid Khan leads to a deadly blood feud spanning three generations.",
                poster_path: "file:///C:/Movies/Posters/gangs_of_wasseypur.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/gangs_of_wasseypur_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/gangs_of_wasseypur_trailer.mp4",
                director: "Anurag Kashyap",
                cast: ["Manoj Bajpayee", "Nawazuddin Siddiqui"],
                duration: 321,
                isLocalFile: true
            },
            {
                id: 204,
                title: "Andhadhun",
                year: 2018,
                rating: 8.2,
                genres: ["Crime", "Thriller", "Mystery"],
                language: "Hindi",
                description: "A series of mysterious events change the life of a blind pianist who must report a crime.",
                poster_path: "https://i.pinimg.com/736x/24/c8/a3/24c8a3c30bf8a3ac8b4ba489754bc2bb.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/andhadhun_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/andhadhun_trailer.mp4",
                director: "Sriram Raghavan",
                cast: ["Ayushmann Khurrana", "Tabu", "Radhika Apte"],
                duration: 139,
                isLocalFile: true
            },
            {
                id: 205,
                title: "Dangal",
                year: 2016,
                rating: 8.4,
                genres: ["Action", "Biography", "Drama"],
                language: "Hindi",
                description: "Former wrestler trains his daughters to become India's first world-class female wrestlers.",
                poster_path: "file:///C:/Movies/Posters/dangal.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/dangal_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/dangal_trailer.mp4",
                director: "Nitesh Tiwari",
                cast: ["Aamir Khan", "Sakshi Tanwar"],
                duration: 161,
                isLocalFile: true
            },

            // Malayalam Movies with local file paths
            {
                id: 301,
                title: "Manichithrathazhu",
                year: 1993,
                rating: 8.8,
                genres: ["Horror", "Musical", "Mystery"],
                language: "Malayalam",
                description: "A young woman suffering from a split personality is treated by a psychiatrist.",
                poster_path: "file:///C:/Movies/Posters/manichithrathazhu.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/manichithrathazhu_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/manichithrathazhu_trailer.mp4",
                director: "Fazil",
                cast: ["Mohanlal", "Shobana", "Suresh Gopi"],
                duration: 169,
                isLocalFile: true
            },
            {
                id: 302,
                title: "Drishyam",
                year: 2013,
                rating: 8.6,
                genres: ["Crime", "Drama", "Thriller"],
                language: "Malayalam",
                description: "A man goes to extreme lengths to save his family from punishment after they commit an unexpected crime.",
                poster_path: "https://i.pinimg.com/736x/28/25/d4/2825d43d3bff6984a1b14145d12676f5.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/drishyam_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/drishyam_trailer.mp4",
                director: "Jeethu Joseph",
                cast: ["Mohanlal", "Meena"],
                duration: 160,
                isLocalFile: true
            },
            {
                id: 303,
                title: "Premam",
                year: 2015,
                rating: 8.3,
                genres: ["Comedy", "Drama", "Romance"],
                language: "Malayalam",
                description: "A young man experiences three phases of love in his life: teenage, college, and adulthood.",
                poster_path: "file:///C:/Movies/Posters/premam.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/premam_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/premam_trailer.mp4",
                director: "Alphonse Puthren",
                cast: ["Nivin Pauly", "Sai Pallavi"],
                duration: 156,
                isLocalFile: true
            },
            {
                id: 304,
                title: "Kumbalangi Nights",
                year: 2019,
                rating: 8.6,
                genres: ["Drama", "Romance"],
                language: "Malayalam",
                description: "The story of four brothers who share a love-hate relationship with each other.",
                poster_path: "file:///C:/Movies/Posters/kumbalangi_nights.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/kumbalangi_nights_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/kumbalangi_nights_trailer.mp4",
                director: "Madhu C. Narayanan",
                cast: ["Shane Nigam", "Soubin Shahir", "Fahadh Faasil"],
                duration: 135,
                isLocalFile: true
            },
            {
                id: 305,
                title: "Joji",
                year: 2021,
                rating: 8.2,
                genres: ["Crime", "Drama", "Thriller"],
                language: "Malayalam",
                description: "An engineering dropout plots a greedy conspiracy after his father suffers a stroke.",
                poster_path: "https://i.pinimg.com/1200x/74/7a/8a/747a8a37010ee50ccac16f1e99ea364d.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/joji_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/joji_trailer.mp4",
                director: "Dileesh Pothan",
                cast: ["Fahadh Faasil", "Baburaj"],
                duration: 113,
                isLocalFile: true
            },

            // English Movies with local file paths
            {
                id: 1,
                title: "Spider-Man",
                year: 2002,
                rating: 7.4,
                genres: ["Action", "Adventure", "Sci-Fi"],
                language: "English",
                description: "After being bitten by a genetically altered spider, nerdy high school student Peter Parker is endowed with amazing powers.",
                poster_path: "file:///C:/Movies/Posters/spiderman.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/spiderman_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/spiderman_trailer.mp4",
                director: "Sam Raimi",
                cast: ["Tobey Maguire", "Willem Dafoe", "Kirsten Dunst"],
                duration: 121,
                isLocalFile: true
            },
            {
                id: 2,
                title: "The Dark Knight",
                year: 2008,
                rating: 9.0,
                genres: ["Action", "Crime", "Drama"],
                language: "English",
                description: "Batman must accept psychological tests when Joker wreaks havoc on Gotham.",
                poster_path: "file:///C:/Movies/Posters/dark_knight.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/dark_knight_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/dark_knight_trailer.mp4",
                director: "Christopher Nolan",
                cast: ["Christian Bale", "Heath Ledger"],
                duration: 152,
                isLocalFile: true
            },
            {
                id: 3,
                title: "Inception",
                year: 2010,
                rating: 8.8,
                genres: ["Action", "Sci-Fi", "Thriller"],
                language: "English",
                description: "A thief who steals corporate secrets is given the task of planting an idea into a C.E.O.'s mind.",
                poster_path: "file:///C:/Movies/Posters/inception.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/inception_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/inception_trailer.mp4",
                director: "Christopher Nolan",
                cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"],
                duration: 148,
                isLocalFile: true
            },
            {
                id: 4,
                title: "Interstellar",
                year: 2014,
                rating: 8.6,
                genres: ["Adventure", "Drama", "Sci-Fi"],
                language: "English",
                description: "A team of explorers travel through a wormhole to ensure humanity's survival.",
                poster_path: "file:///C:/Movies/Posters/interstellar.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/interstellar_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/interstellar_trailer.mp4",
                director: "Christopher Nolan",
                cast: ["Matthew McConaughey", "Anne Hathaway"],
                duration: 169,
                isLocalFile: true
            },
            {
                id: 5,
                title: "The Shawshank Redemption",
                year: 1994,
                rating: 9.3,
                genres: ["Drama"],
                language: "English",
                description: "Two imprisoned men bond over years, finding solace through acts of common decency.",
                poster_path: "file:///C:/Movies/Posters/shawshank_redemption.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/shawshank_redemption_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/shawshank_redemption_trailer.mp4",
                director: "Frank Darabont",
                cast: ["Tim Robbins", "Morgan Freeman"],
                duration: 142,
                isLocalFile: true
            },
            {
                id: 6,
                title: "The Godfather",
                year: 1972,
                rating: 9.2,
                genres: ["Crime", "Drama"],
                language: "English",
                description: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
                poster_path: "file:///C:/Movies/Posters/godfather.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/godfather_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/godfather_trailer.mp4",
                director: "Francis Ford Coppola",
                cast: ["Marlon Brando", "Al Pacino"],
                duration: 175,
                isLocalFile: true
            },
            {
                id: 7,
                title: "Pulp Fiction",
                year: 1994,
                rating: 8.9,
                genres: ["Crime", "Drama"],
                language: "English",
                description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in tales of violence and redemption.",
                poster_path: "file:///C:/Movies/Posters/pulp_fiction.jpg",
                backdrop_path: "file:///C:/Movies/Backdrops/pulp_fiction_backdrop.jpg",
                video_path: "file:///C:/Movies/Trailers/pulp_fiction_trailer.mp4",
                director: "Quentin Tarantino",
                cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
                duration: 154,
                isLocalFile: true
            }
        ];
    }

    // ... (ALL OTHER METHODS REMAIN EXACTLY THE SAME AS BEFORE) ...
    populateFilters() {
        const languageFilter = document.getElementById('languageFilter');
        const genreFilter = document.getElementById('genreFilter');
        const yearFilter = document.getElementById('yearFilter');
        
        // Language Filter
        const languages = ['All', 'English', 'Hindi', 'Tamil', 'Malayalam'];
        languageFilter.innerHTML = languages.map(lang => 
            `<option value="${lang}">${lang}</option>`
        ).join('');
        
        // Genre Filter
        const genres = [...new Set(this.movies.flatMap(movie => movie.genres))];
        genreFilter.innerHTML = '<option value="">All Genres</option>' + 
            genres.map(genre => `<option value="${genre}">${genre}</option>`).join('');
        
        // Year Filter
        const years = [...new Set(this.movies.map(movie => movie.year))].sort((a, b) => b - a);
        yearFilter.innerHTML = '<option value="">All Years</option>' + 
            years.map(year => `<option value="${year}">${year}</option>`).join('');
    }

    setupEventListeners() {
        // Language filter
        document.getElementById('languageFilter').addEventListener('change', (e) => {
            this.filters.language = e.target.value;
            this.applyFilters();
        });

        // Existing filters
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        document.getElementById('genreFilter').addEventListener('change', (e) => {
            this.filters.genre = e.target.value;
            this.applyFilters();
        });

        document.getElementById('yearFilter').addEventListener('change', (e) => {
            this.filters.year = e.target.value;
            this.applyFilters();
        });

        document.getElementById('ratingFilter').addEventListener('change', (e) => {
            this.filters.rating = e.target.value;
            this.applyFilters();
        });

        // View options
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchView(view, e.currentTarget);
            });
        });

        // Movie actions
        document.getElementById('watchTrailerBtn').addEventListener('click', () => {
            if (this.currentFeatured) {
                this.watchTrailer(this.currentFeatured);
            }
        });

        document.getElementById('addToWatchlistBtn').addEventListener('click', () => {
            if (this.currentFeatured) {
                this.toggleWatchlist(this.currentFeatured.id);
            }
        });

        // Modal close buttons
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) {
                    modal.style.display = 'none';
                    // Stop video when closing trailer modal
                    const video = document.querySelector('#trailerContainer video');
                    if (video) {
                        video.pause();
                        video.currentTime = 0;
                    }
                }
            });
        });

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                    // Stop video when closing trailer modal
                    const video = document.querySelector('#trailerContainer video');
                    if (video) {
                        video.pause();
                        video.currentTime = 0;
                    }
                }
            });
        });

        // Watchlist functionality
        document.getElementById('watchlistBtn').addEventListener('click', () => {
            this.showWatchlist();
        });

        // Logout functionality
        document.getElementById('logoutBtn').addEventListener('click', () => {
            if (window.authSystem) {
                window.authSystem.logout();
            }
        });

        // Click handlers for movie cards
        document.addEventListener('click', (e) => {
            const movieCard = e.target.closest('.movie-card');
            if (movieCard) {
                const movieId = parseInt(movieCard.dataset.movieId);
                const movie = this.movies.find(m => m.id === movieId);
                if (movie) {
                    this.setFeaturedMovie(movie);
                    // Scroll to featured section
                    document.querySelector('.featured-section').scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }

    updateDateTime() {
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        });
        const date = now.toLocaleDateString('en-US', {
            weekday: 'long',
            month: '2-digit',
            day: '2-digit',
            year: 'numeric'
        }).replace(/,/g, '');

        document.getElementById('currentTime').textContent = time;
        document.getElementById('currentDate').textContent = date;
    }

    setFeaturedMovie(movie) {
        this.currentFeatured = movie;
        
        const featuredTitle = document.getElementById('featuredTitle');
        const featuredStars = document.getElementById('featuredStars');
        const featuredRating = document.getElementById('featuredRating');
        const featuredDescription = document.getElementById('featuredDescription');
        const featuredLanguage = document.getElementById('featuredLanguage');
        const featuredYear = document.getElementById('featuredYear');
        const featuredDuration = document.getElementById('featuredDuration');
        const featuredBackdrop = document.getElementById('featuredBackdrop');
        
        if (featuredTitle) featuredTitle.textContent = `${movie.title} (${movie.year})`;
        if (featuredStars) featuredStars.innerHTML = this.generateStars(movie.rating);
        if (featuredRating) featuredRating.textContent = `${movie.rating}/10`;
        if (featuredDescription) featuredDescription.textContent = movie.description;
        if (featuredLanguage) featuredLanguage.textContent = movie.language;
        if (featuredYear) featuredYear.textContent = movie.year;
        if (featuredDuration) featuredDuration.textContent = `${movie.duration} min`;
        
        // Set backdrop image - FIXED
        if (featuredBackdrop && movie.backdrop_path) {
            featuredBackdrop.style.background = 
                `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.95)), 
                 url('${movie.backdrop_path}') center/cover`;
        } else {
            // Fallback gradient
            featuredBackdrop.style.background = 
                `linear-gradient(135deg, var(--primary-dark), var(--secondary))`;
        }
        
        this.updateWatchlistButton();
        this.renderRecommendations();
    }

    generateStars(rating) {
        const starCount = Math.round(rating / 2);
        return '★'.repeat(starCount) + '☆'.repeat(5 - starCount);
    }

    getRecommendations(movieId = 1, topN = 8) {
        const movie = this.movies.find(m => m.id === movieId);
        if (!movie) return this.movies.slice(0, topN);

        const scoredMovies = this.movies.map(m => {
            if (m.id === movieId) return { ...m, score: -1 };
            
            const genreMatch = m.genres.filter(genre => 
                movie.genres.includes(genre)
            ).length;
            
            const languageBonus = m.language === movie.language ? 0.2 : 0;
            const ratingScore = m.rating / 10;
            const genreScore = genreMatch / Math.max(movie.genres.length, m.genres.length);
            
            const totalScore = (genreScore * 0.5) + (ratingScore * 0.3) + languageBonus;
            
            return { ...m, score: totalScore };
        });
        
        return scoredMovies
            .filter(m => m.score >= 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, topN);
    }

    renderRecommendations() {
        const movieId = this.currentFeatured ? this.currentFeatured.id : 1;
        const recommendations = this.getRecommendations(movieId, 8);
        this.renderMovies(recommendations, 'recommendationsGrid');
    }

    renderMovies(movies, containerId) {
        const grid = document.getElementById(containerId);
        if (!grid) {
            console.error('Container not found:', containerId);
            return;
        }

        const isListView = grid.classList.contains('list-view');
        
        if (movies.length === 0) {
            grid.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                    <i class="fas fa-film" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                    <p>No movies found for the selected filters.</p>
                    <button onclick="app.clearFilters()" class="btn-secondary" style="margin-top: 15px;">
                        <i class="fas fa-times"></i> Clear Filters
                    </button>
                </div>
            `;
            return;
        }

        grid.innerHTML = movies.map(movie => `
            <div class="movie-card ${isListView ? 'list-view' : ''}" data-movie-id="${movie.id}">
                <div class="movie-language ${this.getLanguageClass(movie.language)}">
                    ${movie.language}
                </div>
                <div class="movie-poster">
                    ${movie.poster_path ? 
                        `<img src="${movie.poster_path}" 
                             alt="${movie.title}" 
                             loading="lazy"
                             onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';"
                             onload="this.style.opacity='1';"> 
                         <div class="poster-placeholder" style="display: none;">
                            <i class="fas fa-film"></i>
                            <span>${movie.title}</span>
                         </div>` : 
                        `<div class="poster-placeholder">
                            <i class="fas fa-film"></i>
                            <span>${movie.title}</span>
                         </div>`
                    }
                </div>
                <div class="movie-content">
                    <div class="movie-name">${movie.title}</div>
                    <div class="movie-year">${movie.year} • ${movie.language}</div>
                    <div class="movie-genre">${movie.genres.join(', ')}</div>
                    <div class="movie-rating">
                        <span class="stars">${this.generateStars(movie.rating)}</span>
                        <span>${movie.rating}/10</span>
                    </div>
                    ${isListView ? `<div class="movie-description">${movie.description}</div>` : ''}
                    <button class="btn-watchlist-sm" onclick="event.stopPropagation(); app.toggleWatchlist(${movie.id})">
                        <i class="fas ${this.watchlist.has(movie.id) ? 'fa-check' : 'fa-plus'}"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    getLanguageClass(language) {
        const langMap = {
            'Hindi': 'lang-hindi',
            'Tamil': 'lang-tamil',
            'Malayalam': 'lang-malayalam',
            'English': 'lang-english'
        };
        return langMap[language] || 'lang-english';
    }

    handleSearch(query) {
        if (query.length < 2) {
            this.renderRecommendations();
            document.querySelector('.similar-movies')?.classList.add('hidden');
            document.querySelector('.watchlist-section')?.classList.add('hidden');
            return;
        }

        const filteredMovies = this.movies.filter(movie =>
            movie.title.toLowerCase().includes(query.toLowerCase()) ||
            movie.genres.some(genre => genre.toLowerCase().includes(query.toLowerCase())) ||
            movie.description.toLowerCase().includes(query.toLowerCase()) ||
            movie.language.toLowerCase().includes(query.toLowerCase()) ||
            movie.cast.some(actor => actor.toLowerCase().includes(query.toLowerCase()))
        );

        this.renderSearchResults(filteredMovies);
    }

    renderSearchResults(movies) {
        document.querySelector('.similar-movies')?.classList.add('hidden');
        document.querySelector('.watchlist-section')?.classList.add('hidden');
        
        if (movies.length === 0) {
            document.getElementById('recommendationsGrid').innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                    <i class="fas fa-search" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                    <p>No movies found. Try a different search term.</p>
                </div>
            `;
            return;
        }

        this.renderMovies(movies, 'recommendationsGrid');
    }

    applyFilters() {
        let filteredMovies = [...this.movies];

        // Language filter
        if (this.filters.language && this.filters.language !== 'All') {
            filteredMovies = filteredMovies.filter(movie => 
                movie.language === this.filters.language
            );
        }

        // Genre filter
        if (this.filters.genre) {
            filteredMovies = filteredMovies.filter(movie => 
                movie.genres.includes(this.filters.genre)
            );
        }

        // Year filter
        if (this.filters.year) {
            filteredMovies = filteredMovies.filter(movie => 
                movie.year.toString() === this.filters.year
            );
        }

        // Rating filter
        if (this.filters.rating) {
            filteredMovies = filteredMovies.filter(movie => 
                movie.rating >= parseFloat(this.filters.rating)
            );
        }

        this.renderMovies(filteredMovies, 'recommendationsGrid');
        document.querySelector('.similar-movies')?.classList.add('hidden');
        document.querySelector('.watchlist-section')?.classList.add('hidden');
    }

    switchView(view, button) {
        const grid = document.getElementById('recommendationsGrid');
        const buttons = document.querySelectorAll('.view-btn');
        
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        if (view === 'list') {
            grid.classList.add('list-view');
        } else {
            grid.classList.remove('list-view');
        }
        
        this.renderRecommendations();
    }

watchTrailer(movie) {
    const modal = document.getElementById('trailerModal');
    const container = document.getElementById('trailerContainer');
    
    container.innerHTML = '';
    
    // IMDB-style trailer interface
    container.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h3 style="margin-bottom: 20px; color: var(--light);">Watch "${movie.title}" Trailer</h3>
            
            <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin-bottom: 15px; color: var(--light);">🎬Trialer</h4>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <button onclick="app.openTrailerSearch('${movie.title}', 'youtube')" 
                            class="btn-primary" style="padding: 15px;">
                        <i class="fab fa-youtube" style="font-size: 24px; margin-bottom: 8px;"></i>
                        <div>Search YouTube</div>
                    </button>
                    
                    <button onclick="app.openTrailerSearch('${movie.title}', 'google')" 
                            class="btn-secondary" style="padding: 15px;">
                        <i class="fab fa-google" style="font-size: 24px; margin-bottom: 8px;"></i>
                        <div>Search Google</div>
                    </button>
                </div>
                
                ${movie.trailers && movie.trailers.some(t => t.type === 'embed') ? `
                    <button onclick="app.playEmbeddedTrailer(movie)" 
                            class="btn-tertiary" style="width: 100%; padding: 12px;">
                        <i class="fas fa-play-circle"></i> Play Embedded Trailer
                    </button>
                ` : ''}
            </div>
            
            <!-- Professional hosting option -->
            <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px;">
                <h4 style="margin-bottom: 10px; color: var(--light);">💡 Professional Setup</h4>
                <p style="font-size: 14px; opacity: 0.8; margin-bottom: 15px;">
                    For direct playback like IMDB, upload to YouTube/Vimeo and use embed codes.
                </p>
                <button onclick="app.showUploadGuide()" class="btn-secondary" style="font-size: 14px;">
                    <i class="fas fa-info-circle"></i> Show Upload Guide
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// IMDB-style helper methods
openTrailerSearch(movieTitle, platform) {
    const searchQueries = {
        youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(movieTitle + ' official trailer')}`,
        google: `https://www.google.com/search?q=${encodeURIComponent(movieTitle + ' trailer official')}&tbm=vid`
    };
    
    window.open(searchQueries[platform], '_blank');
}

playEmbeddedTrailer(movie) {
    const container = document.getElementById('trailerContainer');
    const trailer = movie.trailers.find(t => t.type === 'embed');
    
    if (trailer && trailer.platform === 'youtube') {
        // YouTube iframe embed (like IMDB)
        container.innerHTML = `
            <div style="position: relative; width: 100%; height: 400px;">
                <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/${trailer.video_id}?autoplay=1&rel=0" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen
                    style="border-radius: 8px;">
                </iframe>
            </div>
            <div style="text-align: center; margin-top: 15px;">
                <button onclick="app.watchTrailer(app.currentFeatured)" class="btn-secondary">
                    <i class="fas fa-arrow-left"></i> Back to Options
                </button>
            </div>
        `;
    }
}

showUploadGuide() {
    const container = document.getElementById('trailerContainer');
    container.innerHTML = `
        <div style="text-align: left; padding: 20px;">
            <h3 style="margin-bottom: 20px; color: var(--light);">📹 IMDB-Style Setup Guide</h3>
            
            <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                <h4 style="color: var(--light); margin-bottom: 10px;">1. Upload to YouTube</h4>
                <p style="font-size: 14px; opacity: 0.8;">
                    • Go to <strong>youtube.com</strong><br>
                    • Click "Create" → "Upload video"<br>
                    • Set visibility to <strong>Public</strong><br>
                    • Copy the video ID from URL<br>
                    • Use in your movie data
                </p>
            </div>
            
            <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                <h4 style="color: var(--light); margin-bottom: 10px;">2. Update Movie Data</h4>
                <p style="font-size: 14px; opacity: 0.8;">
                    Replace trailer data with:<br>
                    <code style="background: rgba(0,0,0,0.3); padding: 5px; border-radius: 4px; display: block; margin-top: 5px;">
                    trailers: [{<br>
                    &nbsp;&nbsp;type: "embed",<br>
                    &nbsp;&nbsp;platform: "youtube",<br>
                    &nbsp;&nbsp;video_id: "YOUR_VIDEO_ID_HERE"<br>
                    }]
                    </code>
                </p>
            </div>
            
            <div style="text-align: center; margin-top: 20px;">
                <button onclick="app.watchTrailer(app.currentFeatured)" class="btn-primary">
                    <i class="fas fa-arrow-left"></i> Back
                </button>
            </div>
        </div>
    `;
}
    toggleWatchlist(movieId) {
        if (!this.currentUser) {
            document.getElementById('authModal').style.display = 'block';
            return;
        }

        if (this.watchlist.has(movieId)) {
            this.watchlist.delete(movieId);
        } else {
            this.watchlist.add(movieId);
        }
        
        this.updateWatchlistButton();
        this.renderRecommendations();
        this.updateWatchlistCount();
        this.saveWatchlist();
    }

    updateWatchlistButton() {
        const btn = document.getElementById('addToWatchlistBtn');
        if (!btn || !this.currentFeatured) return;

        if (this.watchlist.has(this.currentFeatured.id)) {
            btn.innerHTML = '<i class="fas fa-check"></i> In Watchlist';
            btn.classList.add('in-watchlist');
        } else {
            btn.innerHTML = '<i class="fas fa-plus"></i> Add to Watchlist';
            btn.classList.remove('in-watchlist');
        }
    }

    updateWatchlistCount() {
        const countElement = document.getElementById('watchlistCount');
        if (countElement) {
            const count = this.watchlist.size;
            countElement.textContent = `${count} ${count === 1 ? 'movie' : 'movies'}`;
        }
    }

    showWatchlist() {
        if (!this.currentUser) {
            document.getElementById('authModal').style.display = 'block';
            return;
        }

        const watchlistMovies = this.movies.filter(movie => 
            this.watchlist.has(movie.id)
        );
        
        document.querySelector('.similar-movies')?.classList.add('hidden');
        const watchlistSection = document.querySelector('.watchlist-section');
        watchlistSection.classList.remove('hidden');
        
        this.renderMovies(watchlistMovies, 'watchlistGrid');
        this.updateWatchlistCount();
    }

    saveWatchlist() {
        if (this.currentUser) {
            localStorage.setItem(`watchlist_${this.currentUser.id}`, JSON.stringify([...this.watchlist]));
        } else {
            localStorage.setItem('watchlist_guest', JSON.stringify([...this.watchlist]));
        }
    }

    loadWatchlist() {
        if (this.currentUser) {
            const saved = localStorage.getItem(`watchlist_${this.currentUser.id}`);
            if (saved) {
                this.watchlist = new Set(JSON.parse(saved));
            }
        } else {
            const saved = localStorage.getItem('watchlist_guest');
            if (saved) {
                this.watchlist = new Set(JSON.parse(saved));
            }
        }
        this.updateWatchlistCount();
    }

    clearFilters() {
        this.filters = {
            language: 'All',
            genre: '',
            year: '',
            rating: ''
        };
        
        document.getElementById('languageFilter').value = 'All';
        document.getElementById('genreFilter').value = '';
        document.getElementById('yearFilter').value = '';
        document.getElementById('ratingFilter').value = '';
        
        this.renderRecommendations();
    }

    setUser(user) {
        this.currentUser = user;
        this.loadWatchlist();
        this.updateWatchlistButton();
        this.updateWatchlistCount();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing enhanced app...');
    window.app = new EnhancedMovieRecommender();
    window.app.init().then(() => {
        console.log('Multi-language movie recommendation system initialized!');
    }).catch(error => {
        console.error('Failed to initialize app:', error);
    });
});

// Global functions for HTML event handlers
window.watchTrailer = (movie) => {
    if (window.app) {
        window.app.watchTrailer(movie);
    }
};

window.toggleWatchlist = (movieId) => {
    if (window.app) {
        window.app.toggleWatchlist(movieId);
    }
};