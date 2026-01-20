const {test, expect} = require ('@playwright/test')
const {hello,helloworld} = require('./Demo/hello')

console.log (hello());
console.log (helloworld());