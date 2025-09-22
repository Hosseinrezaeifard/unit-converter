const BaseConverter = require('../abstracts/BaseConverter');

/**
 * Volume converter supporting liter, gallon, and milliliter
 * Follows Single Responsibility Principle - only handles volume conversions
 */
class VolumeConverter extends BaseConverter {
    constructor() {
        // Base units in liters for easy conversion
        const units = {
            'liter': 1,        // 1 liter = 1 liter
            'gallon': 3.78541, // 1 US gallon = 3.78541 liters
            'ml': 0.001        // 1 ml = 0.001 liters
        };

        super('volume', units);
    }

    /**
     * Convert from one volume unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit (liter, gallon, ml)
     * @param {string} toUnit - Target unit (liter, gallon, ml)
     * @returns {number} Converted value rounded to 2 decimal places
     */
    convert(value, fromUnit, toUnit) {
        this.validateInput(value, fromUnit, toUnit);

        if (fromUnit === toUnit) {
            return value;
        }

        // Convert to liters first, then to target unit
        const litersValue = value * this.supportedUnits[fromUnit];
        const result = litersValue / this.supportedUnits[toUnit];

        return Math.round(result * 100) / 100; // Round to 2 decimal places
    }
}

module.exports = VolumeConverter;
