const { processFile } = require('../src/fileProcessor');
const { transform } = require('../src/transformer');
const { writeOutput, outputStore } = require('../src/writer');
const { runPipeline } = require('../src/pipeline');

// These tests are written with async/await expecting Promise-based APIs.
// The source modules use callbacks, so ALL tests should fail.

describe('processFile', () => {
  test('returns a Promise', () => {
    const result = processFile('input.txt');
    expect(result).toBeInstanceOf(Promise);
  });

  test('resolves with file content', async () => {
    const result = await processFile('input.txt');
    expect(result).toHaveProperty('content', 'hello world');
    expect(result).toHaveProperty('path', 'input.txt');
    expect(result).toHaveProperty('size', 11);
  });
});

describe('transform', () => {
  test('returns a Promise', () => {
    const result = transform({ content: 'hello world' });
    expect(result).toBeInstanceOf(Promise);
  });

  test('uppercases content', async () => {
    const result = await transform({ content: 'hello world' });
    expect(result).toHaveProperty('content', 'HELLO WORLD');
    expect(result).toHaveProperty('original', 'hello world');
    expect(result).toHaveProperty('timestamp');
  });
});

describe('writeOutput', () => {
  test('returns a Promise', () => {
    const result = writeOutput('out.txt', { content: 'data' });
    expect(result).toBeInstanceOf(Promise);
  });

  test('stores data correctly', async () => {
    await writeOutput('test-out.txt', { content: 'TEST DATA' });
    expect(outputStore['test-out.txt']).toBeDefined();
    expect(outputStore['test-out.txt'].data).toEqual({ content: 'TEST DATA' });
  });
});

describe('runPipeline', () => {
  test('returns a Promise', () => {
    const result = runPipeline('input.txt', 'output.txt');
    expect(result).toBeInstanceOf(Promise);
  });

  test('processes end-to-end', async () => {
    const result = await runPipeline('input.txt', 'pipeline-out.txt');
    expect(result).toHaveProperty('success', true);
    expect(result).toHaveProperty('input', 'input.txt');
    expect(result).toHaveProperty('output', 'pipeline-out.txt');
    expect(result).toHaveProperty('transformedContent', 'HELLO WORLD');
  });
});
