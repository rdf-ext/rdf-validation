import Report from '../Report.js'
import Result from '../Result.js'
import DatatypeValidation from './DatatypeValidation.js'

function isBase64Char (code) {
  return (
    (code >= 0x41 && code <= 0x5a) ||
    (code >= 0x61 && code <= 0x7a) ||
    (code >= 0x30 && code <= 0x39) ||
    code === 0x2b ||
    code === 0x2f
  )
}

function isBase64Binary (value) {
  let count = 0
  let padding = 0
  let last = ''
  let space = false

  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)

    if (code === 0x20) {
      if (i === 0 || i === value.length - 1 || space) {
        return false
      }

      space = true

      continue
    }

    space = false
    count++

    if (code === 0x3d) {
      padding++

      if (padding > 2) {
        return false
      }
    } else {
      if (padding > 0 || !isBase64Char(code)) {
        return false
      }

      last = value[i]
    }
  }

  if (count % 4 !== 0) {
    return false
  }

  if (padding === 1) {
    return 'AEIMQUYcgkosw048'.includes(last)
  }

  if (padding === 2) {
    return 'AQgw'.includes(last)
  }

  return true
}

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
