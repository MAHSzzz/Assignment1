// NewsHeadlines component to display a list of news headlines

// TODO: import fetchTopHeadlines function from news-api.js
import { fetchTopHeadlines } from "../api/news-api";
// TODO: define template for news-headlines component, markup is provided below
const template = document.createElement('template');
template.innerHTML = `
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.4.1/dist/css/bootstrap.min.css" integrity="sha384-Vkoo8x4CGsO3+Hhxv8T/Q5PaXtkKtu6ug5TOeNV6gBiFeWPGFN9MuhOf23Q9Ifjh" crossorigin="anonymous">
 <h2>News Articles</h2>
 <p class="lead"><slot name="source"></slot></p>
 <slot name="articles">Choose a news source.</slot>
`;
// Ensure to correctly include Bootstrap CSS for scoped styling

// TODO: define NewsHeadlines class
// Must implement private source (string) field with default null
// - Include `source` property with getter and setter
// - Setting `source` triggers news fetch of top headlines for the new source and updates (render) content
// Must implement private isLoaded (Boolean) field to track loading state with default false
// Must implement private articles (Array) field to hold fetched articles with default empty array
// The `constructor` should:
// - Attach shadow DOM
// - Clone and append template content to shadow root
// - Set references to articles slot and source slot
// - Set default source slot text to 'Top Headlines'
// - Initialize component in loading state
// Must implement private `fetchNews(source)` method to fetch news articles
// - If source is null or empty, return an empty array
// - Otherwise, use `fetchTopHeadlines(source)` to get articles
// - Dispatch `articles:loaded` event with source and articles in detail on successful fetch
// - Render a loading state while fetching and update `isLoaded` accordingly (e.g., false before load, true after load)
// - Ensure exceptions during loading do not prevent component from functioning
// - Append a div.error with error message to shadow root on failure with message "Failed to load news articles"
// Must implement `render()` method to update component UI
// - If `isLoaded` is false, show loading message "Loading news..."
// - If `isLoaded` is true, populate articles slot with article cards or a no articles message
//   - Each article card includes title, description, image, and link (see markup below)
//   - Markup for each article card:
//   <div class="card mb-3">
//     <div class="row g-0">
//       <div class="col-md-4">
//         <img src="<ARTICLE IMAGE URL>" class="img-fluid" alt="<ARTICLE TITLE>">
//       </div>
//       <div class="col-md-8">
//         <div class="card-body">
//           <h5 class="card-title"><ARTICLE TITLE></h5>
//           <p class="card-text"><ARTICLE DESCRIPTION></p>
//           <a href="<ARTICLE URL>" target="_blank" rel="noopener noreferrer">Read more</a>
//         </div>
//       </div>
//     </div>
//   </div>
class NewsHeadlines extends HTMLElement {
    #source = null;
    #isLoaded = false;
    #articles = [];
    #articlesSlot;
    #sourceSlot;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(template.content.cloneNode(true));

        //Default UI Condition
        if (this.#sourceSlot) {
            this.#sourceSlot.textContent = 'Top Headlines';
        }
        this.render();
    }
    get source() {
        return this.#source;
    }
    set source(value) {
        if (this.#source !== value) {
            this.#source = value;
            if (this.#sourceSlot) {
                this.#sourceSlot.textContent = value || 'Top Headlines';
            }
            this.#fetchNews(value);
        }
    } 
    async #fetchNews(source) {
        if (!source) {
            this.#articles = [];
            this.#isLoaded = true;
            this.render();
            return[];
        }
        this.#isLoaded = false;
        this.render();
        try {
            const articles = await fetchTopHeadlines(source);
            this.#articles = articles || [];
            this.#isLoaded = true;
            this.dispatchEvent(new CustomEvent('articles:loaded', {
                detail: { source, articles: this.#articles },
                bubbles: true,
                composed: true
            }));
            this.render();
        } catch (error) {
            console.error("News fetch error:", error);
            this.#isLoaded = true;
            this.#articles = [];
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error';
            errorDiv.textContent = 'Failed to load news articles';
            this.shadowRoot.appendChild(errorDiv);
            this.render();
        }
    }
    render() {
        if (!this.#articlesSlot) return;
        this.#articlesSlot.innerHTML = '';
        if (!this.#isLoaded) {
            this.#articlesSlot.textContent = 'Loading news...';
            return;
        }
        if (this.#articles.length === 0) {
            this.#articlesSlot.textContent = 'No articles available.';
            return;
        }
        const fragment = document.createDocumentFragment();
        this.#articles.forEach(article => {
            const card = document.createElement('div');
            card.className = 'card mb-3';
            card.innerHTML = `
                <div class="row g-0">
                    <div class="col-md-4">
                        <img src="${article.urlToImage || ''}" class="img-fluid" alt="${article.title}">
                    </div>
                    <div class="col-md-8">
                        <div class="card-body">
                            <h5 class="card-title">${article.title}</h5>
                            <p class="card-text">${article.description || ''}</p>
                            <a href="${article.url}" target="_black" class="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            `;
            fragment.appendChild(card);
        });
        this.#articlesSlot.appendChild(fragment);
    }
}
customElements.define('news-headlines', NewsHeadlines)