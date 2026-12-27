// the rules of the datatypes are defined in rdf-datatypes
import { Registry } from 'rdf-datatypes/core.js'
import builtins from 'rdf-datatypes/datatypes.js'

const datatypes = new Registry(builtins)

export default datatypes
