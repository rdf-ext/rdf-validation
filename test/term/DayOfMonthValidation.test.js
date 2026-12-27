import { deepStrictEqual, strictEqual } from 'node:assert'
import rdf from '@rdfjs/data-model'
import { describe, it } from 'mocha'
import XsdValidation from '../../lib/term/XsdValidation.js'
import * as ns from '../support/namespaces.js'

describe('DayOfMonthValidation', () => {
  const validation = new XsdValidation().validations.get(ns.xsd.date)

  const messages = value => validation.validate(rdf.literal(value, ns.xsd.date)).results
    .map(result => result.message[0].value)

  it('should add a message if the day does not exist', () => {
    deepStrictEqual(messages('2023-02-29').slice(1), [
      'term value "2023-02-29" has a day which does not exist in the month'
    ])
  })

  it('should not check the day if the pattern does not match', () => {
    strictEqual(messages('2023-02-32').length, 1)
  })

  describe('.clone', () => {
    it('should keep the check and use the given factory', () => {
      const factory = Object.create(rdf)

      const clone = validation.clone({ factory })

      strictEqual(clone.factory, factory)
      strictEqual(clone.validateSimple(rdf.literal('2023-02-29', ns.xsd.date)), false)
    })

    it('should keep the factory if none is given', () => {
      strictEqual(validation.clone().factory, validation.factory)
    })
  })
})
