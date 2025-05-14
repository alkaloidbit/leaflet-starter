export function showLoader() {
    const loader = document.getElementById('loading-spinner');
    loader.classList.remove('hidden');
    loader.classList.add('flex');
}

export function hideLoader() {
    const loader = document.getElementById('loading-spinner');
    loader.classList.remove('flex');
    loader.classList.add('hidden');
}
