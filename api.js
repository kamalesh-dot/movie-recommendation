// Enhanced TMDB API Integration
class EnhancedMovieAPI {
    static API_KEY = 'YOUR_TMDB_API_KEY';
    static BASE_URL = 'https://api.themoviedb.org/3';
    static IMAGE_BASE = 'https://image.tmdb.org/t/p';
    static cache = new Map();
    static CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

    static async fetchWithCache(endpoint, params = {}) {
        const cacheKey = `${endpoint}-${JSON.stringify(params)}`;
        const cached = this.cache.get(cacheKey);
        
        if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
            console.log('Using cached data for:', endpoint);
            return cached.data;
        }

        try {
            const url = new URL(`${this.BASE_URL}${endpoint}`);
            url.searchParams.set('api_key', this.API_KEY);
            url.searchParams.set('language', 'en-US');
            
            Object.entries(params).forEach(([key, value]) => {
                url.searchParams.set(key, value);
            });

            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            const data = await response.json();
            
            // Cache the response
            this.cache.set(cacheKey, {
                data,
                timestamp: Date.now()
            });
            
            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async fetchPopularMovies(page = 1) {
        try {
            const data = await this.fetchWithCache('/movie/popular', { page });
            
            // Enhance with additional details
            const enhancedMovies = await Promise.all(
                data.results.slice(0, 20).map(async (movie) => {
                    const [details, credits, videos] = await Promise.all([
                        this.getMovieDetails(movie.id),
                        this.getMovieCredits(movie.id),
                        this.getMovieVideos(movie.id)
                    ]);

                    return {
                        id: movie.id,
                        title: movie.title,
                        year: new Date(movie.release_date).getFullYear(),
                        rating: movie.vote_average,
                        vote_count: movie.vote_count,
                        genres: details.genres?.map(g => g.name) || [],
                        description: movie.overview,
                        duration: details.runtime,
                        poster_path: movie.poster_path,
                        backdrop_path: movie.backdrop_path,
                        video_key: videos?.key,
                        cast: credits.cast?.slice(0, 5).map(actor => actor.name) || [],
                        director: credits.crew?.find(person => person.job === 'Director')?.name,
                        budget: details.budget,
                        revenue: details.revenue,
                        popularity: movie.popularity
                    };
                })
            );
            
            return enhancedMovies;
        } catch (error) {
            console.error('Error fetching popular movies:', error);
            return this.getFallbackMovies();
        }
    }

    static async getMovieDetails(movieId) {
        return this.fetchWithCache(`/movie/${movieId}`);
    }

    static async getMovieCredits(movieId) {
        return this.fetchWithCache(`/movie/${movieId}/credits`);
    }

    static async getMovieVideos(movieId) {
        const data = await this.fetchWithCache(`/movie/${movieId}/videos`);
        return data.results?.find(video => 
            video.type === 'Trailer' && video.site === 'YouTube'
        );
    }

    static async searchMovies(query, page = 1) {
        try {
            const data = await this.fetchWithCache('/search/movie', { 
                query, 
                page,
                include_adult: false 
            });
            
            return data.results.map(movie => ({
                id: movie.id,
                title: movie.title,
                year: new Date(movie.release_date).getFullYear(),
                rating: movie.vote_average,
                genres: [],
                description: movie.overview,
                poster_path: movie.poster_path,
                backdrop_path: movie.backdrop_path
            }));
        } catch (error) {
            console.error('Search error:', error);
            return [];
        }
    }

    static async getSimilarMovies(movieId) {
        try {
            const data = await this.fetchWithCache(`/movie/${movieId}/similar`);
            return data.results.slice(0, 10);
        } catch (error) {
            console.error('Error fetching similar movies:', error);
            return [];
        }
    }

    static async getTrendingMovies(timeWindow = 'week') {
        try {
            const data = await this.fetchWithCache(`/trending/movie/${timeWindow}`);
            return data.results.slice(0, 15);
        } catch (error) {
            console.error('Error fetching trending movies:', error);
            return [];
        }
    }

    static getFallbackMovies() {
        // Return enhanced local data
        return [...];
    }

    static getPosterUrl(path, size = 'w500') {
        return path ? `${this.IMAGE_BASE}/${size}${path}` : this.getDefaultPoster();
    }

    static getBackdropUrl(path, size = 'w1280') {
        return path ? `${this.IMAGE_BASE}/${size}${path}` : this.getDefaultBackdrop();
    }

    static getDefaultPoster() {
        return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9Ijc1MCIgdmlld0JveD0iMCAwIDUwMCA3NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MDAiIGhlaWdodD0iNzUwIiBmaWxsPSIjMGYzNDYwIi8+CjxwYXRoIGQ9Ik0yNTAgMzc1TDMxMi41IDMxMi41TDM3NSAzNzVMMzEyLjUgNDM3LjVMMjUwIDM3NVoiIGZpbGw9IiNlOTQ1NjAiLz4KPHRleHQgeD0iMjUwIiB5PSI1NTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IndoaXRlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZvbnQtd2VpZ2h0PSJib2xkIj5DaW5lTWF0Y2g8L3RleHQ+Cjwvc3ZnPg==';
    }

    static getDefaultBackdrop() {
        return 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
    }
}

// Initialize with enhanced features
window.MovieAPI = EnhancedMovieAPI;