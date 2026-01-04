export function hasDigit(str) {
    // Your code
    if (typeof str !== "string") {
        return false;
    }
    let regexp = /\d/;
    return regexp.test(str);
}
// hasDigit("SomeSome"); // false
// hasDigit("Some7Name"); // true
// hasDigit("44"); // true
// hasDigit(); // false
// hasDigit(null); // false
