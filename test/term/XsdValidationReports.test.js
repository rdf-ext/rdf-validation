import { deepStrictEqual } from 'node:assert'
import { readFileSync } from 'node:fs'
import rdf from '@rdfjs/data-model'
import { describe, it } from 'mocha'
import XsdValidation from '../../lib/term/XsdValidation.js'
import createReports from '../support/reportCases.js'

const expected = JSON.parse(readFileSync(new URL('../support/reports.json', import.meta.url)))

describe('XsdValidation reports', () => {
  const reports = createReports(new XsdValidation(), rdf)

  expected.forEach((report, index) => {
    it(`should create the recorded report for the ${report.type} value ${JSON.stringify(report.value)}`, () => {
      deepStrictEqual(reports[index], report)
    })
  })
})
