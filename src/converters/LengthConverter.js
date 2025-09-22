const BaseConverter = require('../abstracts/BaseConverter');

/**
 * Length converter supporting centimeter, inch, and foot
 * Follows Single Responsibility Principle - only handles length conversions
 */
class LengthConverter extends BaseConverter {
    constructor() {
        // Base units in meters for easy conversion
        const units = {
            'cm': 0.01,      // 1 cm = 0.01 meters
            'inch': 0.0254,  // 1 inch = 0.0254 meters
            'foot': 0.3048   // 1 foot = 0.3048 meters
        };

        super('length', units);
    }

    /**
     * Convert from one length unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit (cm, inch, foot)
     * @param {string} toUnit - Target unit (cm, inch, foot)
     * @returns {number} Converted value rounded to 2 decimal places
     */
    convert(value, fromUnit, toUnit) {
        this.validateInput(value, fromUnit, toUnit);

        if (fromUnit === toUnit) {
            return value;
        }

        // Convert to meters first, then to target unit
        const metersValue = value * this.supportedUnits[fromUnit];
        const result = metersValue / this.supportedUnits[toUnit];

        return Math.round(result * 100) / 100; // Round to 2 decimal places
    }
}

module.exports = LengthConverter;
