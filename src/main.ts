import './style.css';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

L.Icon.Default.imagePath = 'img/icon/';

const map = L.map('map').setView([48.8534951, 2.3483915], 7);
map.zoomControl.setPosition('topright');

L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', {
    maxZoom: 19,
    minZoom: 7,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const searchBox = document.getElementById('search-box');

fetch('http://local.archistory.test/wp-json/wp/v2/courses', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
    },
})
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
    });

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
                const suggestion = document.getElementById('suggestion-list');
                while (suggestion.firstChild) {
                    suggestion.removeChild(suggestion.firstChild);
                }

                data.features.forEach((feature) => {
                    // add li to suggestion-list
                    const li = document.createElement('li');
                    li.setAttribute('class', 'suggestion-item');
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
                    });
                });
            });
    }
});
