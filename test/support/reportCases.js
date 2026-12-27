// one or more values for every built-in datatype, used to record the complete reports
const values = {
  anySimpleType: ['a'],
  anyAtomicType: ['a'],
  string: ['a', '\ud800'],
  boolean: ['true', 'yes'],
  decimal: ['1.5', '1,5'],
  float: ['1E2', 'x'],
  double: ['-INF', '+NaN'],
  duration: ['P1Y', 'P'],
  dateTime: ['2024-02-29T00:00:00Z', '2024-02-29'],
  time: ['23:59:59', '25:00:00'],
  date: ['2024-02-29', '2024-2-29'],
  gYearMonth: ['2024-02', '2024-13'],
  gYear: ['2024', '24'],
  gMonthDay: ['--02-29', '--13-01'],
  gDay: ['---31', '---32'],
  gMonth: ['--12', '--13'],
  hexBinary: ['0aF0', '0a0'],
  base64Binary: ['YWI=', 'YW'],
  anyURI: ['http://example.org/', '￿'],
  normalizedString: ['a b', 'a\tb', '\t\ud800'],
  token: ['a b', ' a', 'a  \n'],
  language: ['de-AT', 'de_AT'],
  integer: ['-1', '1.0'],
  nonPositiveInteger: ['0', '1', 'a'],
  negativeInteger: ['-1', '0', 'a'],
  long: ['1', '-9223372036854775809', '9223372036854775808'],
  int: ['1', '-2147483649', '2147483648'],
  short: ['1', '-32769', '32768'],
  byte: ['1', '-129', '128'],
  nonNegativeInteger: ['0', '-1', 'a'],
  unsignedLong: ['1', '-1', '18446744073709551616'],
  unsignedInt: ['1', '-1', '4294967296'],
  unsignedShort: ['1', '-1', '65536'],
  unsignedByte: ['1', '-1', '256'],
  positiveInteger: ['1', '0', 'a'],
  yearMonthDuration: ['P1Y2M', 'P1D', 'a'],
  dayTimeDuration: ['P1DT2H', 'P1Y', 'a'],
  dateTimeStamp: ['2024-02-29T00:00:00+01:00', '2024-02-29T00:00:00', 'a'],
  NMTOKEN: ['1a', 'a b'],
  Name: ['a:b', '1a'],
  NCName: ['a-b', 'a:b'],
  ID: ['a', '1a'],
  IDREF: ['a', 'a b'],
  ENTITY: ['a', ''],
  unknown: ['a']
}

function createReports (validation, factory) {
  return Object.entries(values).flatMap(([type, typeValues]) => typeValues.map(value => {
    const term = factory.literal(value, factory.namedNode(`http://www.w3.org/2001/XMLSchema#${type}`))
    const report = validation.validate(term)

    return {
      type,
      value,
      conforms: report.conforms,
      conformsSimple: validation.validateSimple(term),
      results: report.results.map(result => ({
        severity: result.severity.value,
        message: result.message.map(message => message.value)
      }))
    }
  }))
}

export default createReports
