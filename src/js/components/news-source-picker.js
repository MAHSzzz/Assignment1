// NewsSourcePicker component to allow users to select a news source

// TODO: import fetchTopHeadlineSources from news-api.js
import { fetchTopHeadlineSources } from "../api/news-api";
// TODO: define template for news-source-picker component
const template = document.createElement('template');
template.innerHTML = ` 
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.4.1/dist/css/bootstrap.min.css" integrity="sha384-Vkoo8x4CGsO3+Hhxv8T/Q5PaXtkKtu6ug5TOeNV6gBiFeWPGFN9MuhOf23Q9Ifjh" crossorigin="anonymous">
 <div>
   <select class="form-select" aria-label="News Source Selector">
     <option selected>Select a news source</option>
   </select>
 </div>
`;
// Ensure to correctly include Bootstrap CSS for scoped styling

// TODO: define NewsSourcePicker class
// Must implement private sources (Array) field to hold news sources with default empty array
// Must implement private selectedSource (string) field to hold currently selected source with default null
// The `constructor` should:
// - Attach shadow DOM
// - Clone and append template content to shadow root
// - Set reference to select element and add change event listener
// Must implement private `onChange()` method to handle selection changes
// - Update `selectedSource` based on user selection
// - Dispatch `source:changed` event with selected source id (as `source`) in detail
// Must implement `connectedCallback` to load sources and populate select options
// - Ensure exceptions during loading do not prevent component from functioning
// - Append a div.error with error message to shadow root on failure with message "Failed to load news sources"
// Must implement `disconnectedCallback` to remove event listener
// Must implement private `loadSources` method to fetch news sources using `fetchTopHeadlineSources()`
// Must implement private `populateSelect` method to create option elements for each source and append to select
// - Each option's value should be the source id and text should be the source name (see markup below)
// <option value="<SOURCE ID>"><SOURCE NAME></option>
//
// NOTE: selecting the first option ("Select a news source") should not cause problems; handle it appropriately in the event dispatching
class NewsSourcePicker extends HTMLElement {
    #sources = [];
    #selectedSource = null;
    #selectElement = null;
    #abortController = null;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
        this.#selectElement = this.shadowRoot.querySelector('select');
        this.#selectElement.addEventListener('change', this.#onChange);
        this.onChange = this.#onChange.bind(this);
    }
    #onChange(event) {
        const value = event.target.value;
        this.selectedSource = value || null;
        this.dispatchEvent(new CustomEvent('source:changed', {
            detail: { source: this.selectedSource },
            bubbles: true,
            composed: true
        }));
    }
    async connectedCallback() {
        try {
            this.#sources = await this.#loadSources();
            this.#populateSelect(this.#sources);
        } catch (error) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error';
            errorDiv.textContent = 'Failed to load news sources';
            this.shadowRoot.appendChild(errorDiv);
        }
    }
    disconnectedCallback() {
        this.#selectElement.removeEventListener('change', this.#onChange)
    }
    async #loadSources() {
        return await fetchTopHeadlineSources();
    }
    #populateSelect (sources) {
        sources.forEach(source => {
            const option = document.createElement('option');
            option.value = source.id;
            option.textConent = source.name;
            this.#selectElement.appendChild(option);
        });
    }
}
customElements.define('news-source-picker', NewsSourcePicker)