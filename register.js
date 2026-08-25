/* =========================================================
   LITTLE MISS UGANDA
   REGISTRATION JAVASCRIPT
========================================================= */


/* =========================================================
   NAVIGATION
========================================================= */

const navbarToggle =
    document.querySelector(".navbar-toggle");

const navbarMenu =
    document.querySelector(".navbar-menu");


if (navbarToggle && navbarMenu) {

    navbarToggle.addEventListener("click", () => {

        navbarToggle.classList.toggle("active");

        navbarMenu.classList.toggle("active");

    });


    navbarMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbarToggle.classList.remove("active");

            navbarMenu.classList.remove("active");

        });

    });

}



/* =========================================================
   REGISTRATION STATE
========================================================= */

let currentStep = 1;

const totalSteps = 4;

const form =
    document.getElementById("registrationForm");

const formSteps =
    document.querySelectorAll(".form-step");

const progressSteps =
    document.querySelectorAll(".progress-step");

const progressBar =
    document.getElementById("progressBar");



/* =========================================================
   CATEGORY SELECTOR
========================================================= */

const categoryOptions =
    document.querySelectorAll(".category-option");

const categorySelect =
    document.getElementById("category");


categoryOptions.forEach(option => {

    option.addEventListener("click", () => {

        categoryOptions.forEach(item => {

            item.classList.remove("active");

        });

        option.classList.add("active");

        const selectedCategory =
            option.dataset.category;

        categorySelect.value =
            selectedCategory;

    });

});



/* =========================================================
   STEP VALIDATION
========================================================= */

function validateStep(stepNumber) {

    const step =
        document.querySelector(
            `.form-step[data-step="${stepNumber}"]`
        );

    if (!step) return true;

    const requiredFields =
        step.querySelectorAll(
            "input[required], select[required], textarea[required]"
        );

    let valid = true;


    requiredFields.forEach(field => {

        if (!field.checkValidity()) {

            field.classList.add("invalid");

            valid = false;

        } else {

            field.classList.remove("invalid");

        }

    });


    if (!valid) {

        const firstInvalid =
            step.querySelector(".invalid");

        if (firstInvalid) {

            firstInvalid.focus();

        }

        return false;
    }


    return true;
}



/* =========================================================
   SHOW STEP
========================================================= */

function showStep(stepNumber) {

    currentStep = stepNumber;


    formSteps.forEach(step => {

        step.classList.remove("active");

    });


    const activeStep =
        document.querySelector(
            `.form-step[data-step="${stepNumber}"]`
        );


    if (activeStep) {

        activeStep.classList.add("active");

    }


    /* Progress */

    progressSteps.forEach(step => {

        const number =
            Number(step.dataset.step);

        step.classList.remove(
            "active",
            "completed"
        );


        if (number === stepNumber) {

            step.classList.add("active");

        }


        if (number < stepNumber) {

            step.classList.add("completed");

        }

    });


    /* Progress bar */

    const percentage =
        ((stepNumber - 1) / (totalSteps - 1)) * 100;

    progressBar.style.width =
        `${percentage}%`;


    /* Summary */

    if (stepNumber === 4) {

        updateSummary();

    }


    window.scrollTo({

        top:
            document.querySelector(".form-section")
                .offsetTop - 100,

        behavior: "smooth"

    });

}



/* =========================================================
   NEXT BUTTONS
========================================================= */

document.querySelectorAll(".next-button")
.forEach(button => {

    button.addEventListener("click", () => {

        const nextStep =
            Number(button.dataset.next);


        if (!validateStep(currentStep)) {

            return;

        }


        showStep(nextStep);

    });

});



/* =========================================================
   BACK BUTTONS
========================================================= */

document.querySelectorAll(".back-button")
.forEach(button => {

    button.addEventListener("click", () => {

        const previousStep =
            Number(button.dataset.back);

        showStep(previousStep);

    });

});



/* =========================================================
   SUMMARY
========================================================= */

function updateSummary() {

    const childName =
        document.getElementById("childName").value;

    const category =
        document.getElementById("category").value;

    const guardianName =
        document.getElementById("guardianName").value;

    const district =
        document.getElementById("district").value;


    document.getElementById("summaryName")
        .textContent =
        childName || "—";


    document.getElementById("summaryCategory")
        .textContent =
        category || "—";


    document.getElementById("summaryGuardian")
        .textContent =
        guardianName || "—";


    document.getElementById("summaryDistrict")
        .textContent =
        district || "—";

}



/* =========================================================
   CHARACTER COUNTERS
========================================================= */

function characterCounter(textareaId, counterId) {

    const textarea =
        document.getElementById(textareaId);

    const counter =
        document.getElementById(counterId);


    if (!textarea || !counter) return;


    textarea.addEventListener("input", () => {

        counter.textContent =
            textarea.value.length;

    });

}


characterCounter(
    "talent",
    "talentCount"
);


characterCounter(
    "reason",
    "reasonCount"
);



/* =========================================================
   INPUT VALIDATION FEEDBACK
========================================================= */

document.querySelectorAll(
    "input, select, textarea"
).forEach(field => {

    field.addEventListener("input", () => {

        if (field.checkValidity()) {

            field.classList.remove("invalid");

        }

    });


    field.addEventListener("change", () => {

        if (field.checkValidity()) {

            field.classList.remove("invalid");

        }

    });

});



/* =========================================================
   FORM SUBMISSION
========================================================= */

const successModal =
    document.getElementById("successModal");

const closeSuccess =
    document.getElementById("closeSuccess");

const successOkay =
    document.getElementById("successOkay");


form.addEventListener("submit", event => {

    event.preventDefault();


    if (!validateStep(4)) {

        return;

    }


    /*
       IMPORTANT:

       This currently demonstrates the complete
       front-end registration experience.

       Later we can connect this form to:
       - PHP
       - MySQL
       - Supabase
       - Firebase
       - Form backend
       - Email notification
       - WhatsApp notification
    */


    successModal.classList.add("active");

    document.body.style.overflow = "hidden";

});



/* =========================================================
   CLOSE SUCCESS MODAL
========================================================= */

function closeSuccessModal() {

    successModal.classList.remove("active");

    document.body.style.overflow = "";

}


closeSuccess.addEventListener(
    "click",
    closeSuccessModal
);


successOkay.addEventListener(
    "click",
    () => {

        closeSuccessModal();

        form.reset();

        categorySelect.value = "Little";

        categoryOptions.forEach(option => {

            option.classList.remove("active");

        });


        const littleOption =
            document.querySelector(
                '.category-option[data-category="Little"]'
            );


        if (littleOption) {

            littleOption.classList.add("active");

        }


        showStep(1);

    }
);



/* =========================================================
   CLICK OUTSIDE MODAL
========================================================= */

successModal.addEventListener(
    "click",
    event => {

        if (event.target === successModal) {

            closeSuccessModal();

        }

    }
);



/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            successModal.classList.contains("active")
        ) {

            closeSuccessModal();

        }

    }
);



/* =========================================================
   INITIALIZE
========================================================= */

showStep(1);