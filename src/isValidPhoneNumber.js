export function isValidPhoneNumber(str) {
    // Your code
    if (typeof str !== "string") {
        return false;
    }
    return /^\d{3}-\d{3}-\d{4}$/.test(str);
}
// isValidPhoneNumber("444-444-4444"); // true
// isValidPhoneNumber("222 222 2222"); // false
// isValidPhoneNumber("2222"); // false
// isValidPhoneNumber(null); // false
// isValidPhoneNumber(); // false
