// =====================================
// mergeObjects
// =====================================

// merges multiple objects into one object

export const mergeObjects = (...objs) => ({

  ...Object.assign({}, ...objs)

});


// =====================================
// uniqueArray
// =====================================

// merges arrays and removes duplicates

export const uniqueArray = (...arrays) => [

  ...new Set(arrays.flat())

];


// =====================================
// pick
// =====================================

// returns object with only selected keys

export const pick = (obj, ...keys) =>

  keys.reduce(

    (accumulator, key) =>

      key in obj

        ? { ...accumulator, [key]: obj[key] }

        : accumulator,

    {}

  );


// =====================================
// omit
// =====================================

// returns object without specified keys

export const omit = (obj, ...keys) =>

  Object.fromEntries(

    Object.entries(obj).filter(

      ([key]) => !keys.includes(key)

    )

  );


// =====================================
// zipArrays
// =====================================

// combines same index values together

export const zipArrays = (...arrays) =>

  arrays[0].map(

    (_, index) => arrays.map(

      array => array[index]

    )

  );


// =====================================
// flattenOnce
// =====================================

// merges arrays one level deep

export const flattenOnce = (...arrays) => [

  ...arrays.flat()

];


// =====================================
// DEFAULT EXPORT
// =====================================

export default {

  version: "1.0.0",

  functions: [

    "mergeObjects",

    "uniqueArray",

    "pick",

    "omit",

    "zipArrays",

    "flattenOnce"

  ]

};