import * as ns from '../namespaces.js'
import Report from '../Report.js'
import Result from '../Result.js'
import PatternValidation from './PatternValidation.js'

// rejects days which do not exist in the month, check is only called if the value matches all patterns
class DayOfMonthValidation extends PatternValidation {
  constructor (check, patterns, datatypes, { factory } = {}) {
    super(patterns, datatypes, { factory })

    this.check = check
  }

  clone ({ factory } = {}) {
    return new DayOfMonthValidation(this.check, this.patterns, this.datatypes, {
      factory: factory || this.factory
    })
  }

  validate (term) {
    const results = super.validate(term).results

    if (results.every(result => ns.shn.Debug.equals(result.severity)) && !this.check(term.value)) {
      const messageStr = `term value "${term.value}" has a day which does not exist in the month`
      const message = [this.factory.literal(messageStr)]

      results.push(new Result({ factory: this.factory, message }))
    }

    return new Report({ results })
  }

  validateSimple (term) {
    return super.validateSimple(term) && this.check(term.value)
  }
}

export default DayOfMonthValidation
