// ==========================================
// API URLS
// ==========================================

const URLS = [

    "https://jsonplaceholder.typicode.com/users/1",

    "https://jsonplaceholder.typicode.com/posts?userId=1",

    "https://jsonplaceholder.typicode.com/nonexistent",

    "https://jsonplaceholder.typicode.com/todos?userId=1"

];


// ==========================================
// DOM ELEMENTS
// ==========================================

const dashboard = document.getElementById("dashboard");

const summary = document.getElementById("summary");

const retryBtn = document.getElementById("retryBtn");


// ==========================================
// FAILED URLS STORAGE
// ==========================================

let failedURLs = [];


// ==========================================
// FETCH SINGLE URL
// ==========================================

async function fetchData(url) {

    const response = await fetch(url);

    // manual error handling

    if (!response.ok) {

        throw new Error(`HTTP ${response.status} — ${url}`);
    }

    return response.json();
}


// ==========================================
// RENDER SUCCESS CARD
// ==========================================

function renderSuccess(data, url) {

    const card = document.createElement("div");

    card.className = "card success";

    card.innerHTML = `

        <h3>✅ Success</h3>

        <p><strong>URL:</strong> ${url}</p>

        <pre>${JSON.stringify(data, null, 2)}</pre>

    `;

    dashboard.appendChild(card);
}


// ==========================================
// RENDER ERROR CARD
// ==========================================

function renderError(error, url) {

    const card = document.createElement("div");

    card.className = "card error";

    card.innerHTML = `

        <h3>❌ Failed</h3>

        <p><strong>URL:</strong> ${url}</p>

        <p>${error}</p>

    `;

    dashboard.appendChild(card);
}


// ==========================================
// UPDATE SUMMARY
// ==========================================

function updateSummary(total, success, failed) {

    summary.innerHTML = `

        ${total} requests · 
        ${success} succeeded · 
        ${failed} failed

    `;
}


// ==========================================
// MAIN FETCH FUNCTION
// ==========================================

async function loadDashboard(urls) {

    // clear old cards

    dashboard.innerHTML = "";

    failedURLs = [];


    // create promises

    const promises = urls.map(

        url => fetchData(url)

    );


    // wait for ALL promises

    const results = await Promise.allSettled(promises);


    let successCount = 0;

    let failedCount = 0;


    // process results

    results.forEach((result, index) => {

        const currentURL = urls[index];


        // SUCCESS

        if (result.status === "fulfilled") {

            successCount++;

            renderSuccess(

                result.value,

                currentURL

            );

        }

        // FAILURE

        else {

            failedCount++;

            failedURLs.push(currentURL);

            renderError(

                result.reason.message,

                currentURL

            );
        }

    });


    // update top summary

    updateSummary(

        urls.length,

        successCount,

        failedCount

    );
}


// ==========================================
// RETRY FAILED BUTTON
// ==========================================

retryBtn.addEventListener("click", () => {

    // retry only failed URLs

    if (failedURLs.length > 0) {

        loadDashboard(failedURLs);

    }

    else {

        alert("No failed requests to retry");
    }

});


// ==========================================
// INITIAL LOAD
// ==========================================

loadDashboard(URLS);