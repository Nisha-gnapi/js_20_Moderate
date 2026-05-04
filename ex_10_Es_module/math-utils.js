export const clamp = (

    n,

    min,

    max

) =>

    Math.min(

        Math.max(n, min),

        max

    );


export const lerp = (

    a,

    b,

    t

) =>

    a + (b - a) * t;


export const roundTo = (

    n,

    decimals

) =>

    Number(

        n.toFixed(decimals)

    );


export const range = (

    start,

    end,

    step = 1

) =>

    Array.from(

        {

            length:

                Math.floor(

                    (end - start) / step

                ) + 1

        },

        (_, i) =>

            start + i * step

    );