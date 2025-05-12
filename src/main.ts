import './style.css';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { fetchPlaces } from './fetchPlaces';
L.Icon.Default.imagePath = 'img/icon/';

const API_URL = 'http://local.archistory.test/wp-json/wp/v2/courses';
const spinner = document.getElementById('loading-spinner');
const coursesList = document.getElementById('courses-list');
const searchBox = document.getElementById('search-box');

const map = L.map('map').setView([48.8534951, 2.3483915], 7);
map.zoomControl.setPosition('topright');

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
    maxZoom: 19,
    minZoom: 7,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// GeoJson Departement
fetch('/leaflet-starter/contour-des-departements.geojson')
    .then((response) => response.json())
    .then((geojsonData) => {
        const geoJsonLayer = L.geoJSON(geojsonData, {
            style: {
                color: 'blue',
                opacity: 0.1,
                weight: 2,
                fillColor: '#f03',
                fillOpacity: 0.1,
            },
            onEachFeature: (feature, layer) => {
                if (feature.properties && feature.properties.nom) {
                    layer.bindPopup(
                        '<b>Code: </b>' +
                            feature.properties.code +
                            '<br><b>Nom: </b>' +
                            feature.properties.nom
                    );
                }
            },
        }).addTo(map);
        map.fitBounds(geoJsonLayer.getBounds());

        document.getElementById('search-box-button').addEventListener('click', (e) => {
            e.preventDefault();
            const input = document.getElementById('search-box').value.toLowerCase();

            // Find the matching feature
            const matchedFeature = geojsonData.features.find(
                (feature) => feature.properties.nom.toLowerCase() === input
            );

            if (matchedFeature) {
                // Zoom to the bounds of the matched feature
                const bounds = L.geoJSON(matchedFeature).getBounds();
                map.fitBounds(bounds);
            } else {
                alert('Department not found!');
            }
        });
    })
    .catch((error) => console.error('Error loading GeoJson:', error));

// Parcours et POI
async function loadPlaces() {
    // Show spinner
    spinner.classList.remove('hidden');

    try {
        const data = await fetchPlaces(API_URL);
        const courses = document.getElementById('courses-list');
        data.forEach((course) => {
            const courseElement = document.createElement('div');
            courseElement.setAttribute(
                'class',
                'course mb-4 p-4 bg-white rounded-lg shadow border'
            );

            courseElement.innerHTML = `
              <h2 class="text-lg font-bold mb-2">${course.title.rendered}</h2>
            `;

            if (course.places && course.places.length > 0) {
                const placesList = document.createElement('ul');
                placesList.setAttribute(
                    'class',
                    'places-list places-list list-disc pl-6 text-sm text-gray-600'
                );

                const placesLayer = L.layerGroup();

                course.places.forEach((place) => {
                    const placeItem = document.createElement('li');
                    placeItem.textContent = place.title; // Display place name
                    placesList.appendChild(placeItem);

                    // Marker for each POI
                    const marker = L.marker([place.acf.latitude, place.acf.longitude]).bindPopup(
                        place.title
                    );
                    placesLayer.addLayer(marker);
                });

                placesLayer.addTo(map);
                courseElement.appendChild(placesList);
            } else {
                // Optional: Add a message if no places exist
                const noPlacesMessage = document.createElement('p');
                noPlacesMessage.textContent = 'No places listed.';
                courseElement.appendChild(noPlacesMessage);
            }
            courses.appendChild(courseElement);
        });
    } catch (error) {
        console.error('Error fetchig places:', error);
    } finally {
        spinner?.classList.add('hidden');
    }
}

loadPlaces();

searchBox.addEventListener('input', function () {
    const searchBoxValue = searchBox.value;
    if (searchBoxValue.length > 2) {
        fetch(
            'https://api-adresse.data.gouv.fr/search/?q=' +
                searchBoxValue +
                '&limit=3&autocomplete=1&type=municipality',
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        )
            .then((response) => response.json())
            .then((data) => {
                const suggestion = document.getElementById('suggestions-list');
                suggestion.classList.remove('hidden');
                while (suggestion.firstChild) {
                    suggestion.removeChild(suggestion.firstChild);
                }

                data.features.forEach((feature) => {
                    // add li to suggestion-list
                    const li = document.createElement('li');
                    li.setAttribute(
                        'class',
                        'px-4 py-2 hover:bg-gray-100 cursor-pointer suggestion-item'
                    );
                    li.setAttribute('id', feature.properties.label);
                    li.innerHTML = feature.properties.label;
                    suggestion.appendChild(li);

                    // when the user click on a suggestion, change the value of the input to the suggestion and remove all the <li> elements
                    li.addEventListener('click', function () {
                        searchBox.value = feature.properties.label;
                        while (suggestion.firstChild) {
                            suggestion.removeChild(suggestion.firstChild);
                        }
                        // zoom at the center of the suggestion
                        map.setView(
                            [feature.geometry.coordinates[1], feature.geometry.coordinates[0]],
                            9
                        );
                        suggestion.classList.add('hidden');
                    });
                });
            });
    }
});
