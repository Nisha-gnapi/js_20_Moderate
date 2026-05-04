// ==========================================
// FIELD IDS
// ==========================================

const FIELDS = [

    "fullName",

    "email",

    "phone",

    "position",

    "coverLetter",

    "portfolioUrl"

];


// ==========================================
// AUTOSAVE
// ==========================================

function autosave() {

    const draft = Object.fromEntries(

        FIELDS.map(id => [

            id,

            document.getElementById(id).value

        ])

    );


    try {

        sessionStorage.setItem(

            "jobApplicationDraft",

            JSON.stringify(draft)

        );

    }

    catch (error) {

        console.warn(error);
    }
}


// ==========================================
// RESTORE DRAFT
// ==========================================

function restoreDraft() {

    try {

        const saved = JSON.parse(

            sessionStorage.getItem(

                "jobApplicationDraft"

            ) ?? "null"

        );


        if (!saved) return;


        FIELDS.forEach(id => {

            document.getElementById(id).value =

                saved[id] || "";

        });


        showBanner(

            "Draft restored — your previous work has been saved."

        );

    }

    catch (error) {

        console.warn(error);
    }
}


// ==========================================
// SHOW BANNER
// ==========================================

function showBanner(message) {

    document.getElementById("banner")

        .textContent = message;
}


// ==========================================
// VALIDATION
// ==========================================

function validateForm() {

    let valid = true;


    document.getElementById("nameError")

        .textContent = "";

    document.getElementById("emailError")

        .textContent = "";

    document.getElementById("positionError")

        .textContent = "";


    if (

        !document.getElementById("fullName")

            .value.trim()

    ) {

        document.getElementById("nameError")

            .textContent = "Name is required";

        valid = false;
    }


    if (

        !document.getElementById("email")

            .value.trim()

    ) {

        document.getElementById("emailError")

            .textContent = "Email is required";

        valid = false;
    }


    if (

        !document.getElementById("position")

            .value.trim()

    ) {

        document.getElementById("positionError")

            .textContent = "Position is required";

        valid = false;
    }


    return valid;
}


// ==========================================
// EVENT LISTENERS
// ==========================================

FIELDS.forEach(id => {

    document.getElementById(id)

        .addEventListener(

            "input",

            autosave

        );

});


// ==========================================
// FORM SUBMIT
// ==========================================

document.getElementById("jobForm")

    .addEventListener(

        "submit",

        function(event) {

            event.preventDefault();


            if (!validateForm()) return;


            const data = Object.fromEntries(

                FIELDS.map(id => [

                    id,

                    document.getElementById(id).value

                ])

            );


            console.log(data);


            try {

                sessionStorage.removeItem(

                    "jobApplicationDraft"

                );

            }

            catch (error) {

                console.warn(error);
            }


            this.reset();


            showBanner(

                "Application submitted!"

            );

        }

    );


// ==========================================
// PAGE LOAD
// ==========================================

restoreDraft();