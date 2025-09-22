const BaseConverter = require('../abstracts/BaseConverter');

/**
 * Temperature converter supporting Celsius, Fahrenheit, and Kelvin
 * Follows Single Responsibility Principle - only handles temperature conversions
 * Note: Temperature conversion requires special formulas, not simple multiplication
 */
class TemperatureConverter extends BaseConverter {
    constructor() {
        // For temperature, we don't use simple multiplication factors
        // We'll override the conversion logic completely
        const units = {
            'celsius': 1,
            'fahrenheit': 1,
            'kelvin': 1
        };

        super('temperature', units);
    }

    /**
     * Convert from one temperature unit to another
     * @param {number} value - The value to convert
     * @param {string} fromUnit - Source unit (celsius, fahrenheit, kelvin)
     * @param {string} toUnit - Target unit (celsius, fahrenheit, kelvin)
     * @returns {number} Converted value rounded to 2 decimal places
     */
    convert(value, fromUnit, toUnit) {
        this.validateInput(value, fromUnit, toUnit);

        if (fromUnit === toUnit) {
            return value;
        }

        let result;

        // Convert everything to Celsius first, then to target unit
        let celsiusValue;

        switch (fromUnit) {
            case 'celsius':
                celsiusValue = value;
                break;
            case 'fahrenheit':
                celsiusValue = (value - 32) * 5 / 9;
                break;
            case 'kelvin':
                celsiusValue = value - 273.15;
                break;
        }

        // Convert from Celsius to target unit
        switch (toUnit) {
            case 'celsius':
                result = celsiusValue;
                break;
            case 'fahrenheit':
                result = (celsiusValue * 9 / 5) + 32;
                break;
            case 'kelvin':
                result = celsiusValue + 273.15;
                break;
        }

        return Math.round(result * 100) / 100; // Round to 2 decimal places
    }
}

module.exports = TemperatureConverter;
