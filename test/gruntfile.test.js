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

describe('Build Output', function () {
  it('should have a build directory', function () {
    const buildPath = path.join(__dirname, '..', 'build');
    assert.ok(fs.existsSync(buildPath), 'build directory should exist');
  });
});
