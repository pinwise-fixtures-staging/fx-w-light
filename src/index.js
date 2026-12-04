const minimist = require('minimist');

/** Reads command line arguments into an options object. */
const readArgs = (argv) => minimist(argv, { boolean: ['dry-run'], string: ['name'], alias: { n: 'name' } });

module.exports = { readArgs };
