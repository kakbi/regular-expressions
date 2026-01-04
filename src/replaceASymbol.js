export function replaceASymbol(str) {
    // Your code
    if (typeof str !== "string") {
        return str;
    }
    return str.replace(/\ba[^a\s]*a\b/g, "!");
}
// replaceASymbol("aba accca zzz wwaww"); // "! ! zzz wwaww"
// replaceASymbol("zzz wwaww"); // "zzz wwaww"
