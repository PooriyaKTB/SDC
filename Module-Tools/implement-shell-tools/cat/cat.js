// # Implement `cat`

// You should already be familiar with the `cat` command line tool.

// Your task is to implement your own version of `cat`.

// It must act the same as `cat` would, if run from the directory containing this README.md file, for the following command lines:

// * `cat sample-files/1.txt`
// * `cat -n sample-files/1.txt`
// * `cat sample-files/*.txt`
// * `cat -n sample-files/*.txt`
// * `cat -b sample-files/3.txt`

// Matching any additional behaviours or flags are optional stretch goals.

// We recommend you start off supporting no flags, then add support for `-n`, then add support for `-b`.

const fs = require('fs');
const path = require('path');

const cat = (files, options) => {
    files.forEach((file) => {
        const filePath = path.resolve(file);
        const fileContent = fs.readFileSync(filePath, 'utf8');
    
        if (options.number) {
        const lines = fileContent.split('\n');
        lines.forEach((line, index) => {
            console.log(`${index + 1}: ${line}`);
        });
        } else {
        console.log(fileContent);
        }
    });
    };

    const files = process.argv.slice(2);
    const options = {
        number: false,
    };

    if (files[0] === '-n') {
        options.number = true;
        files.shift();
    }

    cat(files, options);
