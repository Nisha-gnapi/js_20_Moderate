export const capitalise = str => {

    if (!str) return "";

    return (

        str.charAt(0).toUpperCase() +

        str.slice(1).toLowerCase()

    );

};
export const truncate = (

    str,

    n,

    suffix = "..."

) =>

    str.length > n

        ? str.slice(0, n) + suffix

        : str;


export const slugify = str =>

    str

        .toLowerCase()

        .trim()

        .replace(/[\s_]+/g, "-");
export const countWords = str =>

    str

        .trim()

        .split(/\s+/)

        .filter(Boolean)

        .length;