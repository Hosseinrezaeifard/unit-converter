const LengthConverter = require('./converters/LengthConverter');
const SpeedConverter = require('./converters/SpeedConverter');
const TemperatureConverter = require('./converters/TemperatureConverter');
const VolumeConverter = require('./converters/VolumeConverter');
const WeightConverter = require('./converters/WeightConverter');

/**
 * Main Unit Converter class that coordinates all specific converters
 * Follows Dependency Injection and Open/Closed principles
 * New converters can be added without modifying existing code
 */
class UnitConverter {
    constructor(converters = null) {
        // Dependency Injection: converters can be injected for testing
        this.converters = converters || new Map([
            ['length', new LengthConverter()],
            ['speed', new SpeedConverter()],
            ['temperature', new TemperatureConverter()],
            ['volume', new VolumeConverter()],
            ['weight', new WeightConverter()]
        ]);
    }

    /**
     * Convert a value from one unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit
     * @param {string} toUnit - Target unit
     * @param {string} type - Converter type (length, speed, temperature, volume, weight)
     * @returns {number} Converted value
     * @throws {Error} If converter type is not supported or conversion fails
     */
    convert(value, fromUnit, toUnit, type) {
        if (!this.converters.has(type)) {
            throw new Error(`Converter type '${type}' is not supported. Available types: ${this.getAvailableTypes().join(', ')}`);
        }

        const converter = this.converters.get(type);
        return converter.convert(value, fromUnit, toUnit);
    }

    /**
     * Get all available converter types
     * @returns {Array<string>} Array of available converter types
     */
    getAvailableTypes() {
        return Array.from(this.converters.keys());
    }

    /**
     * Get supported units for a specific converter type
     * @param {string} type - Converter type
     * @returns {Array<string>} Array of supported units for the type
     * @throws {Error} If converter type is not supported
     */
    getSupportedUnits(type) {
        if (!this.converters.has(type)) {
            throw new Error(`Converter type '${type}' is not supported. Available types: ${this.getAvailableTypes().join(', ')}`);
        }

        return this.converters.get(type).getSupportedUnits();
    }

    /**
     * Check if a unit is supported for a specific converter type
     * @param {string} unit - Unit to check
     * @param {string} type - Converter type
     * @returns {boolean} True if unit is supported for the type
     */
    isUnitSupported(unit, type) {
        if (!this.converters.has(type)) {
            return false;
        }

        return this.converters.get(type).isUnitSupported(unit);
    }

    /**
     * Add a new converter (Open/Closed Principle)
     * @param {string} type - Converter type name
     * @param {IConverter} converter - Converter instance
     * @throws {Error} If converter doesn't implement required interface
     */
    addConverter(type, converter) {
        // Check if converter implements required interface
        if (typeof converter.convert !== 'function' ||
            typeof converter.getSupportedUnits !== 'function' ||
            typeof converter.isUnitSupported !== 'function' ||
            typeof converter.getType !== 'function') {
            throw new Error('Converter must implement IConverter interface');
        }

        this.converters.set(type, converter);
    }

    /**
     * Get converter information for all types
     * @returns {Object} Object containing information about all converters
     */
    getConverterInfo() {
        const info = {};

        for (const [type, converter] of this.converters) {
            info[type] = {
                type: converter.getType(),
                supportedUnits: converter.getSupportedUnits()
            };
        }

        return info;
    }
}

module.exports = UnitConverter;
