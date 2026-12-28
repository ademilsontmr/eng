// Units for /guide/unit-converter/. A value in the base unit is `value * factor + offset`.
// Factors are the standard defined values, or derived from them.
export interface Unit { id: string; name: string; symbol: string; factor: number; offset?: number }
export interface Quantity { id: string; name: string; units: Unit[]; start: [from: string, to: string]; examples: [value: number, from: string, to: string][] }

const u = (id: string, name: string, symbol: string, factor: number, offset?: number): Unit => ({ id, name, symbol, factor, offset });
const lbf = 4.4482216152605;
const btu = 1055.05585262;
const gallon = 0.003785411784;
const ft3 = 0.028316846592;

export const quantities: Quantity[] = [
  { id: 'length', name: 'Length', start: ['in', 'mm'], examples: [[1, 'in', 'mm'], [1, 'ft', 'm'], [1, 'mi', 'km'], [1, 'm', 'ft']], units: [
    u('um', 'Micrometers', 'µm', 1e-6), u('mm', 'Millimeters', 'mm', 0.001), u('cm', 'Centimeters', 'cm', 0.01), u('m', 'Meters', 'm', 1), u('km', 'Kilometers', 'km', 1000),
    u('mil', 'Mils (thousandths of an inch)', 'mil', 0.0000254), u('in', 'Inches', 'in', 0.0254), u('ft', 'Feet', 'ft', 0.3048), u('yd', 'Yards', 'yd', 0.9144), u('mi', 'Miles', 'mi', 1609.344)] },
  { id: 'area', name: 'Area', start: ['ft2', 'm2'], examples: [[1, 'in2', 'mm2'], [1, 'ft2', 'm2'], [1, 'm2', 'ft2'], [1, 'acre', 'ha']], units: [
    u('mm2', 'Square millimeters', 'mm²', 1e-6), u('cm2', 'Square centimeters', 'cm²', 1e-4), u('m2', 'Square meters', 'm²', 1), u('ha', 'Hectares', 'ha', 1e4), u('km2', 'Square kilometers', 'km²', 1e6),
    u('in2', 'Square inches', 'in²', 0.00064516), u('ft2', 'Square feet', 'ft²', 0.09290304), u('acre', 'Acres', 'ac', 4046.8564224)] },
  { id: 'volume', name: 'Volume', start: ['gal', 'l'], examples: [[1, 'gal', 'l'], [1, 'l', 'in3'], [1, 'ft3', 'l'], [1, 'm3', 'ft3']], units: [
    u('ml', 'Milliliters', 'mL', 1e-6), u('l', 'Liters', 'L', 0.001), u('m3', 'Cubic meters', 'm³', 1), u('in3', 'Cubic inches', 'in³', 0.000016387064), u('ft3', 'Cubic feet', 'ft³', ft3),
    u('gal', 'US gallons', 'gal (US)', gallon), u('impgal', 'Imperial gallons', 'gal (UK)', 0.00454609)] },
  { id: 'mass', name: 'Mass', start: ['lb', 'kg'], examples: [[1, 'lb', 'kg'], [1, 'kg', 'lb'], [1, 'oz', 'g'], [1, 't', 'lb']], units: [
    u('g', 'Grams', 'g', 0.001), u('kg', 'Kilograms', 'kg', 1), u('t', 'Metric tons', 't', 1000), u('oz', 'Ounces', 'oz', 0.028349523125), u('lb', 'Pounds', 'lb', 0.45359237), u('ton', 'US (short) tons', 'ton (US)', 907.18474)] },
  { id: 'temperature', name: 'Temperature', start: ['f', 'c'], examples: [[32, 'f', 'c'], [100, 'c', 'f'], [-40, 'c', 'f'], [20, 'c', 'k']], units: [
    u('c', 'Celsius', '°C', 1, 273.15), u('f', 'Fahrenheit', '°F', 5 / 9, (459.67 * 5) / 9), u('k', 'Kelvin', 'K', 1)] },
  { id: 'force', name: 'Force', start: ['lbf', 'n'], examples: [[1, 'lbf', 'n'], [1, 'kgf', 'n'], [1, 'kn', 'lbf']], units: [
    u('n', 'Newtons', 'N', 1), u('kn', 'Kilonewtons', 'kN', 1000), u('kgf', 'Kilograms-force', 'kgf', 9.80665), u('lbf', 'Pounds-force', 'lbf', lbf)] },
  { id: 'pressure', name: 'Pressure and stress', start: ['psi', 'bar'], examples: [[1, 'bar', 'psi'], [100, 'psi', 'kpa'], [1, 'mpa', 'psi'], [1, 'atm', 'kpa']], units: [
    u('pa', 'Pascals', 'Pa', 1), u('kpa', 'Kilopascals', 'kPa', 1000), u('mpa', 'Megapascals', 'MPa', 1e6), u('bar', 'Bar', 'bar', 1e5), u('atm', 'Standard atmospheres', 'atm', 101325),
    u('psi', 'Pounds per square inch', 'psi', lbf / 0.00064516), u('mmhg', 'Millimeters of mercury', 'mmHg', 133.322387415)] },
  { id: 'torque', name: 'Torque', start: ['lbfft', 'nm'], examples: [[1, 'lbfft', 'nm'], [100, 'nm', 'lbfft'], [1, 'kgfm', 'nm']], units: [
    u('nm', 'Newton meters', 'N·m', 1), u('kgfm', 'Kilogram-force meters', 'kgf·m', 9.80665), u('lbfft', 'Pound-feet', 'lbf·ft', lbf * 0.3048), u('lbfin', 'Pound-inches', 'lbf·in', lbf * 0.0254)] },
  { id: 'energy', name: 'Energy', start: ['kwh', 'mj'], examples: [[1, 'kwh', 'mj'], [1, 'btu', 'kj'], [1, 'kwh', 'btu'], [1, 'kcal', 'kj']], units: [
    u('j', 'Joules', 'J', 1), u('kj', 'Kilojoules', 'kJ', 1000), u('mj', 'Megajoules', 'MJ', 1e6), u('wh', 'Watt-hours', 'Wh', 3600), u('kwh', 'Kilowatt-hours', 'kWh', 3.6e6),
    u('kcal', 'Kilocalories', 'kcal', 4184), u('btu', 'British thermal units', 'BTU', btu)] },
  { id: 'power', name: 'Power', start: ['hp', 'kw'], examples: [[1, 'hp', 'kw'], [100, 'kw', 'hp'], [1, 'ps', 'kw'], [12000, 'btuh', 'kw']], units: [
    u('w', 'Watts', 'W', 1), u('kw', 'Kilowatts', 'kW', 1000), u('mw', 'Megawatts', 'MW', 1e6), u('hp', 'Horsepower (mechanical)', 'hp', lbf * 0.3048 * 550), u('ps', 'Horsepower (metric)', 'PS', 735.49875), u('btuh', 'BTU per hour', 'BTU/h', btu / 3600)] },
  { id: 'speed', name: 'Speed', start: ['mph', 'kmh'], examples: [[60, 'mph', 'kmh'], [100, 'kmh', 'mph'], [1, 'ms', 'kmh'], [1, 'kn', 'kmh']], units: [
    u('ms', 'Meters per second', 'm/s', 1), u('kmh', 'Kilometers per hour', 'km/h', 1 / 3.6), u('fts', 'Feet per second', 'ft/s', 0.3048), u('mph', 'Miles per hour', 'mph', 0.44704), u('kn', 'Knots', 'kn', 1852 / 3600)] },
  { id: 'flow', name: 'Flow rate', start: ['gpm', 'lmin'], examples: [[1, 'gpm', 'lmin'], [1, 'm3h', 'lmin'], [100, 'cfm', 'm3h']], units: [
    u('lmin', 'Liters per minute', 'L/min', 0.001 / 60), u('m3h', 'Cubic meters per hour', 'm³/h', 1 / 3600), u('gpm', 'US gallons per minute', 'gpm', gallon / 60), u('cfm', 'Cubic feet per minute', 'cfm', ft3 / 60)] },
];

export const unitOf = (q: Quantity, id: string) => {
  const unit = q.units.find((x) => x.id === id);
  if (!unit) throw new Error(`No unit "${id}" in ${q.name}`);
  return unit;
};

export function convert(value: number, from: Unit, to: Unit): number {
  if (from === to) return value;
  if (from.offset === undefined && to.offset === undefined) return (value * from.factor) / to.factor;
  const result = (value * from.factor + (from.offset ?? 0) - (to.offset ?? 0)) / to.factor;
  return Math.round(result * 1e9) / 1e9; // subtracting offsets leaves noise where zero is exact
}

/** Six significant digits; scientific notation for very large and very small numbers. */
export function format(value: number): string {
  const n = Number(value.toPrecision(6));
  const size = Math.abs(n);
  if (size && (size >= 1e12 || size < 1e-6)) {
    const [digits, power] = n.toExponential().split('e');
    return `${digits} × 10^${Number(power)}`.replace('-', '−').replace('^-', '^−');
  }
  return n.toLocaleString('en-US', { maximumFractionDigits: 12 }).replace('-', '−');
}

/** Accepts 1,234.5 as well as a decimal comma (2,5) and scientific notation (1e6). */
export function parse(text: string): number {
  let t = text.trim().replace(/\s/g, '').replace('−', '-');
  if (/^[-+]?\d{1,3}(,\d{3})+(\.\d*)?$/.test(t)) t = t.replaceAll(',', '');
  else if (/^[-+]?\d*,\d+$/.test(t)) t = t.replace(',', '.');
  return t ? Number(t) : NaN;
}
