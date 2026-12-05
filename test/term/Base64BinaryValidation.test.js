import { strictEqual } from 'node:assert'
import rdf from '@rdfjs/data-model'
import { describe, it } from 'mocha'
import Base64BinaryValidation from '../../lib/term/Base64BinaryValidation.js'
import { datatypeValidationCloneTests, datatypeValidationTests } from '../support/datatypeValidationTests.js'
import * as ns from '../support/namespaces.js'
import runTestCases from '../support/runTestCases.js'
import { isReport } from '../support/utils.js'

describe('Base64BinaryValidation', () => {
  it('should be a constructor', () => {
    strictEqual(typeof Base64BinaryValidation, 'function')
  })

  datatypeValidationTests(({ datatypes, factory }) => {
    return new Base64BinaryValidation(datatypes, { factory })
  })

  describe('.clone', () => {
    it('should be a method', () => {
      const validation = new Base64BinaryValidation()

      strictEqual(typeof validation.clone, 'function')
    })

    datatypeValidationCloneTests(({ datatypes, factory }) => {
      return new Base64BinaryValidation(datatypes, { factory })
    })
  })

  describe('.validate', () => {
    it('should be a method', () => {
      const validation = new Base64BinaryValidation()

      strictEqual(typeof validation.validate, 'function')
    })

    it('should return a report', () => {
      const term = rdf.literal('test')
      const validation = new Base64BinaryValidation()

      const report = validation.validate(term)

      isReport(report)
    })

    it('should return a report with a result and message if the term value is invalid', () => {
      const term = rdf.literal('abc')
      const validation = new Base64BinaryValidation()

      const report = validation.validate(term)

      strictEqual(report.results.length, 1)
      strictEqual(report.results[0].message[0].value, 'term value "abc" is not a valid base64Binary value')
    })

    it('should validate large values', () => {
      const term = rdf.literal('QUJD'.repeat(1048576))
      const validation = new Base64BinaryValidation()

      const report = validation.validate(term)

      strictEqual(report.conforms, true)
    })
  })

  describe('.validateSimple', () => {
    it('should be a method', () => {
      const validation = new Base64BinaryValidation()

      strictEqual(typeof validation.validateSimple, 'function')
    })

    it('should validate large values', () => {
      const term = rdf.literal('QUJD'.repeat(1048576))
      const validation = new Base64BinaryValidation()

      strictEqual(validation.validateSimple(term), true)
    })

    it('should validate large values with spaces', () => {
      const term = rdf.literal('Q U J D '.repeat(524288) + 'QUJD')
      const validation = new Base64BinaryValidation()

      strictEqual(validation.validateSimple(term), true)
    })
  })

  describe('test cases', () => {
    const testCases = [
      ['', ns.xsd.base64Binary, true],
      ['test', ns.xsd.base64Binary, true],
      ['QUJD', ns.xsd.base64Binary, true],
      ['QUI=', ns.xsd.base64Binary, true],
      ['QQ==', ns.xsd.base64Binary, true],
      ['Q Q = =', ns.xsd.base64Binary, true],
      ['QU I=', ns.xsd.base64Binary, true],
      ['QUJD QUJD', ns.xsd.base64Binary, true],
      ['abc', ns.xsd.base64Binary, false],
      ['abcde', ns.xsd.base64Binary, false],
      [' QUJD', ns.xsd.base64Binary, false],
      ['QUJD ', ns.xsd.base64Binary, false],
      ['QU  JD', ns.xsd.base64Binary, false],
      ['QUJ=', ns.xsd.base64Binary, false],
      ['QR==', ns.xsd.base64Binary, false],
      ['Q===', ns.xsd.base64Binary, false],
      ['====', ns.xsd.base64Binary, false],
      ['QU=I', ns.xsd.base64Binary, false],
      ['QUI=QUJD', ns.xsd.base64Binary, false],
      ['QUI= ', ns.xsd.base64Binary, false],
      ['QUJ\n', ns.xsd.base64Binary, false],
      ['QUJ!', ns.xsd.base64Binary, false]
    ]

    runTestCases({ testCases, validation: new Base64BinaryValidation(ns.xsd.base64Binary) })
  })
})
