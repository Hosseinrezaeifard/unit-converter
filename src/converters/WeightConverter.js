const BaseConverter = require('../abstracts/BaseConverter');

/**
 * Weight converter supporting kilogram, pound, and ounce
 * Follows Single Responsibility Principle - only handles weight conversions
 */
class WeightConverter extends BaseConverter {
    constructor() {
        // Base units in kilograms for easy conversion
        const units = {
            'kg': 1,          // 1 kg = 1 kg
            'lb': 0.453592,   // 1 pound = 0.453592 kg
            'oz': 0.0283495   // 1 ounce = 0.0283495 kg
        };

        super('weight', units);
    }

    /**
     * Convert from one weight unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit (kg, lb, oz)
     * @param {string} toUnit - Target unit (kg, lb, oz)
     * @returns {number} Converted value rounded to 2 decimal places
     */
    convert(value, fromUnit, toUnit) {
        this.validateInput(value, fromUnit, toUnit);

        if (fromUnit === toUnit) {
            return value;
        }

        // Convert to kilograms first, then to target unit
        const kgValue = value * this.supportedUnits[fromUnit];
        const result = kgValue / this.supportedUnits[toUnit];

        return Math.round(result * 100) / 100; // Round to 2 decimal places
    }
}

module.exports = WeightConverter;
