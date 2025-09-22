const TemperatureConverter = require('../src/converters/TemperatureConverter');

describe('TemperatureConverter', () => {
    let converter;

    beforeEach(() => {
        converter = new TemperatureConverter();
    });

    describe('Basic functionality', () => {
        test('should have correct type', () => {
            expect(converter.getType()).toBe('temperature');
        });

        test('should support celsius, fahrenheit, and kelvin', () => {
            const supportedUnits = converter.getSupportedUnits();
            expect(supportedUnits).toContain('celsius');
            expect(supportedUnits).toContain('fahrenheit');
            expect(supportedUnits).toContain('kelvin');
            expect(supportedUnits).toHaveLength(3);
        });

        test('should validate supported units correctly', () => {
            expect(converter.isUnitSupported('celsius')).toBe(true);
            expect(converter.isUnitSupported('fahrenheit')).toBe(true);
            expect(converter.isUnitSupported('kelvin')).toBe(true);
            expect(converter.isUnitSupported('rankine')).toBe(false);
        });
    });

    describe('Conversions', () => {
        test('should convert Celsius to Fahrenheit', () => {
            expect(converter.convert(0, 'celsius', 'fahrenheit')).toBe(32);
            expect(converter.convert(100, 'celsius', 'fahrenheit')).toBe(212);
            expect(converter.convert(37, 'celsius', 'fahrenheit')).toBeCloseTo(98.6, 1);
        });

        test('should convert Fahrenheit to Celsius', () => {
            expect(converter.convert(32, 'fahrenheit', 'celsius')).toBe(0);
            expect(converter.convert(212, 'fahrenheit', 'celsius')).toBe(100);
            expect(converter.convert(98.6, 'fahrenheit', 'celsius')).toBeCloseTo(37, 1);
        });

        test('should convert Celsius to Kelvin', () => {
            expect(converter.convert(0, 'celsius', 'kelvin')).toBeCloseTo(273.15, 2);
            expect(converter.convert(100, 'celsius', 'kelvin')).toBeCloseTo(373.15, 2);
            expect(converter.convert(-273.15, 'celsius', 'kelvin')).toBeCloseTo(0, 2);
        });

        test('should convert Kelvin to Celsius', () => {
            expect(converter.convert(273.15, 'kelvin', 'celsius')).toBeCloseTo(0, 2);
            expect(converter.convert(373.15, 'kelvin', 'celsius')).toBeCloseTo(100, 2);
            expect(converter.convert(0, 'kelvin', 'celsius')).toBeCloseTo(-273.15, 2);
        });

        test('should convert Fahrenheit to Kelvin', () => {
            expect(converter.convert(32, 'fahrenheit', 'kelvin')).toBeCloseTo(273.15, 2);
            expect(converter.convert(212, 'fahrenheit', 'kelvin')).toBeCloseTo(373.15, 2);
        });

        test('should handle same unit conversion', () => {
            expect(converter.convert(25, 'celsius', 'celsius')).toBe(25);
            expect(converter.convert(77, 'fahrenheit', 'fahrenheit')).toBe(77);
            expect(converter.convert(300, 'kelvin', 'kelvin')).toBe(300);
        });

        test('should handle reverse conversions', () => {
            const celsiusToFahrenheit = converter.convert(25, 'celsius', 'fahrenheit');
            const fahrenheitToCelsius = converter.convert(celsiusToFahrenheit, 'fahrenheit', 'celsius');
            expect(fahrenheitToCelsius).toBeCloseTo(25, 1);
        });
    });

    describe('Error handling', () => {
        test('should throw error for invalid value types', () => {
            expect(() => converter.convert('25', 'celsius', 'fahrenheit')).toThrow('Value must be a valid number');
            expect(() => converter.convert(NaN, 'celsius', 'fahrenheit')).toThrow('Value must be a valid number');
        });

        test('should throw error for unsupported units', () => {
            expect(() => converter.convert(25, 'rankine', 'celsius')).toThrow("Unit 'rankine' is not supported");
            expect(() => converter.convert(25, 'celsius', 'reaumur')).toThrow("Unit 'reaumur' is not supported");
        });
    });
});
