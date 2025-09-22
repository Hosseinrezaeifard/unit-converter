const LengthConverter = require('../src/converters/LengthConverter');

describe('LengthConverter', () => {
    let converter;

    beforeEach(() => {
        converter = new LengthConverter();
    });

    describe('Basic functionality', () => {
        test('should have correct type', () => {
            expect(converter.getType()).toBe('length');
        });

        test('should support cm, inch, and foot', () => {
            const supportedUnits = converter.getSupportedUnits();
            expect(supportedUnits).toContain('cm');
            expect(supportedUnits).toContain('inch');
            expect(supportedUnits).toContain('foot');
            expect(supportedUnits).toHaveLength(3);
        });

        test('should validate supported units correctly', () => {
            expect(converter.isUnitSupported('cm')).toBe(true);
            expect(converter.isUnitSupported('inch')).toBe(true);
            expect(converter.isUnitSupported('foot')).toBe(true);
            expect(converter.isUnitSupported('meter')).toBe(false);
        });
    });

    describe('Conversions', () => {
        test('should convert 10 cm to 3.94 inches (as specified in requirements)', () => {
            const result = converter.convert(10, 'cm', 'inch');
            expect(result).toBeCloseTo(3.94, 2);
        });

        test('should convert cm to foot', () => {
            const result = converter.convert(30.48, 'cm', 'foot');
            expect(result).toBeCloseTo(1, 2);
        });

        test('should convert inch to foot', () => {
            const result = converter.convert(12, 'inch', 'foot');
            expect(result).toBeCloseTo(1, 2);
        });

        test('should handle same unit conversion', () => {
            expect(converter.convert(10, 'cm', 'cm')).toBe(10);
            expect(converter.convert(5, 'inch', 'inch')).toBe(5);
            expect(converter.convert(2, 'foot', 'foot')).toBe(2);
        });

        test('should handle reverse conversions', () => {
            const cmToInch = converter.convert(10, 'cm', 'inch');
            const inchToCm = converter.convert(cmToInch, 'inch', 'cm');
            expect(inchToCm).toBeCloseTo(10, 1);
        });
    });

    describe('Error handling', () => {
        test('should throw error for invalid value types', () => {
            expect(() => converter.convert('10', 'cm', 'inch')).toThrow('Value must be a valid number');
            expect(() => converter.convert(NaN, 'cm', 'inch')).toThrow('Value must be a valid number');
        });

        test('should throw error for unsupported units', () => {
            expect(() => converter.convert(10, 'meter', 'inch')).toThrow("Unit 'meter' is not supported");
            expect(() => converter.convert(10, 'cm', 'yard')).toThrow("Unit 'yard' is not supported");
        });
    });
});
