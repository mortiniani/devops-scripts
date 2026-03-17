const fs = require('fs');
const path = require('path');

class Parser {
  constructor(filename) {
    this.filename = filename;
  }

  readFile() {
    try {
      return fs.readFileSync(this.filename, 'utf8');
    } catch (err) {
      throw new Error(`Error reading file: ${err.message}`);
    }
  }

  parseFileContent(content) {
    const lines = content.split('\n');
    const parsedData = [];

    lines.forEach((line) => {
      const match = line.match(/^(\w+)\s*:\s*(.*)$/);
      if (match) {
        const key = match[1];
        const value = match[2];
        parsedData.push({ key, value });
      }
    });

    return parsedData;
  }
}

module.exports = Parser;