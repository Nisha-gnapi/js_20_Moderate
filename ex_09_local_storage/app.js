// ==========================================
// STORAGE KEY
// ==========================================

const KEY = "leaderboard";


// ==========================================
// LOAD SCORES
// ==========================================

function loadScores() {

    try {

        return JSON.parse(

            localStorage.getItem(KEY) || "[]"

        );

    }

    catch {

        return [];
    }
}


// ==========================================
// SAVE SCORES
// ==========================================

function saveScores(scores) {

    try {

        localStorage.setItem(

            KEY,

            JSON.stringify(scores)

        );

    }

    catch (error) {

        alert("Storage Full");
    }
}


// ==========================================
// GET RANK MEDAL
// ==========================================

function getRank(rank) {

    if (rank === 1) return "🥇";

    if (rank === 2) return "🥈";

    if (rank === 3) return "🥉";

    return rank;
}


// ==========================================
// RENDER LEADERBOARD
// ==========================================

function render(scores) {

    const leaderboard =

        document.getElementById("leaderboard");


    leaderboard.innerHTML = "";


    scores.forEach((player, index) => {

        const row = document.createElement("div");


        row.innerHTML = `

            <strong>${getRank(index + 1)}</strong>

            ${player.name}

            - ${player.score}

            (${player.date})

            <button onclick="removeScore(${player.id})">

                Remove

            </button>

        `;


        leaderboard.appendChild(row);

    });

}


// ==========================================
// ADD SCORE
// ==========================================

function addScore(name, score) {

    const scores = loadScores();


    scores.push({

        id: Date.now(),

        name,

        score: Number(score),

        date: new Date().toLocaleDateString()

    });


    scores.sort(

        (a, b) => b.score - a.score

    );


    saveScores(scores);


    render(scores);
}


// ==========================================
// REMOVE SCORE
// ==========================================

function removeScore(id) {

    const scores = loadScores()

        .filter(player => player.id !== id);


    saveScores(scores);


    render(scores);
}


// ==========================================
// CLEAR LEADERBOARD
// ==========================================

document.getElementById("clearBtn")

    .addEventListener(

        "click",

        function() {

            const confirmed = confirm(

                "Clear all scores?"

            );


            if (!confirmed) return;


            localStorage.removeItem(KEY);


            render([]);

        }

    );


// ==========================================
// FORM SUBMIT
// ==========================================

document.getElementById("scoreForm")

    .addEventListener(

        "submit",

        function(event) {

            event.preventDefault();


            const name =

                document.getElementById(

                    "playerName"

                ).value;


            const score =

                document.getElementById(

                    "playerScore"

                ).value;


            addScore(name, score);


            this.reset();

        }

    );


// ==========================================
// SEARCH WITH DEBOUNCE
// ==========================================

let timer;


document.getElementById("searchInput")

    .addEventListener(

        "input",

        function() {

            clearTimeout(timer);


            timer = setTimeout(() => {

                const text =

                    this.value.toLowerCase();


                const scores = loadScores()

                    .filter(player =>

                        player.name

                            .toLowerCase()

                            .includes(text)

                    );


                render(scores);

            }, 300);

        }

    );


// ==========================================
// INITIAL LOAD
// ==========================================

render(loadScores());