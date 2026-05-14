/* =========================
   ANCHOR PREMIER V3
========================= */


/* LOADER */
window.addEventListener("load", ()=>{

    const loader =
    document.getElementById(
        "loader"
    );


    if(loader){

        setTimeout(()=>{

            loader.style.display =
            "none";

        }, 1000);

    }

});




/* MOBILE MENU */
const menuBtn =
document.getElementById(
    "menuBtn"
);


const navMenu =
document.querySelector(
    "nav ul"
);


if(menuBtn && navMenu){

    menuBtn.addEventListener(
        "click",
        ()=>{

            navMenu.classList.toggle(
                "active"
            );

        }
    );

}




/* ACTIVE NAV */
const currentPage =
window.location.pathname
.split("/")
.pop();


document
.querySelectorAll("nav a")
.forEach(link=>{

    if(

        link.getAttribute("href")
        === currentPage

    ){

        link.classList.add(
            "active"
        );

    }

});




/* NAVBAR SCROLL */
window.addEventListener(
    "scroll",
    ()=>{

        const nav =
        document.getElementById(
            "navbar"
        );


        if(!nav) return;


        if(
            window.scrollY > 50
        ){

            nav.style.background =
            "rgba(11,29,54,.98)";

        }

        else{

            nav.style.background =
            "rgba(11,29,54,.95)";

        }

    }
);




/* PROPERTY MODAL */
const modal =
document.getElementById(
    "modal"
);


const modalTitle =
document.getElementById(
    "modalTitle"
);


const modalPrice =
document.getElementById(
    "modalPrice"
);


const closeModal =
document.getElementById(
    "closeModal"
);


const cards =
document.querySelectorAll(
    ".property"
);


if(
    modal &&
    closeModal
){

    cards.forEach(card=>{

        card.addEventListener(
            "click",
            ()=>{

                modal.style.display =
                "flex";


                modalTitle.innerText =
                card.querySelector(
                    "h3"
                ).innerText;


                modalPrice.innerText =
                card.querySelector(
                    ".price"
                ).innerText;

            }
        );

    });


    closeModal.addEventListener(
        "click",
        ()=>{

            modal.style.display =
            "none";

        }
    );

}




/* TESTIMONIALS */
const testimonials =
document.querySelectorAll(
    ".testimonial"
);


if(
    testimonials.length > 1
){

    let current = 0;


    setInterval(()=>{

        testimonials[
            current
        ].classList.remove(
            "active"
        );


        current =
        (current + 1) %
        testimonials.length;


        testimonials[
            current
        ].classList.add(
            "active"
        );

    }, 4000);

}




/* COUNTER ANIMATION */
const counters =
document.querySelectorAll(
    ".counter"
);


counters.forEach(counter=>{

    let count = 0;


    const target =
    Number(
        counter.innerText
    );


    const update = ()=>{

        if(
            count < target
        ){

            count +=
            Math.ceil(
                target / 60
            );


            counter.innerText =
            count;


            requestAnimationFrame(
                update
            );

        }

        else{

            counter.innerText =
            target;

        }

    };


    update();

});




/* SCROLL REVEAL */
function revealSections(){

    document
    .querySelectorAll(
        ".reveal"
    )
    .forEach(section=>{

        const top =
        section
        .getBoundingClientRect()
        .top;


        if(
            top <
            window.innerHeight - 100
        ){

            section.classList.add(
                "active"
            );

        }

    });

}


window.addEventListener(
    "load",
    revealSections
);


window.addEventListener(
    "scroll",
    revealSections
);