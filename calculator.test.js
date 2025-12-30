const calculator = require('./calculator');

describe('calculator', () => {
    test('adds two numbers', () => {
        expect(calculator.add(2, 3)).toBe(5);
    });

    test('subtracts two numbers', () => {
        expect(calculator.subtract(5, 2)).toBe(3);
    });

    test('multiplies two numbers', () => {
        expect(calculator.multiply(3, 4)).toBe(12);
    });

    test('divides two numbers', () => {
        expect(calculator.divide(10, 2)).toBe(5);
    });

    test('handles division by zero', () => {
        expect(calculator.divide(10, 0)).toBe(Infinity);
    });

    test('works with negative numbers', () => {
        expect(calculator.add(-1, -1)).toBe(-2);
        expect(calculator.multiply(-2, 3)).toBe(-6);
    });

    test('works with decimal numbers', () => {
        expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3);
    });
});
