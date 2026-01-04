export function filterArrayContainsString(array, str) {
    // Your code
    if (typeof str !== "string") {
        return array;
    }
    let regexp = new RegExp(str);
    const filteredArr = array.filter((item) => regexp.test(item));
    return filteredArr;
}
let arr = ["apple", "pineapple", "orange", "lemon"];

filterArrayContainsString(arr, "ap"); // ['apple', 'pineapple']
filterArrayContainsString(arr); // ['apple', 'pineapple', 'orange', 'lemon']
filterArrayContainsString(arr, "ppp"); // []
