import NiceSelect from 'nice-select2';
import searchLocation from '../services/fetchPublicData';
import { zoomToBounds, zoomToCoordinates } from '../components/Map';

const searchBoxElement = document.getElementById('search');
const searchInput = document.getElementById('search-box');
const resultsList = document.getElementById('search-results');

function debounce(func, delay) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
    };
}

async function handleSearchInput(event) {
    const query = event.target.value.trim();
    // Clear results if the query is empty
    console.log('query', query);
    if (!query) {
        resultsList.innerHTML = '';
        return;
    }
    if (query.length > 2) {
        // Fetch matching locations
        const results = await searchLocation(query);

        // Update the results list
        updateResultsList(results);
    }
}
// Update the list of results
function updateResultsList(results) {
    console.log('results', results);
    resultsList.innerHTML = '';

    if (results && results.length > 0) {
        results.forEach((result) => {
            const listItem = document.createElement('li');

            if (result.type === 'department') {
                listItem.textContent = `${result.name} (${result.code})`; // Example: result.name for city/department name
            } else {
                listItem.textContent = result.name;
            }
            listItem.setAttribute(
                'class',
                'result-item px-4 py-2 hover:bg-gray-100  cursor-pointer border-b border-gray-100 placeholder-gray-400 last:border-none'
            );

            // Add a click event to zoom the map when the result is clicked
            listItem.addEventListener('click', () => {
                if (result.type === 'city') {
                    zoomToCoordinates(result.coordinates);
                } else if (result.type === 'department') {
                    zoomToBounds(result.bounds);
                }
                resultsList.innerHTML = ''; // Clear results after selection
            });

            resultsList.appendChild(listItem);
        });
    } else {
        const noResultsItem = document.createElement('li');
        noResultsItem.setAttribute(
            'class',
            'result-item px-4 py-2 hover:bg-gray-100 text-6xl cursor-pointer border-b last:border-none'
        );
        noResultsItem.textContent = 'No results found';
        noResultsItem.classList.add('no-results');
        resultsList.appendChild(noResultsItem);
    }
}

export default function initSearchBox(onSearch) {
    // searchBoxElement?.classList.remove('hidden');
    // Event listener for the search button
    document.getElementById('search-box-button').addEventListener('click', (e) => {
        e.preventDefault();
        const query = document.getElementById('search-box').value.trim();
        if (query) {
            onSearch(query); // Trigger the search action
        }
    });

    // Debounce the search handler
    const debouncedSearchHandler = debounce(handleSearchInput, 300);

    // Attach the debounced handler to the input
    searchInput.addEventListener('input', debouncedSearchHandler);
}
