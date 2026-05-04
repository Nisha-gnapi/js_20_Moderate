// ==========================================
// MEMOIZE FUNCTION
// ==========================================

function memoize(fn, ttl = Infinity) {

    // private cache using closure

    const cache = new Map();

    // private stats

    let hits = 0;

    let misses = 0;


    // returned function

    function memoized(...args) {

        // unique key

        const key = JSON.stringify(args);

        // get cached data

        const cached = cache.get(key);


        // check cache validity

        if (cached && Date.now() < cached.expiresAt) {

            hits++;

            console.log("CACHE HIT");

            return cached.value;
        }


        // cache miss

        misses++;

        console.log("CACHE MISS");


        // execute original function

        const result = fn(...args);


        // store in cache

        cache.set(key, {

            value: result,

            expiresAt: Date.now() + ttl

        });


        return result;
    }


    // attach method to function

    memoized.getCacheStats = () => ({

        hits,

        misses,

        size: cache.size

    });


    return memoized;
}


// ==========================================
// FIBONACCI FUNCTION
// ==========================================

function fibonacci(n) {

    if (n <= 1) {

        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}


// memoized fibonacci

const memoFib = memoize(fibonacci);


// ==========================================
// FACTORIAL FUNCTION
// ==========================================

function factorial(n) {

    if (n === 0 || n === 1) {

        return 1;
    }

    return n * factorial(n - 1);
}


// memoized factorial

const memoFactorial = memoize(factorial);


// ==========================================
// SLOW FUNCTION
// ==========================================

function slowFunction(ms) {

    const start = Date.now();

    while (Date.now() - start < ms) {

        // busy wait
    }

    return `Finished after ${ms} ms`;
}


// memoized slow function

const memoSlow = memoize(slowFunction);


// ==========================================
// PERFORMANCE TEST FUNCTION
// ==========================================

function measurePerformance(label, fn, ...args) {

    const start = performance.now();

    const result = fn(...args);

    const end = performance.now();

    console.log(`${label}:`, result);

    console.log(`Time Taken: ${(end - start).toFixed(2)} ms`);

    console.log("-----------------------------------");
}


// ==========================================
// FIBONACCI TESTS
// ==========================================

console.log("===== FIBONACCI TEST =====");

measurePerformance(

    "First Call",

    memoFib,

    35

);

measurePerformance(

    "Second Call",

    memoFib,

    35

);


// ==========================================
// FACTORIAL TESTS
// ==========================================

console.log("===== FACTORIAL TEST =====");

measurePerformance(

    "First Call",

    memoFactorial,

    15

);

measurePerformance(

    "Second Call",

    memoFactorial,

    15

);


// ==========================================
// SLOW FUNCTION TESTS
// ==========================================

console.log("===== SLOW FUNCTION TEST =====");

measurePerformance(

    "First Call",

    memoSlow,

    500

);

measurePerformance(

    "Second Call",

    memoSlow,

    500

);


// ==========================================
// CACHE STATS
// ==========================================

console.log("===== CACHE STATS =====");

console.log(

    memoFib.getCacheStats()

);

console.log(

    memoFactorial.getCacheStats()

);

console.log(

    memoSlow.getCacheStats()

);


// ==========================================
// TTL TEST
// ==========================================

console.log("===== TTL TEST =====");

const ttlMemo = memoize(

    slowFunction,

    100

);


// first call

measurePerformance(

    "TTL First Call",

    ttlMemo,

    200

);


// wait 200ms

setTimeout(() => {

    measurePerformance(

        "TTL Second Call After Expiry",

        ttlMemo,

        200

    );

    console.log(

        ttlMemo.getCacheStats()

    );

}, 200);