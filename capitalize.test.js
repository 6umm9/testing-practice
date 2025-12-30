const capitalize = require('./capitalize');

test('capitalizes the first character of a lowercase string', () => {
    expect(capitalize('hello')).toBe('Hello');
});

test('works with already capitalized strings', () => {
    expect(capitalize('World')).toBe('World');
});

test('works with single character strings', () => {
    expect(capitalize('a')).toBe('A');
});

test('returns an empty string when given an empty string', () => {
    expect(capitalize('')).toBe('');
});

test('handles strings with numbers or special characters at the start', () => {
    expect(capitalize('123hello')).toBe('123hello');
    expect(capitalize('!hey')).toBe('!hey');
});
