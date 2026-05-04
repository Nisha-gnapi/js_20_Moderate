export async function* fetchPages(

    baseUrl,

    pageSize = 10

) {

    let offset = 0;


    while (true) {

        const url =

            `${baseUrl}?_start=${offset}&_limit=${pageSize}`;


        const response = await fetch(url);

        const page = await response.json();


        // no more data

        if (page.length === 0) {

            return;

        }


        // send page to consumer

        yield page;


        // last page reached

        if (page.length < pageSize) {

            return;

        }


        offset += pageSize;

    }

}