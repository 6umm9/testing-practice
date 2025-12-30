const analyzeArray = require('./analyzeArray');

test('returns an object with average, min, max, and length', () => {
    const object = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(object).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6,
    });
});

test('handles an array with one number', () => {
    const object = analyzeArray([5]);
    expect(object).toEqual({
        average: 5,
        min: 5,
        max: 5,
        length: 1,
    });
});

test('handles negative numbers', () => {
    const object = analyzeArray([-1, -8, -3]);
    expect(object).toEqual({
        average: -4,
        min: -8,
        max: -1,
        length: 3,
    });
});

test('handles floating point numbers', () => {
    const object = analyzeArray([1.5, 2.5, 3.5]);
    expect(object).toEqual({
        average: 2.5,
        min: 1.5,
        max: 3.5,
        length: 3,
    });
});
