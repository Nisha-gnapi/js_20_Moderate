// ==========================================
// API URLS
// ==========================================

const USER_URL =

    "https://jsonplaceholder.typicode.com/users/1";

const POSTS_URL =

    "https://jsonplaceholder.typicode.com/posts?userId=1";

const TODOS_URL =

    "https://jsonplaceholder.typicode.com/todos?userId=1";


// ==========================================
// FETCH SEQUENTIAL
// ==========================================

/*

Sequential is used when:

Request B depends on Request A.

Example:

1. Login user
2. Get user ID
3. Fetch orders using that ID

Each step depends on previous result.

*/

async function fetchSequential() {

    const start = Date.now();


    // request 1

    const userResponse = await fetch(USER_URL);

    const user = await userResponse.json();


    // request 2

    const postsResponse = await fetch(POSTS_URL);

    const posts = await postsResponse.json();


    // request 3

    const todosResponse = await fetch(TODOS_URL);

    const todos = await todosResponse.json();


    const end = Date.now();


    return {

        user,

        posts,

        todos,

        duration: end - start

    };
}


// ==========================================
// FETCH PARALLEL
// ==========================================

async function fetchParallel() {

    const start = Date.now();


    // ALL requests start immediately

    const [user, posts, todos] = await Promise.all([

        fetch(USER_URL).then(

            response => response.json()

        ),

        fetch(POSTS_URL).then(

            response => response.json()

        ),

        fetch(TODOS_URL).then(

            response => response.json()

        )

    ]);


    const end = Date.now();


    return {

        user,

        posts,

        todos,

        duration: end - start

    };
}


// ==========================================
// RENDER RESULTS
// ==========================================

function renderResults(sequential, parallel) {

    const resultsDiv = document.getElementById("results");


    const timeSaved =

        sequential.duration - parallel.duration;


    resultsDiv.innerHTML = `

        <div class="container">

            <div class="card slow">

                <h2>Sequential</h2>

                <p><strong>User:</strong> ${sequential.user.name}</p>

                <p><strong>Posts:</strong> ${sequential.posts.length}</p>

                <p><strong>Todos:</strong> ${sequential.todos.length}</p>

                <p><strong>Time:</strong> ${sequential.duration} ms</p>

            </div>

            <div class="card fast">

                <h2>Parallel</h2>

                <p><strong>User:</strong> ${parallel.user.name}</p>

                <p><strong>Posts:</strong> ${parallel.posts.length}</p>

                <p><strong>Todos:</strong> ${parallel.todos.length}</p>

                <p><strong>Time:</strong> ${parallel.duration} ms</p>

            </div>

        </div>

        <div class="summary">

            Parallel was ${timeSaved} ms faster 🚀

        </div>

    `;
}


// ==========================================
// MAIN FUNCTION
// ==========================================

async function init() {

    // sequential

    const sequentialData =

        await fetchSequential();


    // parallel

    const parallelData =

        await fetchParallel();


    // render

    renderResults(

        sequentialData,

        parallelData

    );
}


// ==========================================
// START APP
// ==========================================

init();