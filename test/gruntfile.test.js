const assert = require('assert');
const fs = require('fs');
const path = require('path');

describe('Gruntfile', function() {
  it('should exist', function() {
    const gruntfilePath = path.join(__dirname, '../Gruntfile.js');
    assert.ok(fs.existsSync(gruntfilePath), 'Gruntfile.js should exist');
  });

  it('should be valid JavaScript', function() {
    const gruntfilePath = path.join(__dirname, '../Gruntfile.js');
    assert.doesNotThrow(() => {
      require(gruntfilePath);
    }, 'Gruntfile.js should be valid JavaScript');
  });
});

describe('Build directories', function() {
  it('should have build/JS directory', function() {
    const buildJsPath = path.join(__dirname, '../build/JS');
    assert.ok(fs.existsSync(buildJsPath), 'build/JS directory should exist');
  });

  it('should have build/CSS directory', function() {
    const buildCssPath = path.join(__dirname, '../build/CSS');
    assert.ok(fs.existsSync(buildCssPath), 'build/CSS directory should exist');
  });
});

describe('Source files', function() {
  it('should have grunt/js directory', function() {
    const srcJsPath = path.join(__dirname, '../grunt/js');
    assert.ok(fs.existsSync(srcJsPath), 'grunt/js directory should exist');
  });

  it('should have grunt/css directory', function() {
    const srcCssPath = path.join(__dirname, '../grunt/css');
    assert.ok(fs.existsSync(srcCssPath), 'grunt/css directory should exist');
  });
});
