const { UnitConverter } = require('./index');

/**
 * Demo showing how to use the Unit Converter
 * This demonstrates all the conversion types and features
 */

function runDemo() {
    console.log('🧮 Unit Converter Demo');
    console.log('='.repeat(50));

    const converter = new UnitConverter();

    // Show available converter types
    console.log('\n📋 Available Converter Types:');
    converter.getAvailableTypes().forEach(type => {
        console.log(`  • ${type}: ${converter.getSupportedUnits(type).join(', ')}`);
    });

    console.log('\n🔄 Example Conversions:');
    console.log('-'.repeat(30));

    // Length conversions (including the main requirement)
    console.log('\n📏 Length Conversions:');
    try {
        const cm10ToInch = converter.convert(10, 'cm', 'inch', 'length');
        console.log(`  10 cm = ${cm10ToInch} inches ✓ (requirement met)`);

        const inch12ToFoot = converter.convert(12, 'inch', 'foot', 'length');
        console.log(`  12 inches = ${inch12ToFoot} feet`);

        const foot3ToCm = converter.convert(3, 'foot', 'cm', 'length');
        console.log(`  3 feet = ${foot3ToCm} cm`);
    } catch (error) {
        console.error(`  Error: ${error.message}`);
    }

    // Speed conversions
    console.log('\n🚗 Speed Conversions:');
    try {
        const kmh100ToMph = converter.convert(100, 'kmh', 'mph', 'speed');
        console.log(`  100 km/h = ${kmh100ToMph} mph`);

        const mph60ToMs = converter.convert(60, 'mph', 'ms', 'speed');
        console.log(`  60 mph = ${mph60ToMs} m/s`);

        const ms10ToKmh = converter.convert(10, 'ms', 'kmh', 'speed');
        console.log(`  10 m/s = ${ms10ToKmh} km/h`);
    } catch (error) {
        console.error(`  Error: ${error.message}`);
    }

    // Temperature conversions
    console.log('\n🌡️  Temperature Conversions:');
    try {
        const celsius0ToF = converter.convert(0, 'celsius', 'fahrenheit', 'temperature');
        console.log(`  0°C = ${celsius0ToF}°F`);

        const fahrenheit100ToC = converter.convert(100, 'fahrenheit', 'celsius', 'temperature');
        console.log(`  100°F = ${fahrenheit100ToC}°C`);

        const celsius25ToK = converter.convert(25, 'celsius', 'kelvin', 'temperature');
        console.log(`  25°C = ${celsius25ToK}K`);
    } catch (error) {
        console.error(`  Error: ${error.message}`);
    }

    // Volume conversions
    console.log('\n🥤 Volume Conversions:');
    try {
        const liter1ToGallon = converter.convert(1, 'liter', 'gallon', 'volume');
        console.log(`  1 liter = ${liter1ToGallon} gallons`);

        const gallon1ToMl = converter.convert(1, 'gallon', 'ml', 'volume');
        console.log(`  1 gallon = ${gallon1ToMl} ml`);

        const ml500ToLiter = converter.convert(500, 'ml', 'liter', 'volume');
        console.log(`  500 ml = ${ml500ToLiter} liters`);
    } catch (error) {
        console.error(`  Error: ${error.message}`);
    }

    // Weight conversions
    console.log('\n⚖️  Weight Conversions:');
    try {
        const kg1ToLb = converter.convert(1, 'kg', 'lb', 'weight');
        console.log(`  1 kg = ${kg1ToLb} pounds`);

        const lb1ToOz = converter.convert(1, 'lb', 'oz', 'weight');
        console.log(`  1 pound = ${lb1ToOz} ounces`);

        const oz16ToKg = converter.convert(16, 'oz', 'kg', 'weight');
        console.log(`  16 ounces = ${oz16ToKg} kg`);
    } catch (error) {
        console.error(`  Error: ${error.message}`);
    }

    // Error handling demonstration
    console.log('\n❌ Error Handling Examples:');
    console.log('-'.repeat(30));

    try {
        converter.convert(10, 'meter', 'cm', 'length');
    } catch (error) {
        console.log(`  ✓ Unsupported unit caught: ${error.message}`);
    }

    try {
        converter.convert('invalid', 'cm', 'inch', 'length');
    } catch (error) {
        console.log(`  ✓ Invalid value caught: ${error.message}`);
    }

    try {
        converter.convert(10, 'cm', 'inch', 'area');
    } catch (error) {
        console.log(`  ✓ Unsupported type caught: ${error.message}`);
    }

    // Feature demonstration
    console.log('\n🔍 Feature Demonstration:');
    console.log('-'.repeat(30));

    console.log('\n📊 Converter Information:');
    const info = converter.getConverterInfo();
    Object.entries(info).forEach(([type, details]) => {
        console.log(`  ${type}: ${details.supportedUnits.join(', ')}`);
    });

    console.log('\n✅ Unit Support Check:');
    console.log(`  Is 'cm' supported for length? ${converter.isUnitSupported('cm', 'length')}`);
    console.log(`  Is 'meter' supported for length? ${converter.isUnitSupported('meter', 'length')}`);

    console.log('\n🎉 Demo completed successfully!');
    console.log('\nTo use this converter in your code:');
    console.log('```javascript');
    console.log('const { UnitConverter } = require("./src/index");');
    console.log('const converter = new UnitConverter();');
    console.log('const result = converter.convert(10, "cm", "inch", "length");');
    console.log('console.log(result); // 3.94');
    console.log('```');
}

// Run the demo if this file is executed directly
if (require.main === module) {
    runDemo();
}

module.exports = { runDemo };
