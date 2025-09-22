const BaseConverter = require('../abstracts/BaseConverter');

/**
 * Speed converter supporting km/h, mph, and m/s
 * Follows Single Responsibility Principle - only handles speed conversions
 */
class SpeedConverter extends BaseConverter {
    constructor() {
        // Base units in m/s for easy conversion
        const units = {
            'kmh': 1 / 3.6,    // 1 km/h = 1/3.6 m/s
            'mph': 0.44704,  // 1 mph = 0.44704 m/s
            'ms': 1          // 1 m/s = 1 m/s
        };

        super('speed', units);
    }

    /**
     * Convert from one speed unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit (kmh, mph, ms)
     * @param {string} toUnit - Target unit (kmh, mph, ms)
     * @returns {number} Converted value rounded to 2 decimal places
     */
    convert(value, fromUnit, toUnit) {
        this.validateInput(value, fromUnit, toUnit);

        if (fromUnit === toUnit) {
            return value;
        }

        // Convert to m/s first, then to target unit
        const msValue = value * this.supportedUnits[fromUnit];
        const result = msValue / this.supportedUnits[toUnit];

        return Math.round(result * 100) / 100; // Round to 2 decimal places
    }
}

module.exports = SpeedConverter;
