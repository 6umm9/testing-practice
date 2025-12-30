const caesarCipher = require('./caesarCipher');

test('shifts characters by a given factor', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
});

test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
});

test('preserves case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('preserves punctuation and spaces', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('works with large shift factors (wrapping multiple times)', () => {
    expect(caesarCipher('abc', 29)).toBe('def');
});

test('works with negative shift factors', () => {
    expect(caesarCipher('def', -3)).toBe('abc');
});

test('works with an empty string', () => {
    expect(caesarCipher('', 3)).toBe('');
});
