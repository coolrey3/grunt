const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('Gruntfile', function () {
  it('should exist', function () {
    const gruntfilePath = path.join(__dirname, '..', 'Gruntfile.js');
    assert.ok(fs.existsSync(gruntfilePath), 'Gruntfile.js should exist');
  });

  it('should be valid JavaScript', function () {
    const gruntfilePath = path.join(__dirname, '..', 'Gruntfile.js');
    assert.doesNotThrow(() => {
      require(gruntfilePath);
    }, 'Gruntfile.js should be valid JavaScript');
  });
});

describe('Package', function () {
  it('should have required dependencies', function () {
    const pkg = require('../package.json');
    assert.ok(pkg.dependencies.grunt, 'Should have grunt dependency');
    assert.ok(
      pkg.dependencies['grunt-sass'],
      'Should have grunt-sass dependency'
    );
  });

  it('should have test script', function () {
    const pkg = require('../package.json');
    assert.ok(pkg.scripts.test, 'Should have test script');
  });
});
