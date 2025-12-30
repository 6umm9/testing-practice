const reverseString = require('./reverseString');

test('reverses a simple string', () => {
    expect(reverseString('hello')).toBe('olleh');
});

test('reverses a string with spaces', () => {
    expect(reverseString('hello world')).toBe('dlrow olleh');
});

test('reverses a string with punctuation', () => {
    expect(reverseString('hello!')).toBe('!olleh');
});

test('works with an empty string', () => {
    expect(reverseString('')).toBe('');
});

test('works with a single character string', () => {
    expect(reverseString('a')).toBe('a');
});
