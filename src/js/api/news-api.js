// TODO: Import necessary configuration contants
import {API_KEY, API_URL} from '../config'
// TODO: Implement API calls

// Fetch top headline sources
// name: fetchTopHeadlineSources
// returns: Promise resolving to array of sources
// errors: throws error on fetch failure with message "Error fetching top headline sources: ${error.message}"
const fetchTopHeadlineSources = async () => {
    try {
        const response = await fetch(`${API_URL}/top-headlines/sources?&apiKey=${API_KEY}`);
        if (!response.ok) throw new Error (response.statusText);
        const data = await response.json();
        console.log(response.status);
        console.log(response.json);
        return data.sources
    } catch (error) {
        throw new Error (`Error fethching top headline sources: ${error.message}`);
    }
};
// Fetch top headlines for a given source
// name: fetchTopHeadlines
// parameters: source (string) - the news source identifier
// returns: Promise resolving to array of articles
// errors: throws error on fetch failure with message "Error fetching top headlines: ${error.message}"
const fetchTopHeadlines = async (source) => {
    try {
        const response = await fetch(`${API_URL}/top-headlines?apiKey=${API_KEY}&sources=${source}`);
        if (!response.ok) throw new Error(response.statusText);
        const data = await response.json();
        console.log(response.status);
        console.log(response.json);
        return data.articles;
    } catch (error) {
        throw new Error(`Error fetching top headlines: ${error.message}`);
    }
};
// TODO: Export the functions as named exports for use in other modules
export { fetchTopHeadlineSources, fetchTopHeadlines }
