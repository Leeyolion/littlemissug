/* =========================================================
   LITTLE MISS UGANDA
   WALL OF FAME
   HISTORY JAVASCRIPT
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


    document.querySelectorAll(".navbar-menu a")
        .forEach(link => {

            link.addEventListener("click", () => {

                navbarToggle.classList.remove("active");

                navbarMenu.classList.remove("active");

            });

        });

}



/* =========================================================
   WALL OF FAME DATA
=========================================================

   IMPORTANT:

   Replace the names and image paths below with the
   actual Little Miss Uganda records.

   The structure is:

   year
   title
   queens
   participants

========================================================= */


const wallOfFame = {


    2025: {

        title: "A New Chapter",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2026-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2026-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2026-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2026-toto.jpg"
            }

        },

        participants: [

            {
                name: "Jedydah Washington Ndaula",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Nasail Therese",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Nsereko Joanah Anabel",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Ariana Alexus Namugenyi",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Mukisa Joy",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Mutebi Aebline Nazili",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Anaya Kamoga",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Participant Name",
                category: "Little",
                image: "pics/princess.jpg"
            },

            {
                name: "Participant Name",
                category: "Teen",
                image: "pics/princess.jpg"
            },

            {
                name: "Participant Name",
                category: "Mini",
                image: "pics/princess.jpg"
            },

            {
                name: "Participant Name",
                category: "Toto",
                image: "pics/princess.jpg"
            },

            {
                name: "Participant Name",
                category: "Little",
                image: "pics/princess.jpg"
            }

        ]

    },


    2024: {

        title: "A Year To Remember",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2025-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2025-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2025-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2025-toto.jpg"
            }

        },

        participants: []

    },


    2023: {

        title: "A Year Of Confidence",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2024-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2024-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2024-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2024-toto.jpg"
            }

        },

        participants: []

    },


    2022: {

        title: "Growing Into Greatness",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2023-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2023-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2023-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2023-toto.jpg"
            }

        },

        participants: []

    },


    2022: {

        title: "A Generation Of Dreams",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2022-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2022-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2022-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2022-toto.jpg"
            }

        },

        participants: []

    },


    2021: {

        title: "Confidence In Bloom",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2021-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2021-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2021-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2021-toto.jpg"
            }

        },

        participants: []

    },


    2020: {

        title: "The Journey Continues",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2020-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2020-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2020-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2020-toto.jpg"
            }

        },

        participants: []

    },


    2019: {

        title: "Little Dreams, Big Futures",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2019-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2019-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2019-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2019-toto.jpg"
            }

        },

        participants: []

    },


    2018: {

        title: "The Beginning Of A Legacy",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2018-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2018-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2018-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2018-toto.jpg"
            }

        },

        participants: []

    },


    2017: {

        title: "Where It All Began",

        queens: {

            little: {
                name: "Queen Name",
                image: "pics/walloffame/2017-little.jpg"
            },

            teen: {
                name: "Queen Name",
                image: "pics/walloffame/2017-teen.jpg"
            },

            mini: {
                name: "Queen Name",
                image: "pics/walloffame/2017-mini.jpg"
            },

            toto: {
                name: "Queen Name",
                image: "pics/walloffame/2017-toto.jpg"
            }

        },

        participants: []

    }

};



/* =========================================================
   YEAR BUTTONS
========================================================= */

const yearSelector =
    document.getElementById("yearSelector");

const selectedYear =
    document.getElementById("selectedYear");

const yearTitle =
    document.getElementById("yearTitle");

const queensGrid =
    document.getElementById("queensGrid");


const years =
    Object.keys(wallOfFame)
        .map(Number)
        .sort((a,b) => b-a);



/* =========================================================
   CREATE YEAR BUTTONS
========================================================= */

years.forEach(year => {

    const button =
        document.createElement("button");

    button.className = "year-button";

    button.textContent = year;

    button.dataset.year = year;

    button.addEventListener("click", () => {

        renderYear(year);

        document
            .querySelectorAll(".year-button")
            .forEach(btn =>
                btn.classList.remove("active")
            );

        button.classList.add("active");

    });

    yearSelector.appendChild(button);

});



/* =========================================================
   RENDER QUEENS
========================================================= */

function renderYear(year) {

    const data = wallOfFame[year];

    if (!data) return;


    selectedYear.textContent = year;

    yearTitle.textContent = data.title;


    queensGrid.innerHTML = "";


    const categories = [

        {
            key: "little",
            label: "LITTLE",
            className: "little-queen"
        },

        {
            key: "teen",
            label: "TEEN",
            className: ""
        },

        {
            key: "mini",
            label: "MINI",
            className: ""
        },

        {
            key: "toto",
            label: "TOTO",
            className: ""
        }

    ];


    categories.forEach(category => {

        const queen =
            data.queens[category.key];


        const article =
            document.createElement("article");

        article.className =
            `queen-card ${category.className}`;


        article.innerHTML = `

            <img
                src="${queen.image}"
                alt="${queen.name} - ${category.label} ${year}"
                onerror="this.src='pics/${category.key === 'little' ? 'Little' : category.key.charAt(0).toUpperCase() + category.key.slice(1)}.jpg'"
            >

            <div class="queen-overlay"></div>

            <div class="queen-crown">
                <i class="fa-solid fa-crown"></i>
            </div>

            <div class="queen-info">

                <small>
                    ${category.label} QUEEN
                </small>

                <h4>
                    ${queen.name}
                </h4>

                <p>
                    Little Miss Uganda ${year}
                </p>

                <span class="queen-tag">
                    CROWNED ${year}
                </span>

            </div>
        `;


        queensGrid.appendChild(article);

    });

}



/* =========================================================
   PARTICIPANT YEARS
========================================================= */

const participantYears =
    document.getElementById("participantYears");

const participantsGrid =
    document.getElementById("participantsGrid");

const participantCount =
    document.getElementById("participantCount");

const participantYear =
    document.getElementById("participantYear");


years.forEach(year => {

    const button =
        document.createElement("button");

    button.className =
        "participant-year-button";

    button.textContent = year;

    button.dataset.year = year;


    button.addEventListener("click", () => {

        renderParticipants(year);

        document
            .querySelectorAll(".participant-year-button")
            .forEach(btn =>
                btn.classList.remove("active")
            );

        button.classList.add("active");

    });


    participantYears.appendChild(button);

});



/* =========================================================
   RENDER PARTICIPANTS
========================================================= */

function renderParticipants(year) {

    const data = wallOfFame[year];

    if (!data) return;


    const participants =
        data.participants || [];


    participantYear.textContent = year;

    participantCount.textContent =
        participants.length;


    participantsGrid.innerHTML = "";


    if (participants.length === 0) {

        participantsGrid.innerHTML = `

            <div class="empty-participants">

                <div class="empty-icon">
                    ✦
                </div>

                <h3>
                    The archive is waiting.
                </h3>

                <p>
                    Participant records for ${year}
                    will appear here once added.
                </p>

            </div>

        `;

        return;
    }


    participants.forEach(participant => {

        const card =
            document.createElement("article");

        card.className =
            "participant-card";


        card.innerHTML = `

            <img
                src="${participant.image}"
                alt="${participant.name}"
                onerror="this.style.display='none'"
            >

            <div class="participant-overlay"></div>

            <div class="participant-info">

                <span>
                    ${participant.category}
                </span>

                <h4>
                    ${participant.name}
                </h4>

                <p>
                    Little Miss Uganda ${year}
                </p>

            </div>

        `;


        participantsGrid.appendChild(card);

    });

}



/* =========================================================
   INITIAL STATE
========================================================= */

const initialYear = years[0];

renderYear(initialYear);

renderParticipants(initialYear);


document
    .querySelector(`.year-button[data-year="${initialYear}"]`)
    ?.classList.add("active");


document
    .querySelector(`.participant-year-button[data-year="${initialYear}"]`)
    ?.classList.add("active");



/* =========================================================
   LEGACY NUMBER ANIMATION
========================================================= */

const legacyNumbers =
    document.querySelectorAll(
        ".legacy-stat strong[data-count]"
    );


const legacySection =
    document.querySelector(".legacy-section");


let legacyAnimated = false;


const legacyObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (
                entry.isIntersecting &&
                !legacyAnimated
            ) {

                legacyAnimated = true;

                legacyNumbers.forEach(number => {

                    const target =
                        Number(number.dataset.count);

                    let current = 0;

                    const duration = 1200;

                    const start =
                        performance.now();


                    function update(time) {

                        const progress =
                            Math.min(
                                (time - start) / duration,
                                1
                            );


                        current =
                            Math.floor(
                                progress * target
                            );


                        number.textContent =
                            current;


                        if (progress < 1) {

                            requestAnimationFrame(update);

                        } else {

                            number.textContent =
                                target;

                        }

                    }


                    requestAnimationFrame(update);

                });

            }

        });

    }, {
        threshold: .3
    });


if (legacySection) {

    legacyObserver.observe(legacySection);

}



/* =========================================================
   IMAGE REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".crown-card, .queen-card, .participant-card"
    );


const revealObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

                revealObserver.unobserve(
                    entry.target
                );

            }

        });

    }, {
        threshold: .08
    });


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "opacity .7s ease, transform .7s ease";

    revealObserver.observe(element);

});