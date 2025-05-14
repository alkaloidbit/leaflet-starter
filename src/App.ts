import { initMap, zoomToCoordinates, zoomToBounds } from './components/Map';
import addMarkers from './components/Markers';
import fetchData from './services/api';
import searchLocation from './services/fetchPublicData';
import validateData from './services/validate';
import { showLoader, hideLoader } from './services/loader';
import initSearchBox from './components/SearchBox';

async function handleSearch(query) {
    console.log(`Searching for: ${query}`);
    const result = await searchLocation(query);

    console.log('result', result);

    if (result && Object.keys(result).length > 0) {
        if (result.type === 'city') {
            console.log(`Zooming to city: ${result.name}`);
            zoomToCoordinates(result.coordinates); // Zoom to city coordinates
        } else if (result.type === 'department') {
            console.log(`Zooming to department: ${result.name}`);
            zoomToBounds(result.bounds); // Zoom to department bounds
        }
    } else {
        console.log('No results found for your search.');
    }
}

export default async function App() {
    try {
        showLoader();
        // Fetch Courses for markers
        const rawData = await fetchData();
        const courses = validateData(rawData);
        const map = initMap('map'); // Pass the ID of your map container
        const search = initSearchBox(handleSearch);

        // Add markers to the map
        courses.forEach((course) => {
            addMarkers(map, course.places);
        });
    } catch (error) {
        console.error('Error in App:', error);
        throw error;
    } finally {
        hideLoader();
    }
}
