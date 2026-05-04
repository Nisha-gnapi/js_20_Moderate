import {

    capitalise,

    slugify,

    chunk,

    clamp,

    range,

    sleep

} from "./index.js";


console.assert(

    capitalise("hello") === "Hello",

    "capitalise failed"

);


console.assert(

    slugify("Hello World 2024")

    === "hello-world-2024",

    "slugify failed"

);


console.assert(

    JSON.stringify(

        chunk([1,2,3,4,5], 2)

    )

    ===

    JSON.stringify(

        [[1,2],[3,4],[5]]

    ),

    "chunk failed"

);


console.assert(

    clamp(15, 0, 10) === 10,

    "clamp failed"

);


console.assert(

    JSON.stringify(

        range(1,5)

    )

    ===

    JSON.stringify([1,2,3,4,5]),

    "range failed"

);


await sleep(500);

console.log("All tests passed");