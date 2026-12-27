# rdf-validation

[![build status](https://img.shields.io/github/actions/workflow/status/rdf-ext/rdf-validation/test.yaml?branch=master)](https://github.com/rdf-ext/rdf-validation/actions/workflows/test.yaml)
[![npm version](https://img.shields.io/npm/v/rdf-validation.svg)](https://www.npmjs.com/package/rdf-validation)

`rdf-validation` is a modular library to validate RDF data provided as RDF/JS objects.
Different modules can be combined to tailor a validation according to personal needs.

## Install

```bash
npm install --save rdf-validation
```

## Usage

The package exports multiple validations.
All validations are classes, and it requires creating instances for them.
A validation object has a `.validate()` and a `.validateSimple()` method.
`.validate()` returns a `Report` with results for different checks and includes a message.
`.validateSimple()` is an optimized method that returns only `true` if the given object is valid and `false` in case it is not.

### Example

See the following example on how to check if quads match the RDF Model and literal values are valid according to the XSD specification:


```js
import rdf from 'rdf-ext'
import { RdfModelValidation, XsdValidation } from '../index.js'

const rdfModelValidation = new RdfModelValidation({ factory: rdf })
const xsdValidation = new XsdValidation({ factory: rdf })

const quad = rdf.quad(
  rdf.literal('resource'),
  rdf.namedNode('https://example.org/date'),
  rdf.literal('1.1.2001', rdf.namedNode('http://www.w3.org/2001/XMLSchema#date'))
)

const rdfReport = rdfModelValidation.validate(quad)
console.log(`conforms: ${rdfReport.conforms}`)
console.log(`message: ${rdfReport.results[0].message[0]}`)
console.log(`validateSimple: ${rdfModelValidation.validateSimple(quad)}`)

const xsdReport = xsdValidation.validate(quad.object)
console.log(`conforms: ${xsdReport.conforms}`)
console.log(`message: ${xsdReport.results[0].message[0]}`)
console.log(`validateSimple: ${xsdValidation.validateSimple(quad.object)}`)
```

See the `examples` folder for more examples.

## Changes from version 1 to 2

The classes, their methods and the exports are the same, but `XsdValidation` is stricter.
Some literals which were valid in version 1 are invalid in version 2:

| Datatype | Invalid in version 2 | Example |
|---|---|---|
| `xsd:Name`, `xsd:NCName`, `xsd:NMTOKEN`, `xsd:ID`, `xsd:IDREF`, `xsd:ENTITY` | values which break the naming rules, these datatypes weren't checked before | `"a b"`, `""` |
| `xsd:date`, `xsd:dateTime`, `xsd:dateTimeStamp` | days which don't exist in the month | `"2023-02-29"`, `"2024-04-31"` |
| `xsd:gMonthDay` | days which don't exist in the month | `"--02-30"` |
| `xsd:string`, `xsd:normalizedString`, `xsd:token`, `xsd:anyURI` | values which contain U+0000 | `"a\u0000b"` |

The report messages contain the regular expressions of the checks.
They have changed for `xsd:string`, `xsd:normalizedString`, `xsd:token`, `xsd:anyURI` and `xsd:language`, so code which
compares messages has to be adapted.

The rules of the datatypes are now defined in [rdf-datatypes](https://github.com/rdf-ext/rdf-datatypes), which is a new
dependency.
