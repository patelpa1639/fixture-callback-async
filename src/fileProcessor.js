// Mock filesystem — in-memory store of files
const files = {
  'input.txt': 'hello world',
  'greeting.txt': 'good morning everyone',
  'data.txt': 'some important data here',
};

/**
 * Reads a file from the mock filesystem using callbacks.
 * Three levels of nesting: validate -> read -> parse.
 *
 * @param {string} path - The file path to read
 * @param {function} callback - callback(err, result)
 */
function processFile(path, callback) {
  if (typeof callback !== 'function') return;
  // Level 1: validate the path
  setTimeout(function () {
    if (typeof path !== 'string' || path.length === 0) {
      callback(new Error('Invalid file path'));
      return;
    }

    // Level 2: read from mock fs
    setTimeout(function () {
      const content = files[path];
      if (content === undefined) {
        callback(new Error('File not found: ' + path));
        return;
      }

      // Level 3: parse / prepare the content
      setTimeout(function () {
        const result = {
          path: path,
          content: content,
          size: content.length,
        };
        callback(null, result);
      }, 0);
    }, 0);
  }, 0);
}

module.exports = { processFile, files };
