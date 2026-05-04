// =====================================
// IMPORTS
// =====================================

import {

  mergeObjects,

  uniqueArray,

  pick,

  omit,

  zipArrays,

  flattenOnce

} from "./utils.js";


// default import

import meta from "./utils.js";


// =====================================
// META INFO
// =====================================

console.log("===== META INFO =====");

console.log(meta);


// =====================================
// mergeObjects TESTS
// =====================================

console.log("===== mergeObjects =====");

console.log(

  mergeObjects(

    { a: 1 },

    { b: 2 },

    { c: 3 }

  )

);

console.log(

  mergeObjects(

    { name: "Vivaan" },

    { city: "Chennai" },

    { role: "Developer" }

  )

);


// =====================================
// uniqueArray TESTS
// =====================================

console.log("===== uniqueArray =====");

console.log(

  uniqueArray(

    [1, 2],

    [2, 3],

    [3, 4]

  )

);

console.log(

  uniqueArray(

    ["JS"],

    ["Python"],

    ["JS", "Docker"]

  )

);


// =====================================
// pick TESTS
// =====================================

console.log("===== pick =====");

console.log(

  pick(

    { a: 1, b: 2, c: 3 },

    "a",

    "c"

  )

);

console.log(

  pick(

    {

      name: "Advika",

      city: "Bangalore",

      role: "Admin"

    },

    "name",

    "role"

  )

);


// =====================================
// omit TESTS
// =====================================

console.log("===== omit =====");

console.log(

  omit(

    { a: 1, b: 2, c: 3 },

    "b"

  )

);

console.log(

  omit(

    {

      name: "Myra",

      age: 24,

      salary: 50000

    },

    "salary"

  )

);


// =====================================
// zipArrays TESTS
// =====================================

console.log("===== zipArrays =====");

console.log(

  zipArrays(

    [1, 2],

    [3, 4],

    [5, 6]

  )

);

console.log(

  zipArrays(

    ["a", "b"],

    ["x", "y"],

    ["m", "n"]

  )

);


// =====================================
// flattenOnce TESTS
// =====================================

console.log("===== flattenOnce =====");

console.log(

  flattenOnce(

    [1, 2],

    [3, 4],

    [5, 6]

  )

);

console.log(

  flattenOnce(

    ["JS"],

    ["Python"],

    ["Docker"]

  )

);