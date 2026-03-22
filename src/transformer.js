/**
 * Transforms data using callbacks.
 * Uppercases content, trims whitespace, and adds a timestamp.
 *
 * @param {object} data - Object with a `content` property
 * @param {function} callback - callback(err, result)
 */
function transform(data, callback) {
  if (typeof callback !== 'function') return;
  setTimeout(function () {
    if (!data || typeof data.content !== 'string') {
      callback(new Error('Invalid data: missing content'));
      return;
    }

    const transformed = {
      original: data.content,
      content: data.content.trim().toUpperCase(),
      timestamp: Date.now(),
      path: data.path || null,
    };

    callback(null, transformed);
  }, 0);
}

module.exports = { transform };
