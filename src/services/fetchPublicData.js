const PUBLIC_DATA_API_URL = import.meta.env.VITE_PUBLIC_DATA_API_URL;
const GEOJSON_DATA_URL = import.meta.env.VITE_GEOJSON_DATA_URL;

import L from 'leaflet';

export async function fetchCityData(cityName) {
    try {
        const response = await fetch(
            `${PUBLIC_DATA_API_URL}?q=${cityName}&limit=3&autocomplete=1&type=municipality`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );
        if (!response.ok) throw new Error('Failed to fetch city data');
        const data = await response.json();
        return data.features || [];
    } catch (error) {
        console.error('Error fetching city data:', error);
        return [];
    }
}

export async function fetchDepartmentData() {
    try {
        const response = await fetch(GEOJSON_DATA_URL);
        if (!response.ok) throw new Error('Failed to fetch department data');
        const data = await response.json();
        return data.features || [];
    } catch (error) {
        console.error('Error fetching department data:', error);
        return [];
    }
}

export default async function searchLocation(query) {
    const trimmedQuery = query.trim().toLowerCase();

    console.log('trimmedQuery:', trimmedQuery);
    try {
        // Fetch both data sources
        const [cityData, departmentData] = await Promise.all([
            fetchCityData(trimmedQuery),
            fetchDepartmentData(),
        ]);

        console.log('cityData:', cityData);
        console.log('departmentData:', departmentData);
        // Check if the query matches a city
        const cityMatch = cityData.find(
            (feature) => feature.properties.label.toLowerCase() === trimmedQuery
        );

        console.log('cityMatch:', cityMatch);
        // Check if the query matches a department
        const departmentMatch = departmentData.find(
            (feature) => feature.properties.nom.toLowerCase() === trimmedQuery
        );

        console.log('departmentMatch:', departmentMatch);
        if (cityMatch) {
            const { geometry, properties } = cityMatch;
            return {
                type: 'city',
                name: properties.label,
                coordinates: geometry.coordinates,
            };
        }

        if (departmentMatch) {
            const { geometry, properties } = departmentMatch;
            const bounds = L.geoJSON(departmentMatch).getBounds();
            return {
                type: 'department',
                name: properties.nom,
                bounds: bounds,
            };
        }

        // If no match is found
        return null;
    } catch (error) {
        console.error('Error during location search:', error);
        return null;
    }
}
