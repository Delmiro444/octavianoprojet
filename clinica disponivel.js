const menuToggle = document.getElementById("menuToggle");
const closeMenu = document.getElementById("closeMenu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

function openMenu() {
sidebar.classList.add("open");
overlay.classList.add("show");
}

function closeSidebar() {
sidebar.classList.remove("open");
overlay.classList.remove("show");
}

menuToggle.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeSidebar);
overlay.addEventListener("click", closeSidebar);

document.querySelectorAll(".sidebar-nav a").forEach(link => {
link.addEventListener("click", closeSidebar);
});

/* ================= HERO DINÂMICA ================= */

const heroSlides = [
{
title: "Encontre a clínica certa <em>perto de si.</em>",
text: "Descubra clínicas, especialistas e serviços de saúde próximos da sua localização em Luanda."
},
{
title: "Cuidados de saúde <em>mais próximos.</em>",
text: "Encontre atendimento médico em Talatona, Maianga, Viana, Kilamba e outras zonas de Luanda."
},
{
title: "A sua saúde começa <em>com uma escolha.</em>",
text: "Pesquise por especialidade e encontre uma clínica que corresponda às suas necessidades."
}
];

const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function changeHero(index) {


currentSlide = index;

heroTitle.innerHTML = heroSlides[index].title;
heroText.textContent = heroSlides[index].text;

dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
});

}

dots.forEach((dot, index) => {


dot.addEventListener("click", () => {
    changeHero(index);
});


});

setInterval(() => {


currentSlide++;

if (currentSlide >= heroSlides.length) {
    currentSlide = 0;
}

changeHero(currentSlide);


}, 6000);

/* ================= TOAST ================= */

const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

function showToast(message) {


toastText.textContent = message;

toast.classList.add("show");

setTimeout(() => {
    toast.classList.remove("show");
}, 3500);


}

/* ================= LOCALIZAÇÃO ================= */

const locationButtons = [
document.getElementById("findClinics"),
document.getElementById("locationButton"),
document.getElementById("locationTop"),
document.getElementById("locationMobile"),
document.getElementById("ctaLocation")
];

function getUserLocation() {


if (!navigator.geolocation) {

    showToast(
        "O seu navegador não suporta localização."
    );

    return;
}

showToast("A obter a sua localização...");

navigator.geolocation.getCurrentPosition(

    function(position) {

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);

        document.getElementById("nearestText").textContent =
            "Localização encontrada com sucesso.";

        document.getElementById("nearestDistance").textContent =
            "Perto de si";

        showToast(
            "Localização encontrada. A mostrar clínicas próximas."
        );

        document.getElementById("clinicas")
            .scrollIntoView({
                behavior: "smooth"
            });

    },

    function(error) {

        if (error.code === 1) {

            showToast(
                "Permita o acesso à localização para continuar."
            );

        } else {

            showToast(
                "Não foi possível obter a sua localização."
            );

        }

    },

    {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
    }

);


}

locationButtons.forEach(button => {


if (button) {
    button.addEventListener("click", getUserLocation);
}


});

/* ================= PESQUISA ================= */

const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const searchButton = document.getElementById("searchButton");

const clinicCards = document.querySelectorAll(".clinic-card");
const noResults = document.getElementById("noResults");

function filterClinics() {


const search = searchInput.value
    .toLowerCase()
    .trim();

const location = locationFilter.value;

let found = 0;

clinicCards.forEach(card => {

    const name =
        card.dataset.name.toLowerCase();

    const specialty =
        card.dataset.specialty.toLowerCase();

    const cardLocation =
        card.dataset.location.toLowerCase();

    const matchesSearch =
        !search ||
        name.includes(search) ||
        specialty.includes(search);

    const matchesLocation =
        location === "all" ||
        cardLocation === location;

    if (matchesSearch && matchesLocation) {

        card.style.display = "";

        found++;

    } else {

        card.style.display = "none";

    }

});

noResults.classList.toggle(
    "show",
    found === 0
);


}

searchButton.addEventListener(
"click",
filterClinics
);

searchInput.addEventListener(
"input",
filterClinics
);

locationFilter.addEventListener(
"change",
filterClinics
);

/* ================= ESPECIALIDADES ================= */

document.querySelectorAll(".specialty-card")
.forEach(card => {


card.addEventListener("click", () => {

    const specialty =
        card.dataset.specialty;

    searchInput.value = specialty;

    locationFilter.value = "all";

    filterClinics();

    document.getElementById("clinicas")
        .scrollIntoView({
            behavior: "smooth"
        });

});


});

/* ================= CLÍNICAS ================= */

document.querySelectorAll(".clinic-button")
.forEach(button => {


button.addEventListener("click", () => {

    const card =
        button.closest(".clinic-card");

    const clinicName =
        card.dataset.name;

    showToast(
        `${clinicName} selecionada.`
    );

});

});

/* ================= NAVEGAÇÃO ================= */

document.querySelectorAll(".navbar-center a")
.forEach(link => {

link.addEventListener("click", () => {

    document.querySelectorAll(".navbar-center a")
    .forEach(item => {
        item.classList.remove("active");
    });

    link.classList.add("active");

});

});
