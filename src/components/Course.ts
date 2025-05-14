import L from 'leaflet';
import 'iconify-icon';
import validateData from '../services/validate';
import 'leaflet.markercluster';

function truncateString(str, maxLength) {
    return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
}

export default async function initCourse(index, data, map) {
    console.log('initCourses');
    const coursesContainer = document.getElementById('courses-container');
    const course = `<li><a id="course-${index}" href="#" class="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
      <h5 class="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">${data.title.rendered}</h5>
      <p class="font-normal text-gray-700 dark:text-gray-400">${truncateString(data.content.rendered, 100)}</p>
      </a></li>`;
    const courseElement = document.createRange().createContextualFragment(course);
    coursesContainer?.appendChild(courseElement);

    const clusterlayer = addMarkers(map, data.places);
    const bounds = clusterlayer.getBounds();

    const courseCard = document.getElementById(`course-${index}`);
    courseCard?.addEventListener('click', () => {
        if (bounds.isValid()) {
            map.fitBounds(bounds);
        } else {
            console.log('No valid bounds for the layer');
        }
    });
}

const customDivIcon = L.divIcon({
    html: `<div class="bg-blue-500 w-8 h-8 text-white rounded-full border-2 border-white flex items-center justify-center">
              <iconify-icon icon="mdi:map-marker"></iconify-icon>
           </div>`,
    className: '', // Keep it empty to avoid default Leaflet styles
    iconSize: [32, 32],
    iconAnchor: [16, 32],
});

function addMarkers(map, locations) {
    const markers = L.featureGroup();
    locations.forEach((location) => {
        const marker = L.marker([location.acf.latitude, location.acf.longitude], {
            icon: customDivIcon,
        });
        marker.bindTooltip(`<b>${location.title}</b>`);

        markers.addLayer(marker);
    });
    map.addLayer(markers);
    return markers;
}
