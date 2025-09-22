/**
 * Interface for unit converters following the Interface Segregation Principle
 * Each converter must implement these methods
 */
class IConverter {
    /**
     * Convert from one unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit
     * @param {string} toUnit - Target unit
     * @returns {number} Converted value
     * @throws {Error} If conversion is not supported
     */
    convert(value, fromUnit, toUnit) {
        throw new Error('convert method must be implemented');
    }

    /**
     * Get all supported units for this converter
     * @returns {Array<string>} Array of supported unit names
     */
    getSupportedUnits() {
        throw new Error('getSupportedUnits method must be implemented');
    }

    /**
     * Check if a unit is supported by this converter
     * @param {string} unit - Unit to check
     * @returns {boolean} True if unit is supported
     */
    isUnitSupported(unit) {
        throw new Error('isUnitSupported method must be implemented');
    }

    /**
     * Get the converter type (length, speed, etc.)
     * @returns {string} Converter type
     */
    getType() {
        throw new Error('getType method must be implemented');
    }
}

module.exports = IConverter;
