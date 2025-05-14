// validateData.js
export default function validateData(data) {
    console.log(data);

    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
        console.warn('Data is not a valid object:', data);
        return {};
    }

    const validatedData = {};

    Object.entries(data).forEach(([key, value]) => {
        if (!Array.isArray(value.places) || value.places.length === 0) {
            console.warn(`Invalid or empty places for key: ${key}`, value);
            return;
        }

        validatedData[key] = value;
    });

    return validatedData;
}
// export default function validateData(data) {
//     console.log(data);
//     if (!Array.isArray(data)) {
//         console.warn('Data is not an array:', data);
//         return [];
//     }
//
//     return data.filter((item) => {
//         if (!Array.isArray(item.places) || item.places.length === 0) {
//             console.warn(`Invalid or empty places for item:`, item);
//             return false;
//         }
//         return true;
//     });
// }
