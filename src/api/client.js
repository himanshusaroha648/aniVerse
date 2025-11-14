const BASE_URL = '/api';

async function handleResponse(response) {
        if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                const message = error?.error || error?.message || 'Request failed';
                throw new Error(message);
        }
        return response.json();
}

export async function fetchLibrary() {
        const response = await fetch(`${BASE_URL}/library`);
        return handleResponse(response);
}

export async function fetchSeriesMetadata(slug) {
        const response = await fetch(`${BASE_URL}/series/${encodeURIComponent(slug)}`);
        return handleResponse(response);
}

export async function fetchMovieMetadata(slug) {
        const response = await fetch(`${BASE_URL}/movies/${encodeURIComponent(slug)}`);
        return handleResponse(response);
}

export async function fetchEpisode(slug, season, episode) {
        const response = await fetch(
                `${BASE_URL}/series/${encodeURIComponent(slug)}/episode/${season}-${episode}`
        );
        return handleResponse(response);
}

export async function fetchLatestEpisodes() {
        const response = await fetch(`${BASE_URL}/latest-episodes`);
        return handleResponse(response);
}
