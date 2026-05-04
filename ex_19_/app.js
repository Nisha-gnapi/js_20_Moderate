import { fetchPages } from "./pages.js";


const postsContainer =

    document.getElementById(

        "posts"

    );


const loadBtn =

    document.getElementById(

        "loadBtn"

    );


const statusEl =

    document.getElementById(

        "status"

    );


// generator instance

const generator = fetchPages(

    "https://jsonplaceholder.typicode.com/posts",

    10

);


// =====================================
// LOAD MORE BUTTON
// =====================================

loadBtn.addEventListener(

    "click",

    async () => {

        loadBtn.disabled = true;

        loadBtn.textContent =

            "Loading...";


        const {

            value,

            done

        } = await generator.next();


        // no more posts

        if (done) {

            loadBtn.style.display =

                "none";


            statusEl.textContent =

                "All posts loaded";


            return;

        }


        // render posts

        value.forEach(post => {

            const card =

                document.createElement(

                    "div"

                );


            card.innerHTML = `

                <h3>${post.title}</h3>

                <p>${post.body}</p>

                <hr>

            `;


            postsContainer.appendChild(

                card

            );

        });


        loadBtn.disabled = false;

        loadBtn.textContent =

            "Load More";

    }

);


// =====================================
// BATCH LOAD ALL
// =====================================

async function loadAll(url) {

    const all = [];


    let pageNumber = 0;


    for await (

        const page of fetchPages(url)

    ) {

        pageNumber++;


        console.log(

            `Page ${pageNumber}: ${page.length} items`

        );


        all.push(...page);

    }


    console.log(

        `Total Pages: ${pageNumber}`

    );


    console.log(

        `Total Items: ${all.length}`

    );


    return all;

}


// run batch loader

loadAll(

    "https://jsonplaceholder.typicode.com/posts"

);