const PUBLIC_DATA_API_URL = import.meta.env.VITE_PUBLIC_DATA_API_URL;
const GEOJSON_DATA_URL = import.meta.env.VITE_GEOJSON_DATA_URL;

import L from 'leaflet';

export async function fetchCityData(cityName) {
    try {
        const response = await fetch(
            `${PUBLIC_DATA_API_URL}?q=${cityName}&limit=5&autocomplete=1&type=municipality`,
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

    try {
        // Fetch both data sources
        const [cityData, departmentData] = await Promise.all([
            fetchCityData(trimmedQuery),
            fetchDepartmentData(),
        ]);

        const cityMatches = cityData;

        // Check if the query matches a department
        const departmentMatch = departmentData.filter((feature) =>
            feature.properties.nom.toLowerCase().includes(trimmedQuery)
        );

        const formatedCityMatches = cityMatches.map((city) => {
            const { properties, geometry } = city;
            return {
                type: 'city',
                name: properties.label,
                coordinates: geometry.coordinates,
            };
        });

        const formatedDepartmentMatch = departmentMatch.map((department) => {
            return {
                type: 'department',
                name: department.properties.nom,
                code: department.properties.code,
                bounds: L.geoJSON(department).getBounds(),
            };
        });

        const results = [...formatedCityMatches, ...formatedDepartmentMatch];

        if (results.length > 0) {
            return results;
        }
        // If no match is found
        return null;
    } catch (error) {
        console.error('Error during location search:', error);
        return null;
    }
}
