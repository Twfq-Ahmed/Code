//  Common JS

// var url = "";

// function log(message) {
//   //  send HTTP request
//   console.log(message);
// }

// function log1(m) {
//   //  testing
//   console.log(m);
// }

// //  module.exports.log = log;
// module.exports = log1;

// //  The URL here is implementation details so we don't need to export it
// //  We keep the URL private

//  ESM (ECMAScript Modules)
export function log(message) {
  //  http request for simplicity we are just printing to see if it works
  console.log(message);
}

//  Module Wrapper Function
//  at runtime node.js converts the code into function as follows
// (function (exports, require, module, __filename, __dirname) {
//   export function l(m) {
//     console.log(m);
//   }
// });
