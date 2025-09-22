const VolumeConverter = require('../src/converters/VolumeConverter');

describe('VolumeConverter', () => {
    let converter;

    beforeEach(() => {
        converter = new VolumeConverter();
    });

    describe('Basic functionality', () => {
        test('should have correct type', () => {
            expect(converter.getType()).toBe('volume');
        });

        test('should support liter, gallon, and ml', () => {
            const supportedUnits = converter.getSupportedUnits();
            expect(supportedUnits).toContain('liter');
            expect(supportedUnits).toContain('gallon');
            expect(supportedUnits).toContain('ml');
            expect(supportedUnits).toHaveLength(3);
        });

        test('should validate supported units correctly', () => {
            expect(converter.isUnitSupported('liter')).toBe(true);
            expect(converter.isUnitSupported('gallon')).toBe(true);
            expect(converter.isUnitSupported('ml')).toBe(true);
            expect(converter.isUnitSupported('cup')).toBe(false);
        });
    });

    describe('Conversions', () => {
        test('should convert liters to gallons', () => {
            const result = converter.convert(1, 'liter', 'gallon');
            expect(result).toBeCloseTo(0.26, 2);
        });

        test('should convert gallons to liters', () => {
            const result = converter.convert(1, 'gallon', 'liter');
            expect(result).toBeCloseTo(3.79, 2);
        });

        test('should convert liters to ml', () => {
            expect(converter.convert(1, 'liter', 'ml')).toBe(1000);
            expect(converter.convert(0.5, 'liter', 'ml')).toBe(500);
        });

        test('should convert ml to liters', () => {
            expect(converter.convert(1000, 'ml', 'liter')).toBe(1);
            expect(converter.convert(500, 'ml', 'liter')).toBe(0.5);
        });

        test('should convert gallons to ml', () => {
            const result = converter.convert(1, 'gallon', 'ml');
            expect(result).toBeCloseTo(3785.41, 1);
        });

        test('should handle same unit conversion', () => {
            expect(converter.convert(2, 'liter', 'liter')).toBe(2);
            expect(converter.convert(5, 'gallon', 'gallon')).toBe(5);
            expect(converter.convert(1500, 'ml', 'ml')).toBe(1500);
        });

        test('should handle reverse conversions', () => {
            const literToGallon = converter.convert(5, 'liter', 'gallon');
            const gallonToLiter = converter.convert(literToGallon, 'gallon', 'liter');
            expect(gallonToLiter).toBeCloseTo(5, 1);
        });
    });

    describe('Error handling', () => {
        test('should throw error for invalid value types', () => {
            expect(() => converter.convert('2', 'liter', 'gallon')).toThrow('Value must be a valid number');
            expect(() => converter.convert(NaN, 'liter', 'gallon')).toThrow('Value must be a valid number');
        });

        test('should throw error for unsupported units', () => {
            expect(() => converter.convert(2, 'cup', 'liter')).toThrow("Unit 'cup' is not supported");
            expect(() => converter.convert(2, 'liter', 'pint')).toThrow("Unit 'pint' is not supported");
        });
    });
});
