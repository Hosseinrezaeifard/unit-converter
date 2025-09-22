const SpeedConverter = require('../src/converters/SpeedConverter');

describe('SpeedConverter', () => {
    let converter;

    beforeEach(() => {
        converter = new SpeedConverter();
    });

    describe('Basic functionality', () => {
        test('should have correct type', () => {
            expect(converter.getType()).toBe('speed');
        });

        test('should support kmh, mph, and ms', () => {
            const supportedUnits = converter.getSupportedUnits();
            expect(supportedUnits).toContain('kmh');
            expect(supportedUnits).toContain('mph');
            expect(supportedUnits).toContain('ms');
            expect(supportedUnits).toHaveLength(3);
        });

        test('should validate supported units correctly', () => {
            expect(converter.isUnitSupported('kmh')).toBe(true);
            expect(converter.isUnitSupported('mph')).toBe(true);
            expect(converter.isUnitSupported('ms')).toBe(true);
            expect(converter.isUnitSupported('fps')).toBe(false);
        });
    });

    describe('Conversions', () => {
        test('should convert km/h to mph', () => {
            const result = converter.convert(100, 'kmh', 'mph');
            expect(result).toBeCloseTo(62.14, 1);
        });

        test('should convert mph to km/h', () => {
            const result = converter.convert(60, 'mph', 'kmh');
            expect(result).toBeCloseTo(96.56, 1);
        });

        test('should convert km/h to m/s', () => {
            const result = converter.convert(36, 'kmh', 'ms');
            expect(result).toBeCloseTo(10, 2);
        });

        test('should convert m/s to km/h', () => {
            const result = converter.convert(10, 'ms', 'kmh');
            expect(result).toBeCloseTo(36, 2);
        });

        test('should handle same unit conversion', () => {
            expect(converter.convert(50, 'kmh', 'kmh')).toBe(50);
            expect(converter.convert(30, 'mph', 'mph')).toBe(30);
            expect(converter.convert(15, 'ms', 'ms')).toBe(15);
        });

        test('should handle reverse conversions', () => {
            const kmhToMph = converter.convert(100, 'kmh', 'mph');
            const mphToKmh = converter.convert(kmhToMph, 'mph', 'kmh');
            expect(mphToKmh).toBeCloseTo(100, 1);
        });
    });

    describe('Error handling', () => {
        test('should throw error for invalid value types', () => {
            expect(() => converter.convert('50', 'kmh', 'mph')).toThrow('Value must be a valid number');
            expect(() => converter.convert(NaN, 'kmh', 'mph')).toThrow('Value must be a valid number');
        });

        test('should throw error for unsupported units', () => {
            expect(() => converter.convert(50, 'fps', 'mph')).toThrow("Unit 'fps' is not supported");
            expect(() => converter.convert(50, 'kmh', 'knot')).toThrow("Unit 'knot' is not supported");
        });
    });
});
