const IConverter = require('../interfaces/IConverter');

/**
 * Abstract base class for all converters
 * Implements common functionality following DRY principle
 */
class BaseConverter extends IConverter {
    constructor(type, units) {
        super();
        this.type = type;
        this.supportedUnits = units;
    }

    /**
     * Get all supported units for this converter
     * @returns {Array<string>} Array of supported unit names
     */
    getSupportedUnits() {
        return Object.keys(this.supportedUnits);
    }

    /**
     * Check if a unit is supported by this converter
     * @param {string} unit - Unit to check
     * @returns {boolean} True if unit is supported
     */
    isUnitSupported(unit) {
        return this.getSupportedUnits().includes(unit);
    }

    /**
     * Get the converter type
     * @returns {string} Converter type
     */
    getType() {
        return this.type;
    }

    /**
     * Validate input parameters
     * @param {number} value - Value to validate
     * @param {string} fromUnit - Source unit to validate
     * @param {string} toUnit - Target unit to validate
     * @throws {Error} If parameters are invalid
     */
    validateInput(value, fromUnit, toUnit) {
        if (typeof value !== 'number' || isNaN(value)) {
            throw new Error('Value must be a valid number');
        }

        if (!this.isUnitSupported(fromUnit)) {
            throw new Error(`Unit '${fromUnit}' is not supported. Supported units: ${this.getSupportedUnits().join(', ')}`);
        }

        if (!this.isUnitSupported(toUnit)) {
            throw new Error(`Unit '${toUnit}' is not supported. Supported units: ${this.getSupportedUnits().join(', ')}`);
        }
    }

    /**
     * Convert from one unit to another
     * Must be implemented by subclasses
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit
     * @param {string} toUnit - Target unit
     * @returns {number} Converted value
     */
    convert(value, fromUnit, toUnit) {
        throw new Error('convert method must be implemented by subclass');
    }
}

module.exports = BaseConverter;
