import datatypes from '../datatypes.js'
import Report from '../Report.js'
import Result from '../Result.js'
import DatatypeValidation from './DatatypeValidation.js'

// the check is defined as constraint in rdf-datatypes
const isBase64Binary = datatypes.get('http://www.w3.org/2001/XMLSchema#base64Binary').constraints[0].check

class Base64BinaryValidation extends DatatypeValidation {
  constructor (datatypes, { factory } = {}) {
    super({ datatypes, factory })
  }

  clone ({ factory } = {}) {
    return new Base64BinaryValidation(this.datatypes, {
      factory: factory || this.factory
    })
  }

  validate (term) {
    const results = []

    if (!isBase64Binary(term.value)) {
      const messageStr = `term value "${term.value}" is not a valid base64Binary value`
      const message = [this.factory.literal(messageStr)]

      results.push(new Result({ factory: this.factory, message }))
    }

    return new Report({ results })
  }

  validateSimple (term) {
    return isBase64Binary(term.value)
  }
}

export default Base64BinaryValidation
