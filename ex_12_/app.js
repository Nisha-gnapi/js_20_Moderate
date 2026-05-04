// ==========================================
// DEBOUNCE FUNCTION
// ==========================================

function debounce(

    fn,

    delay,

    { leading = false } = {}

) {

    let timer;

    let hasLeadingFired = false;


    return function (...args) {

        // leading execution

        if (

            leading &&

            !hasLeadingFired

        ) {

            fn.apply(this, args);

            hasLeadingFired = true;

        }


        clearTimeout(timer);


        timer = setTimeout(() => {

            // trailing execution

            if (!leading) {

                fn.apply(this, args);

            }


            hasLeadingFired = false;

        }, delay);

    };

}


// ==========================================
// SCENARIO 1 — WINDOW RESIZE
// ==========================================

let resizeTriggered = 0;

let resizeExecuted = 0;


const resizeTriggeredEl =

    document.getElementById(

        "resizeTriggered"

    );


const resizeExecutedEl =

    document.getElementById(

        "resizeExecuted"

    );


const windowSizeEl =

    document.getElementById(

        "windowSize"

    );


function handleResize() {

    resizeExecuted++;


    resizeExecutedEl.textContent =

        resizeExecuted;


    windowSizeEl.textContent =

        `Width: ${window.innerWidth}

         Height: ${window.innerHeight}`;

}


const debouncedResize = debounce(

    handleResize,

    400

);


window.addEventListener(

    "resize",

    () => {

        resizeTriggered++;


        resizeTriggeredEl.textContent =

            resizeTriggered;


        debouncedResize();

    }

);


// ==========================================
// SCENARIO 2 — SEARCH AUTOCOMPLETE
// ==========================================

const searchInput =

    document.getElementById(

        "searchInput"

    );


const resultsEl =

    document.getElementById(

        "results"

    );


const loadingEl =

    document.getElementById(

        "loading"

    );


async function searchUsers(text) {

    loadingEl.textContent =

        "Fetching...";


    const response = await fetch(

        "https://jsonplaceholder.typicode.com/users"

    );


    const users = await response.json();


    const filtered = users.filter(user =>

        user.name

            .toLowerCase()

            .includes(text.toLowerCase())

    );


    resultsEl.innerHTML = "";


    filtered.forEach(user => {

        const li =

            document.createElement("li");


        li.textContent = user.name;


        resultsEl.appendChild(li);

    });


    loadingEl.textContent = "";

}


const debouncedSearch = debounce(

    value => {

        if (value.trim()) {

            searchUsers(value);

        }

        else {

            resultsEl.innerHTML = "";

        }

    },

    350

);


searchInput.addEventListener(

    "input",

    e => {

        loadingEl.textContent =

            "Waiting...";


        debouncedSearch(e.target.value);

    }

);


// ==========================================
// SCENARIO 3 — BUTTON SPAM GUARD
// ==========================================

const submitBtn =

    document.getElementById(

        "submitBtn"

    );


const submitStatus =

    document.getElementById(

        "submitStatus"

    );


let countdownTimer;


function submitAction() {

    submitStatus.textContent =

        "Submitted Successfully!";


    let seconds = 2;


    clearInterval(countdownTimer);


    countdownTimer = setInterval(() => {

        seconds--;


        if (seconds > 0) {

            submitStatus.textContent =

                `Wait ${seconds}s before submitting again.`;

        }

        else {

            clearInterval(countdownTimer);

            submitStatus.textContent = "";

        }

    }, 1000);

}


const debouncedSubmit = debounce(

    submitAction,

    2000,

    { leading: true }

);


submitBtn.addEventListener(

    "click",

    debouncedSubmit

);