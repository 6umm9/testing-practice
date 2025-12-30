function isLetter(char) {
    return /[a-zA-Z]/.test(char);
}

function shiftChar(char, factor) {
    const code = char.charCodeAt(0);
    let base = 0;

    if (code >= 65 && code <= 90) {
        base = 65; // Uppercase
    } else if (code >= 97 && code <= 122) {
        base = 97; // Lowercase
    } else {
        return char;
    }

    // Normalize factor to be within 0-25
    const normalizedFactor = ((factor % 26) + 26) % 26;

    return String.fromCharCode(((code - base + normalizedFactor) % 26) + base);
}

function caesarCipher(string, shift) {
    return string
        .split('')
        .map((char) => (isLetter(char) ? shiftChar(char, shift) : char))
        .join('');
}

module.exports = caesarCipher;
