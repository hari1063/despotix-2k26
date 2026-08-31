document.addEventListener("DOMContentLoaded", () => {

    /*
    ==========================================
    DESPOTIX 2K26 COUNTDOWN
    ==========================================
    Event starts:
    September 11, 2026
    09:00 AM IST
    */

    const eventDate =
        new Date(
            "2026-09-11T09:00:00+05:30"
        ).getTime();


    const daysElement =
        document.getElementById("days");

    const hoursElement =
        document.getElementById("hours");

    const minutesElement =
        document.getElementById("minutes");

    const secondsElement =
        document.getElementById("seconds");


    function pad(number) {

        return String(number)
            .padStart(2, "0");

    }


    function updateCountdown() {

        const now =
            Date.now();

        const distance =
            eventDate - now;


        /*
        Event has started
        */

        if (distance <= 0) {

            daysElement.textContent = "00";

            hoursElement.textContent = "00";

            minutesElement.textContent = "00";

            secondsElement.textContent = "00";

            return;

        }


        const days =
            Math.floor(
                distance /
                (1000 * 60 * 60 * 24)
            );


        const hours =
            Math.floor(
                (distance /
                    (1000 * 60 * 60))
                % 24
            );


        const minutes =
            Math.floor(
                (distance /
                    (1000 * 60))
                % 60
            );


        const seconds =
            Math.floor(
                (distance /
                    1000)
                % 60
            );


        daysElement.textContent =
            pad(days);

        hoursElement.textContent =
            pad(hours);

        minutesElement.textContent =
            pad(minutes);

        secondsElement.textContent =
            pad(seconds);

    }


    updateCountdown();


    setInterval(
        updateCountdown,
        1000
    );



    /*
    ==========================================
    NAVBAR
    ==========================================
    */

    const navbar =
        document.getElementById(
            "mainNav"
        );


    const backToTop =
        document.getElementById(
            "backToTop"
        );


    function handleScroll() {

        /*
        Navbar background
        */

        if (window.scrollY > 40) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }


        /*
        Back to top button
        */

        if (window.scrollY > 500) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }


    window.addEventListener(
        "scroll",
        handleScroll,
        {
            passive: true
        }
    );


    handleScroll();



    /*
    ==========================================
    MOBILE MENU
    ==========================================
    */

    const navLinks =
        document.querySelectorAll(
            ".nav-link"
        );


    const navMenu =
        document.getElementById(
            "navMenu"
        );


    navLinks.forEach(
        (link) => {

            link.addEventListener(
                "click",
                () => {

                    if (
                        window.innerWidth < 992 &&
                        navMenu.classList.contains(
                            "show"
                        )
                    ) {

                        const collapse =
                            bootstrap.Collapse
                            .getInstance(
                                navMenu
                            );


                        if (collapse) {

                            collapse.hide();

                        }

                    }

                }
            );

        }
    );



    /*
    ==========================================
    ACTIVE NAVIGATION
    ==========================================
    */

    const sections =
        document.querySelectorAll(
            "main section[id]"
        );


    const sectionObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            navLinks.forEach(
                                (link) => {

                                    link.classList
                                        .remove(
                                            "active"
                                        );

                                }
                            );


                            const activeLink =
                                document.querySelector(
                                    `.nav-link[href="#${entry.target.id}"]`
                                );


                            if (activeLink) {

                                activeLink.classList
                                    .add(
                                        "active"
                                    );

                            }

                        }

                    }
                );

            },
            {
                rootMargin:
                    "-35% 0px -55% 0px",

                threshold: 0
            }
        );


    sections.forEach(
        (section) => {

            sectionObserver.observe(
                section
            );

        }
    );



    /*
    ==========================================
    SCROLL REVEAL ANIMATIONS
    ==========================================
    */

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add(
                                    "visible"
                                );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    const revealElements =
        document.querySelectorAll(
            ".reveal"
        );


    revealElements.forEach(
        (element, index) => {

            element.style.transitionDelay =
                `${Math.min(
                    index * 45,
                    300
                )}ms`;


            revealObserver.observe(
                element
            );

        }
    );



    /*
    ==========================================
    BACK TO TOP
    ==========================================
    */

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,

                behavior: "smooth"
            });

        }
    );

});