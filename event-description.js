/* =========================================================
   DESPOTIX 2K26
   EVENT DESCRIPTION PAGE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* =================================================
           EVENT DATA
        ================================================= */

        const events = {


            /* =============================================
               INNOVERSE
            ============================================== */

            "innoverse": {

                name:
                    "InnoVerse",

                subtitle:
                    "(Paper Presentation)",

                category:
                    "PAPER PRESENTATION",

                icon:
                    "bi-lightbulb",

                description:
                    "Present your innovative ideas, research and solutions and showcase your knowledge to the world.",

                objective:
                    "InnoVerse provides participants with a platform to present innovative ideas, research work and technology-based solutions before an audience and judges.",

                format:
                    "Paper presentation and evaluation",

                skills:
                    [
                        "Research",
                        "Innovation",
                        "Presentation skills",
                        "Communication",
                        "Technical knowledge"
                    ],

                rules:
                    [
                        "Participants must prepare their presentation according to the given guidelines.",
                        "The presentation must be original and relevant to the selected topic.",
                        "Participants must report to the venue on time.",
                        "The presentation must be completed within the allotted time.",
                        "The decision of the judges will be final."
                    ]

            },


            /* =============================================
               CODE CRIME
            ============================================== */

            "code-crime": {

                name:
                    "Code Crime",

                subtitle:
                    "(Tech Detective)",

                category:
                    "TECHNICAL",

                icon:
                    "bi-search",

                description:
                    "Investigate clues, identify the crime and use your technical skills to crack the case.",

                objective:
                    "Participants take the role of tech detectives and solve a mystery by analysing clues, identifying patterns and applying logical thinking.",

                format:
                    "Clue-based technical investigation",

                skills:
                    [
                        "Logical thinking",
                        "Problem solving",
                        "Observation",
                        "Technical analysis",
                        "Team coordination"
                    ],

                rules:
                    [
                        "Participants must report to the venue on time.",
                        "Participants must follow the instructions given by the event coordinators.",
                        "Use of unfair means is strictly prohibited.",
                        "Decisions of the event coordinators will be final.",
                        "Participants must complete the challenge within the given time."
                    ]

            },


            /* =============================================
               PROMPT WAR
            ============================================== */

            "prompt-war": {

                name:
                    "Prompt War",

                subtitle:
                    "(Using AI)",

                category:
                    "TECHNICAL",

                icon:
                    "bi-robot",

                description:
                    "Challenge your creativity, problem-solving and AI skills by crafting powerful prompts to solve real-world challenges.",

                objective:
                    "Prompt War challenges participants to use generative AI effectively by designing precise, creative and powerful prompts to achieve the best possible results.",

                format:
                    "AI prompting and problem-solving challenge",

                skills:
                    [
                        "Prompt engineering",
                        "AI knowledge",
                        "Creative thinking",
                        "Problem solving",
                        "Critical thinking"
                    ],

                rules:
                    [
                        "Participants must follow the instructions provided by the event coordinators.",
                        "Participants will be given challenges that require effective use of AI prompting.",
                        "Prompts must be created by the participant during the event.",
                        "Participants must complete each challenge within the allotted time.",
                        "Any unfair means or unauthorised assistance may result in disqualification.",
                        "The decision of the judges will be final."
                    ]

            },


            /* =============================================
               CLUERUSH
            ============================================== */

            "cluerush": {

                name:
                    "ClueRush",

                subtitle:
                    "(Treasure Hunt)",

                category:
                    "NON-TECHNICAL",

                icon:
                    "bi-compass",

                description:
                    "Follow the clues, solve the puzzles and race against time to uncover the hidden treasure.",

                objective:
                    "Participants must follow a series of clues, solve puzzles and use teamwork and observation skills to reach the final destination.",

                format:
                    "Clue-based treasure hunt",

                skills:
                    [
                        "Teamwork",
                        "Observation",
                        "Logical thinking",
                        "Quick decision making",
                        "Time management"
                    ],

                rules:
                    [
                        "Participants must follow the clues in the correct sequence.",
                        "Do not damage or disturb college property.",
                        "Teams must stay within the permitted event area.",
                        "Any form of cheating will result in disqualification.",
                        "The decision of the event coordinators will be final."
                    ]

            },


            /* =============================================
               CINEQUEST
            ============================================== */

            "cinequest": {

                name:
                    "CINEQUEST",

                subtitle:
                    "(Connection)",

                category:
                    "NON-TECHNICAL",

                icon:
                    "bi-film",

                description:
                    "Test your movie knowledge, connect the clues and discover the hidden cinematic connections.",

                objective:
                    "Participants must identify movies, actors, characters, scenes or other cinematic connections by analysing the clues provided.",

                format:
                    "Cinema-based connection challenge",

                skills:
                    [
                        "Movie knowledge",
                        "Memory",
                        "Observation",
                        "Quick thinking",
                        "Team coordination"
                    ],

                rules:
                    [
                        "Participants must follow the instructions provided by the coordinators.",
                        "Answers must be submitted within the allotted time.",
                        "Use of external assistance is not permitted.",
                        "Any dispute will be handled by the event coordinators.",
                        "The judges' decision will be final."
                    ]

            }

        };



        /* =================================================
           GET EVENT FROM URL
        ================================================= */

        const params =
            new URLSearchParams(
                window.location.search
            );


        const eventKey =
            params.get("event");


        const event =
            events[eventKey];



        /* =================================================
           HTML ELEMENTS
        ================================================= */

        const heroContent =
            document.getElementById(
                "eventHeroContent"
            );


        const eventDetails =
            document.getElementById(
                "eventDetails"
            );


        const registrationName =
            document.getElementById(
                "registrationEventName"
            );



        /* =================================================
           INVALID EVENT
        ================================================= */

        if (!event) {

            heroContent.innerHTML = `

                <div class="event-category">

                    <i class="bi bi-exclamation-circle"></i>

                    EVENT NOT FOUND

                </div>


                <h1 class="event-title">

                    Event Not Found

                </h1>


                <p class="event-short-description">

                    The event you're looking for
                    could not be found.

                </p>


                <a
                    href="index.html#events"
                    class="btn btn-neon">

                    <i class="bi bi-arrow-left"></i>

                    Back to Events

                </a>

            `;


            return;

        }



        /* =================================================
           UPDATE PAGE TITLE
        ================================================= */

        document.title =
            `${event.name} ${event.subtitle} | DESPOTIX 2K26`;



        /* =================================================
           HERO
        ================================================= */

        heroContent.innerHTML = `

            <div class="event-category">

                <i class="bi ${event.icon}"></i>

                ${event.category}

            </div>


            <h1 class="event-title">

                ${event.name}

                <span>

                    ${event.subtitle}

                </span>

            </h1>


            <p class="event-short-description">

                ${event.description}

            </p>


            <div class="event-meta-row">


                <div class="event-meta-item">

                    <i class="bi bi-calendar-event"></i>

                    September 11, 2026

                </div>


                <div class="event-meta-item">

                    <i class="bi bi-building"></i>

                    S.A Engineering College

                </div>


                <div class="event-meta-item">

                    <i class="bi bi-clock"></i>

                    Event Day

                </div>

            </div>

        `;



        /* =================================================
           REGISTRATION EVENT NAME
        ================================================= */

        if (registrationName) {

            registrationName.textContent =
                event.name;

        }



        /* =================================================
           SKILLS LIST
        ================================================= */

        const skillsHTML =
            event.skills
                .map(
                    skill =>
                        `<li>${skill}</li>`
                )
                .join("");



        /* =================================================
           RULES LIST
        ================================================= */

        const rulesHTML =
            event.rules
                .map(
                    rule =>
                        `<li>${rule}</li>`
                )
                .join("");



        /* =================================================
           EVENT DETAILS
        ================================================= */

        eventDetails.innerHTML = `


            <!-- OBJECTIVE -->

            <div class="col-md-6">

                <article class="info-card">

                    <div class="info-icon">

                        <i class="bi bi-bullseye"></i>

                    </div>

                    <h3>
                        Event Objective
                    </h3>

                    <p>

                        ${event.objective}

                    </p>

                </article>

            </div>



            <!-- FORMAT -->

            <div class="col-md-6">

                <article class="info-card">

                    <div class="info-icon">

                        <i class="bi bi-controller"></i>

                    </div>

                    <h3>
                        Event Format
                    </h3>

                    <p>

                        ${event.format}

                    </p>

                </article>

            </div>



            <!-- SKILLS -->

            <div class="col-lg-6">

                <article class="info-card">

                    <div class="info-icon">

                        <i class="bi bi-lightning-charge"></i>

                    </div>

                    <h3>
                        Skills You Need
                    </h3>

                    <ul class="event-list">

                        ${skillsHTML}

                    </ul>

                </article>

            </div>



            <!-- RULES -->

            <div class="col-lg-6">

                <article class="info-card">

                    <div class="info-icon">

                        <i class="bi bi-shield-check"></i>

                    </div>

                    <h3>
                        General Rules
                    </h3>

                    <ul class="event-list">

                        ${rulesHTML}

                    </ul>

                </article>

            </div>

        `;

    }
);