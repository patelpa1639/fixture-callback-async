const { processFile } = require('./fileProcessor');
const { transform } = require('./transformer');
const { writeOutput } = require('./writer');

/**
 * Orchestrates the full pipeline using deeply nested callbacks.
 * processFile -> transform -> writeOutput
 *
 * @param {string} inputPath - The input file path
 * @param {string} outputPath - The output file path/key
 * @param {function} callback - callback(err, result)
 */
function runPipeline(inputPath, outputPath, callback) {
  if (typeof callback !== 'function') return;
  processFile(inputPath, function (err, fileResult) {
    if (err) {
      callback(err);
      return;
    }

    transform(fileResult, function (err, transformedResult) {
      if (err) {
        callback(err);
        return;
      }

      writeOutput(outputPath, transformedResult, function (err, writeResult) {
        if (err) {
          callback(err);
          return;
        }

        callback(null, {
          input: inputPath,
          output: outputPath,
          transformedContent: transformedResult.content,
          success: writeResult.success,
        });
      });
    });
  });
}

module.exports = { runPipeline };
