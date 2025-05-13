import initMap from './components/Map';
import addMarkers from './components/Markers';
import fetchData from './services/api';
import validateData from './services/validate';
import { showLoader, hideLoader } from './services/loader';

export default async function App() {
    try {
        showLoader();
        // Fetch Courses for markers
        const rawData = await fetchData();
        const courses = validateData(rawData);
        const map = initMap('map'); // Pass the ID of your map container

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
