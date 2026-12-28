// A first attempt that forgets punctuation, so the tests fail.
console.log(process.argv[2].toLowerCase().replaceAll(" ", "-"));
