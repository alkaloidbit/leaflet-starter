// validateData.js
export default function validateData(data) {
    if (!Array.isArray(data)) {
        console.warn('Data is not an array:', data);
        return [];
    }

    return data.filter((item) => {
        if (!Array.isArray(item.places) || item.places.length === 0) {
            console.warn(`Invalid or empty places for item:`, item);
            return false;
        }
        return true;
    });
}
