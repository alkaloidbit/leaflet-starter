import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
L.Icon.Default.imagePath = 'img/icon/';

export default function initMap(containerId) {
    const map = L.map(containerId).setView([48.8534951, 2.3483915], 7);
    map.zoomControl.setPosition('topright');

    // Add a tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
        maxZoom: 19,
        minZoom: 7,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    return map; // Return the map instance for further use
}
