// Mock output store — in-memory object
const outputStore = {};

/**
 * Writes data to the mock output store using callbacks.
 *
 * @param {string} path - The output path/key
 * @param {object} data - The data to write
 * @param {function} callback - callback(err, result)
 */
function writeOutput(path, data, callback) {
  if (typeof callback !== 'function') return;
  setTimeout(function () {
    if (typeof path !== 'string' || path.length === 0) {
      callback(new Error('Invalid output path'));
      return;
    }

    if (!data) {
      callback(new Error('No data to write'));
      return;
    }

    outputStore[path] = {
      data: data,
      writtenAt: Date.now(),
    };

    callback(null, { success: true, path: path });
  }, 0);
}

module.exports = { writeOutput, outputStore };
