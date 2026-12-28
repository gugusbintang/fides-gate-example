const words = process.argv[2].toLowerCase().match(/[a-z0-9]+/g) ?? [];
console.log(words.join("-"));
