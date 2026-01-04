export function isValidEmail(str) {
    // Your code
    if (typeof str !== "string") {
        return false;
    }
    // return /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
    //     str
    // );

    const emailPattern =
        /^[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
    return emailPattern.test(str);

    // const emailPattern =
    //     /^[A-Za-z0-9]+([._%+-]*[A-Za-z0-9])*@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    // return emailPattern.test(str);
}
