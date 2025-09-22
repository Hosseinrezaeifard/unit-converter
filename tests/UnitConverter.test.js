const UnitConverter = require('../src/UnitConverter');
const LengthConverter = require('../src/converters/LengthConverter');

describe('UnitConverter', () => {
    let unitConverter;

    beforeEach(() => {
        unitConverter = new UnitConverter();
    });

    describe('Basic functionality', () => {
        test('should have all converter types', () => {
            const availableTypes = unitConverter.getAvailableTypes();
            expect(availableTypes).toContain('length');
            expect(availableTypes).toContain('speed');
            expect(availableTypes).toContain('temperature');
            expect(availableTypes).toContain('volume');
            expect(availableTypes).toContain('weight');
            expect(availableTypes).toHaveLength(5);
        });

        test('should get supported units for each type', () => {
            expect(unitConverter.getSupportedUnits('length')).toEqual(['cm', 'inch', 'foot']);
            expect(unitConverter.getSupportedUnits('speed')).toEqual(['kmh', 'mph', 'ms']);
            expect(unitConverter.getSupportedUnits('temperature')).toEqual(['celsius', 'fahrenheit', 'kelvin']);
            expect(unitConverter.getSupportedUnits('volume')).toEqual(['liter', 'gallon', 'ml']);
            expect(unitConverter.getSupportedUnits('weight')).toEqual(['kg', 'lb', 'oz']);
        });

        test('should check if units are supported', () => {
            expect(unitConverter.isUnitSupported('cm', 'length')).toBe(true);
            expect(unitConverter.isUnitSupported('meter', 'length')).toBe(false);
            expect(unitConverter.isUnitSupported('kmh', 'speed')).toBe(true);
            expect(unitConverter.isUnitSupported('celsius', 'temperature')).toBe(true);
        });

        test('should get converter info', () => {
            const info = unitConverter.getConverterInfo();
            expect(info).toHaveProperty('length');
            expect(info).toHaveProperty('speed');
            expect(info).toHaveProperty('temperature');
            expect(info).toHaveProperty('volume');
            expect(info).toHaveProperty('weight');

            expect(info.length.type).toBe('length');
            expect(info.length.supportedUnits).toEqual(['cm', 'inch', 'foot']);
        });
    });

    describe('Conversions', () => {
        test('should convert using length converter (main requirement: 10 cm = 3.94 inches)', () => {
            const result = unitConverter.convert(10, 'cm', 'inch', 'length');
            expect(result).toBeCloseTo(3.94, 2);
        });

        test('should convert using speed converter', () => {
            const result = unitConverter.convert(100, 'kmh', 'mph', 'speed');
            expect(result).toBeCloseTo(62.14, 1);
        });

        test('should convert using temperature converter', () => {
            const result = unitConverter.convert(0, 'celsius', 'fahrenheit', 'temperature');
            expect(result).toBe(32);
        });

        test('should convert using volume converter', () => {
            const result = unitConverter.convert(1, 'liter', 'ml', 'volume');
            expect(result).toBe(1000);
        });

        test('should convert using weight converter', () => {
            const result = unitConverter.convert(1, 'kg', 'lb', 'weight');
            expect(result).toBeCloseTo(2.20, 2);
        });
    });

    describe('Dependency Injection', () => {
        test('should accept custom converters', () => {
            const customConverters = new Map([
                ['length', new LengthConverter()]
            ]);
            const customUnitConverter = new UnitConverter(customConverters);

            expect(customUnitConverter.getAvailableTypes()).toEqual(['length']);
            const result = customUnitConverter.convert(10, 'cm', 'inch', 'length');
            expect(result).toBeCloseTo(3.94, 2);
        });

        test('should allow adding new converters (Open/Closed Principle)', () => {
            const mockConverter = {
                convert: jest.fn().mockReturnValue(100),
                getSupportedUnits: jest.fn().mockReturnValue(['unit1', 'unit2']),
                isUnitSupported: jest.fn().mockReturnValue(true),
                getType: jest.fn().mockReturnValue('mock')
            };

            unitConverter.addConverter('mock', mockConverter);

            expect(unitConverter.getAvailableTypes()).toContain('mock');
            const result = unitConverter.convert(50, 'unit1', 'unit2', 'mock');
            expect(result).toBe(100);
            expect(mockConverter.convert).toHaveBeenCalledWith(50, 'unit1', 'unit2');
        });
    });

    describe('Error handling', () => {
        test('should throw error for unsupported converter type', () => {
            expect(() => unitConverter.convert(10, 'cm', 'inch', 'area')).toThrow("Converter type 'area' is not supported");
        });

        test('should throw error when getting units for unsupported type', () => {
            expect(() => unitConverter.getSupportedUnits('area')).toThrow("Converter type 'area' is not supported");
        });

        test('should return false for unsupported converter type in isUnitSupported', () => {
            expect(unitConverter.isUnitSupported('cm', 'area')).toBe(false);
        });

        test('should throw error when adding invalid converter', () => {
            const invalidConverter = {
                convert: jest.fn()
                // Missing required methods
            };

            expect(() => unitConverter.addConverter('invalid', invalidConverter))
                .toThrow('Converter must implement IConverter interface');
        });

        test('should propagate errors from individual converters', () => {
            expect(() => unitConverter.convert('invalid', 'cm', 'inch', 'length'))
                .toThrow('Value must be a valid number');
        });
    });
});
