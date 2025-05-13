export default function initSearchBox(onSearch) {
    // Event listener for the search button
    document.getElementById('search-box-button').addEventListener('click', (e) => {
        e.preventDefault();
        const query = document.getElementById('search-box').value.trim();
        if (query) {
            onSearch(query); // Trigger the search action
        }
    });
}
