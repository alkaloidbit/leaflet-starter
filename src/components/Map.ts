import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
L.Icon.Default.imagePath = 'img/icon/';

let map;

export function initMap(containerId) {
    map = L.map(containerId, {
        center: [48.8534951, 2.3483915],
        zoom: 7,
        zoomSnap: 0.25,
        scrollWheelZoom: 'center',
    });

    const GpsControl = L.Control.extend({
        options: {
            position: 'topright', // Position of the button
        },

        onAdd: function (map) {
            const container = L.DomUtil.create(
                'div',
                'leaflet-bar leaflet-control leaflet-control-custom'
            );

            container.innerHTML = `<button 
                                            style="
                                                background: white; 
                                                border: none; 
                                                padding: 8px; 
                                                cursor: pointer;
                                                box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                                                font-size: 16px;
                                                "
                                            title="Go to your location">

                                          <iconify-icon icon="mdi:crosshairs"></iconify-icon>
                                        </button>`;

            container.onclick = function () {
                if (!navigator.geolocation) {
                    alert('Geolocation is not supported by your browser.');
                    return;
                }

                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        map.flyTo([latitude, longitude], 15); // Zoom to the location
                    },
                    (error) => {
                        console.error('Geolocation error:', error);
                        alert('Unable to retrieve your location.');
                    }
                );
            };

            return container;
        },
    });

    map.zoomControl.setPosition('topright');
    map.addControl(new GpsControl());

    // Add a tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
        maxZoom: 19,
        minZoom: 7,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    return map; // Return the map instance for further use
}

export function zoomToCoordinates([lng, lat]) {
    console.log(lng, lat);
    map.setView([lat, lng], 12); // Adjust the zoom level as needed
}

export function zoomToBounds(bounds) {
    console.log(bounds);
    map.fitBounds(bounds);
}
