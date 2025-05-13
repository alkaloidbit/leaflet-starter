import L from 'leaflet';

export default function addMarkers(map, locations) {
    locations.forEach((location) => {
        const marker = L.marker([location.acf.latitude, location.acf.longitude]).addTo(map);
        marker.bindPopup(`<b>${location.name}</b><br>${location.description}`);
    });
}
