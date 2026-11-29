//  Common JS

// //  require('./subfolder/logger.js')
// //  require('../logger.js')
// const log = require("./logger.js"); //it's best practice to keep the variable
// //  as constant so that we don't accidentally change it somewhere cause that will
// //  throw an exception
// // console.log(logger); //  we get an object like {log: [Function: log]}
// // logger.log("Message from app.js");

// log("Message from app.js to log1");

//  ESM

// import { log } from "./logger.js";
// log("ES Modules working");

const path = require("node:path");
