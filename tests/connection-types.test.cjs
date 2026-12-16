const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const compiled = path.resolve(__dirname, '../dist/nodes/PostFile/PostFile.node.js');
const source = fs.readFileSync(compiled, 'utf8');

function loadNode(workflow) {
  const exports = {};
  vm.runInNewContext(source, {
    exports,
    require(id) {
      assert.equal(id, 'n8n-workflow');
      return workflow;
    },
    Buffer,
    URL,
  }, { filename: compiled });
  return new exports.PostFile();
}

for (const name of ['NodeConnectionType', 'NodeConnectionTypes']) {
  test(`loads with ${name} (old and new n8n-workflow API)`, () => {
    const node = loadNode({ [name]: { Main: 'main' } });
    assert.equal(node.description.name, 'postFile');
    assert.equal(node.description.inputs[0], 'main');
    assert.equal(node.description.outputs[0], 'main');
  });
}

test('prefers modern API when both exports exist', () => {
  const node = loadNode({ NodeConnectionTypes: { Main: 'main' }, NodeConnectionType: { Main: 'legacy' } });
  assert.equal(node.description.inputs[0], 'main');
});

test('fails clearly when neither API is available', () => {
  assert.throws(() => loadNode({}), /PostFile requires n8n-workflow connection types/);
});

test('loads with the installed n8n-workflow dependency', () => {
  assert.equal(new (require(compiled).PostFile)().description.inputs[0], 'main');
});
