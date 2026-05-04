// ==========================================
// CUSTOM TIMEOUT ERROR
// ==========================================

class TimeoutError extends Error {

    constructor(url, timeoutMs) {

        super(`Request to ${url} timed out after ${timeoutMs}ms`);

        this.name = "TimeoutError";

        this.url = url;

        this.timeoutMs = timeoutMs;
    }
}


// ==========================================
// FETCH WITH TIMEOUT
// ==========================================

async function fetchWithTimeout(url, timeoutMs) {

    const controller = new AbortController();

    const timer = setTimeout(() => {

        controller.abort();

    }, timeoutMs);


    try {

        const response = await fetch(url, {

            signal: controller.signal

        });

        return response;

    }

    catch (error) {

        if (error.name === "AbortError") {

            throw new TimeoutError(url, timeoutMs);
        }

        throw error;
    }

    finally {

        clearTimeout(timer);
    }
}


// ==========================================
// DELAY FUNCTION
// ==========================================

function delay(ms) {

    return new Promise(resolve =>

        setTimeout(resolve, ms)

    );
}


// ==========================================
// FETCH WITH RETRY
// ==========================================

async function fetchWithRetry(

    url,

    {

        retries = 3,

        baseDelay = 500,

        timeout = 5000

    }

) {

    for (

        let attempt = 0;

        attempt <= retries;

        attempt++

    ) {

        try {

            console.log(

                `Attempt ${attempt + 1}`
            );


            const response = await fetchWithTimeout(

                url,

                timeout

            );


            // retry only for 5xx

            if (

                response.status >= 500

            ) {

                throw new Error(

                    `HTTP ${response.status}`
                );
            }


            // no retry for 4xx

            if (

                response.status >= 400 &&
                response.status < 500

            ) {

                throw new Error(

                    `HTTP ${response.status}`
                );
            }


            return response.json();

        }

        catch (error) {

            // stop retry for 4xx

            if (

                error.message.includes("404")

            ) {

                console.log(

                    "4xx error → no retry"
                );

                throw error;
            }


            // max retries reached

            if (

                attempt === retries

            ) {

                throw error;
            }


            // exponential backoff

            const waitTime =

                baseDelay * 2 ** attempt;


            console.log(

                `Retrying in ${waitTime} ms`
            );


            await delay(waitTime);
        }
    }
}


// ==========================================
// MAIN WRAPPER
// ==========================================

async function fetchWithOptions(

    url,

    {

        timeout = 5000,

        retries = 3,

        baseDelay = 500

    } = {}

) {

    return fetchWithRetry(

        url,

        {

            timeout,

            retries,

            baseDelay

        }

    );
}


// ==========================================
// TESTS
// ==========================================

async function runTests() {

    // normal success

    console.log(

        "===== NORMAL REQUEST ====="
    );

    try {

        const data = await fetchWithOptions(

            "https://jsonplaceholder.typicode.com/users/1"

        );

        console.log(data);

    }

    catch (error) {

        console.error(error);
    }


    // forced timeout

    console.log(

        "===== TIMEOUT TEST ====="
    );

    try {

        await fetchWithOptions(

            "https://jsonplaceholder.typicode.com/users/1",

            {

                timeout: 1

            }

        );

    }

    catch (error) {

        console.error(error);
    }


    // 500 retry test

    console.log(

        "===== 500 RETRY TEST ====="
    );

    try {

        await fetchWithOptions(

            "https://httpstat.us/500"

        );

    }

    catch (error) {

        console.error(error);
    }


    // 404 no retry

    console.log(

        "===== 404 TEST ====="
    );

    try {

        await fetchWithOptions(

            "https://httpstat.us/404"

        );

    }

    catch (error) {

        console.error(error);
    }

}


// ==========================================
// START
// ==========================================

runTests();