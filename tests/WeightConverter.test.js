const WeightConverter = require('../src/converters/WeightConverter');

describe('WeightConverter', () => {
    let converter;

    beforeEach(() => {
        converter = new WeightConverter();
    });

    describe('Basic functionality', () => {
        test('should have correct type', () => {
            expect(converter.getType()).toBe('weight');
        });

        test('should support kg, lb, and oz', () => {
            const supportedUnits = converter.getSupportedUnits();
            expect(supportedUnits).toContain('kg');
            expect(supportedUnits).toContain('lb');
            expect(supportedUnits).toContain('oz');
            expect(supportedUnits).toHaveLength(3);
        });

        test('should validate supported units correctly', () => {
            expect(converter.isUnitSupported('kg')).toBe(true);
            expect(converter.isUnitSupported('lb')).toBe(true);
            expect(converter.isUnitSupported('oz')).toBe(true);
            expect(converter.isUnitSupported('gram')).toBe(false);
        });
    });

    describe('Conversions', () => {
        test('should convert kg to pounds', () => {
            const result = converter.convert(1, 'kg', 'lb');
            expect(result).toBeCloseTo(2.20, 2);
        });

        test('should convert pounds to kg', () => {
            const result = converter.convert(1, 'lb', 'kg');
            expect(result).toBeCloseTo(0.45, 2);
        });

        test('should convert kg to ounces', () => {
            const result = converter.convert(1, 'kg', 'oz');
            expect(result).toBeCloseTo(35.27, 1);
        });

        test('should convert ounces to kg', () => {
            const result = converter.convert(35.27, 'oz', 'kg');
            expect(result).toBeCloseTo(1, 1);
        });

        test('should convert pounds to ounces', () => {
            const result = converter.convert(1, 'lb', 'oz');
            expect(result).toBeCloseTo(16, 1);
        });

        test('should convert ounces to pounds', () => {
            const result = converter.convert(16, 'oz', 'lb');
            expect(result).toBeCloseTo(1, 1);
        });

        test('should handle same unit conversion', () => {
            expect(converter.convert(5, 'kg', 'kg')).toBe(5);
            expect(converter.convert(10, 'lb', 'lb')).toBe(10);
            expect(converter.convert(8, 'oz', 'oz')).toBe(8);
        });

        test('should handle reverse conversions', () => {
            const kgToLb = converter.convert(2.5, 'kg', 'lb');
            const lbToKg = converter.convert(kgToLb, 'lb', 'kg');
            expect(lbToKg).toBeCloseTo(2.5, 1);
        });
    });

    describe('Error handling', () => {
        test('should throw error for invalid value types', () => {
            expect(() => converter.convert('5', 'kg', 'lb')).toThrow('Value must be a valid number');
            expect(() => converter.convert(NaN, 'kg', 'lb')).toThrow('Value must be a valid number');
        });

        test('should throw error for unsupported units', () => {
            expect(() => converter.convert(5, 'gram', 'kg')).toThrow("Unit 'gram' is not supported");
            expect(() => converter.convert(5, 'kg', 'ton')).toThrow("Unit 'ton' is not supported");
        });
    });
});
