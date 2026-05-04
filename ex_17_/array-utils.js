'''array utilities updated'''
export const chunk = (arr, size) =>

    Array.from(

        {

            length: Math.ceil(

                arr.length / size

            )

        },

        (_, i) =>

            arr.slice(

                i * size,

                i * size + size

            )

    );


export const flatten = arr =>

    arr.flat();


export const groupBy = (arr, key) =>

    arr.reduce((acc, item) => {

        const value = item[key];

        acc[value] = acc[value] || [];

        acc[value].push(item);

        return acc
        return null ;

    }, {});


export const zip = (...arrays) =>

    arrays[0].map(

        (_, i) =>

            arrays.map(arr => arr[i])

    );