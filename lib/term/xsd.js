import namespace from '@rdfjs/namespace'
import datatypes from '../datatypes.js'
import Base64BinaryValidation from './Base64BinaryValidation.js'
import DatatypeValidation from './DatatypeValidation.js'
import DayOfMonthValidation from './DayOfMonthValidation.js'
import IntegerValidation from './IntegerValidation.js'
import InValidation from './InValidation.js'
import PatternValidation from './PatternValidation.js'

const ns = {
  xsd: namespace('http://www.w3.org/2001/XMLSchema#')
}

// the rules of the datatypes are defined as constraints in rdf-datatypes
function constraint (iri, type) {
  return datatypes.get(iri.value).constraints.find(constraint => constraint.type === type)
}

function patternValidation (iri) {
  const patterns = datatypes.get(iri.value).constraints
    .filter(({ type }) => type === 'pattern')
    .map(({ pattern }) => pattern)
  const dayOfMonth = constraint(iri, 'custom')

  if (dayOfMonth) {
    return new DayOfMonthValidation(dayOfMonth.check, patterns, iri)
  }

  return new PatternValidation(patterns, iri)
}

function integerValidation (iri) {
  const min = constraint(iri, 'minInclusive')?.value.toString()
  const max = constraint(iri, 'maxInclusive')?.value.toString()

  return new IntegerValidation(min, max, iri)
}

// Special Built-in Datatypes
const anySimpleType = new DatatypeValidation({ datatypes: ns.xsd.anySimpleType })
const anyAtomicType = new DatatypeValidation({ datatypes: ns.xsd.anyAtomicType })

// Primitive Datatypes
const string = patternValidation(ns.xsd.string)
const boolean = new InValidation(constraint(ns.xsd.boolean, 'in').values, ns.xsd.boolean)
const decimal = patternValidation(ns.xsd.decimal)
const float = patternValidation(ns.xsd.float)
const double = patternValidation(ns.xsd.double)
const duration = patternValidation(ns.xsd.duration)
const dateTime = patternValidation(ns.xsd.dateTime)
const time = patternValidation(ns.xsd.time)
const date = patternValidation(ns.xsd.date)
const gYearMonth = patternValidation(ns.xsd.gYearMonth)
const gYear = patternValidation(ns.xsd.gYear)
const gMonthDay = patternValidation(ns.xsd.gMonthDay)
const gDay = patternValidation(ns.xsd.gDay)
const gMonth = patternValidation(ns.xsd.gMonth)
const hexBinary = patternValidation(ns.xsd.hexBinary)
const base64Binary = new Base64BinaryValidation(ns.xsd.base64Binary)
const anyURI = patternValidation(ns.xsd.anyURI)

// Other Built-in Datatypes
const normalizedString = patternValidation(ns.xsd.normalizedString)
const token = patternValidation(ns.xsd.token)
const language = patternValidation(ns.xsd.language)
const NMTOKEN = patternValidation(ns.xsd.NMTOKEN)
const Name = patternValidation(ns.xsd.Name)
const NCName = patternValidation(ns.xsd.NCName)
const ID = patternValidation(ns.xsd.ID)
const IDREF = patternValidation(ns.xsd.IDREF)
const ENTITY = patternValidation(ns.xsd.ENTITY)
const integer = integerValidation(ns.xsd.integer)
const nonPositiveInteger = integerValidation(ns.xsd.nonPositiveInteger)
const negativeInteger = integerValidation(ns.xsd.negativeInteger)
const long = integerValidation(ns.xsd.long)
const int = integerValidation(ns.xsd.int)
const short = integerValidation(ns.xsd.short)
const byte = integerValidation(ns.xsd.byte)
const nonNegativeInteger = integerValidation(ns.xsd.nonNegativeInteger)
const unsignedLong = integerValidation(ns.xsd.unsignedLong)
const unsignedInt = integerValidation(ns.xsd.unsignedInt)
const unsignedShort = integerValidation(ns.xsd.unsignedShort)
const unsignedByte = integerValidation(ns.xsd.unsignedByte)
const positiveInteger = integerValidation(ns.xsd.positiveInteger)
const yearMonthDuration = patternValidation(ns.xsd.yearMonthDuration)
const dayTimeDuration = patternValidation(ns.xsd.dayTimeDuration)
const dateTimeStamp = patternValidation(ns.xsd.dateTimeStamp)

export {
  // Special Built-in Datatypes
  anySimpleType,
  anyAtomicType,

  // Primitive Datatypes
  string,
  boolean,
  decimal,
  float,
  double,
  duration,
  dateTime,
  time,
  date,
  gYearMonth,
  gYear,
  gMonthDay,
  gDay,
  gMonth,
  hexBinary,
  base64Binary,
  anyURI,
  // QName,
  // NOTATION,

  // Other Built-in Datatypes
  normalizedString,
  token,
  language,
  NMTOKEN,
  // NMTOKENS,
  Name,
  NCName,
  ID,
  IDREF,
  // IDREFS,
  ENTITY,
  // ENTITIES,
  integer,
  nonPositiveInteger,
  negativeInteger,
  long,
  int,
  short,
  byte,
  nonNegativeInteger,
  unsignedLong,
  unsignedInt,
  unsignedShort,
  unsignedByte,
  positiveInteger,
  yearMonthDuration,
  dayTimeDuration,
  dateTimeStamp
}
