export function showLoader() {
    const loader = document.getElementById('loading-spinner');
    loader.classList.remove('hidden');
}

export function hideLoader() {
    const loader = document.getElementById('loading-spinner');
    loader.classList.add('hidden');
}
