export const sleep = ms =>

    new Promise(resolve =>

        setTimeout(resolve, ms)

    );


export const retry = async (

    fn,

    n,

    delay

) => {

    for (

        let i = 0;

        i < n;

        i++

    ) {

        try {

            return await fn();

        }

        catch {

            if (i === n - 1)

                throw new Error(

                    "Retry failed"

                );

            await sleep(delay);

        }

    }

};


export const timeout = (

    promise,

    ms

) =>

    Promise.race([

        promise,

        new Promise((_, reject) =>

            setTimeout(

                () => reject(

                    new Error("Timeout")

                ),

                ms

            )

        )

    ]);