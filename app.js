const cl = console.log;

// ==== DOM ELEMENTS ====
const showModelbtn = document.getElementById("showModelbtn");
const movieModel = document.getElementById("movieModel");
const backDrop = document.getElementById("backDrop");
const movieContainer = document.getElementById("movieContainer");
const movieForm = document.getElementById("movieForm");

const closeModel = [...document.querySelectorAll(".closeModel")];

const addMovieBtn = document.getElementById("addMovieBtn");
const updateMovieBtn = document.getElementById("updateMovieBtn");

const movieTitleControl = document.getElementById("movieTitle");
const movieImgurlControl = document.getElementById("movieImgurl");
const movieDescriptionControl = document.getElementById("movieDescription");
const movieRatingControl = document.getElementById("movieRating");

// ==== MOVIE DATA ====
let moviesArr = [
    { id: 1, title: "One Battle After Another", year: 2025, rating: 4.0, image: "https://m.media-amazon.com/images/M/MV5BMzBkZmQ0NjMtNTZlMy00ZjdlLTg5ODUtYWFlNGM0YzE3MTg0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "When their evil enemy resurfaces after 16 years, a group of ex-revolutionaries reunite to rescue the daughter of one of their own." },
    { id: 2, title: "Kantara A Legend: Chapter ", year: 2025, rating: 4.5, image: "https://th.bing.com/th/id/OIP.tMNgC7RslFtEf_cBIqHP5AHaKs?w=108&h=108&c=1&bgcl=6b255e&r=0&o=7&dpr=1.3&pid=ImgRC&rm=3", description: "Set in pre-colonial coastal Karnataka, the film explores the ancient roots of the Buta Kola ritual and the lore and history explored in the first film released." },
    { id: 3, title: "The Running Man", year: 2025, rating: 4.3, image: "https://th.bing.com/th/id/OIP.8XG8CFxE2Au5_9yBg8VrkAHaK9?w=108&h=108&c=1&bgcl=fb3de1&r=0&o=7&dpr=1.3&pid=ImgRC&rm=3", description: "A man joins a game show in which contestants, allowed to go anywhere in the world, are pursued by hunters hired to kill them." },
    { id: 4, title: "Mission: Impossible - The Final Reckoning", year: 2025, rating: 3.6, image: "https://th.bing.com/th/id/OSK.El0EV-oOjjTrx6U6idTkkSYPd4sZ9joX5nJylhld1BM?w=46&h=46&c=11&rs=1&qlt=80&o=6&dpr=1.3&pid=SANGAM", description: "Hunt and the IMF pursue a dangerous AI called the Entity that's infiltrated global intelligence. With governments and a figure from his past in pursuit, Hunt races to stop it from forever changing the world.." },
    { id: 5, title: "Top Gun: Maverick", year: 2015, rating: 4.3, image: "https://th.bing.com/th/id/OSK.hqh9EHGpCEPT-yRGAGqPuqTm9hPCve02V0icpIepv2I?w=46&h=46&c=11&rs=1&qlt=80&o=6&dpr=1.3&pid=SANGAM", description: "Hunt and the IMF pursue a dangerous AI called the Entity that's infiltrated global intelligence. With governments and a figure from his past in pursuit, Hunt races to stop it from forever changing the world." },
    { id: 6, title: " Edge of Tomorrow", year: 2025, rating: 3.5, image: "https://th.bing.com/th/id/OSK.e07d9e507fb2ae1bbed293f9fb78f351?w=46&h=46&c=11&rs=1&qlt=80&o=6&dpr=1.3&pid=SANGAM", description: "A man fighting in a war against aliens must relive the same day every time he dies until he can find a way to stop their power source with the help of an elite soldier." },
    { id: 7, title: "How to Train Your Dragon", year: 2010, rating: 4.5, image: "https://th.bing.com/th/id/ODL.aa7baf2fff28f3bb227482755d6bd717?w=135&h=201&c=10&rs=1&qlt=90&o=6&dpr=1.3&pid=algoBlockDebug", description: "As an ancient threat endangers both Vikings and dragons alike on the isle of Berk, the friendship between Hiccup, an inventive Viking, and Toothless, a Night Fury dragon, becomes the key to both species forging a new future together." },
    { id: 8, title: "Afterburn", year: 2025, rating: 2.4, image: "https://th.bing.com/th/id/OIP.uRqb61SOeIwQhpIDLJuUaQAAAA?w=108&h=108&c=1&bgcl=d68fb1&r=0&o=7&dpr=1.3&pid=ImgRC&rm=3", description: "After a massive solar flare destroys the Earth's eastern hemisphere, an emboldened treasure hunter for hire adventures to Europe to uncover the coveted Mona Lisa, only to learn the world needs a hero more than it needs a painting." }
];


if (localStorage.getItem("moviesArr")) {
    moviesArr = JSON.parse(localStorage.getItem("moviesArr"));
}

const uuid = () => {
    return String("xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx").replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
};

const setBadgeClass = (rating) => {
    if (rating >= 4.5) return "badge-success";
    if (rating >= 3.5) return "badge-warning";
    return "badge-danger";
};

// ==== CREATE MOVIE CARDS ====
const createMovieCards = (arr) => {
    let result = "";
    arr.forEach((movie) => {
        result += `
        <div class="col-md-3 col-sm-6" id="${movie.id}">
            <div class="card movieCard text-white">
                <div class="card-header bg-dark text-white text-center">
                    <div class="row">
                        <div class="col-10">
                            <h2 class="m-0">${movie.title}</h2>
                        </div>
                        <div class="col-2 d-flex justify-content-start align-items-center">
                            <span class="badge ${setBadgeClass(movie.rating)}">${movie.rating}</span>
                        </div>
                    </div>
                </div>
                <div class="card-body p-0">
                    <figure>
                        <img src="${movie.image}" alt="${movie.title}" title="${movie.title}" class="img-fluid">
                        <figcaption>
                            <h5>${movie.title}</h5>
                            <p>${movie.description}</p>
                        </figcaption>
                    </figure>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-warning" onclick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="onRemove(this)">Remove</button>
                </div>
            </div>
        </div>`;
    });
    movieContainer.innerHTML = result;
};

createMovieCards(moviesArr);

// ==== ADD MOVIE ====
const onMovieAdd = (eve) => {
    eve.preventDefault();

    const movieObj = {
        id: uuid(),
        title: movieTitleControl.value,
        image: movieImgurlControl.value,
        description: movieDescriptionControl.value,
        rating: parseFloat(movieRatingControl.value)
    };

    moviesArr.unshift(movieObj);
    localStorage.setItem("moviesArr", JSON.stringify(moviesArr));
    createMovieCards(moviesArr);


    movieForm.reset();
    addMovieBtn.classList.remove("d-none");
    updateMovieBtn.classList.add("d-none");
    onModelToggle();

    Swal.fire("Added!", "New Movie added successfully!", "success");
};

// ==== REMOVE MOVIE ====
const onRemove = (ele) => {
    Swal.fire({
        title: "Are you sure?",
        text: "You want to remove this movie?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#28a745",
        cancelButtonColor: "#dc3545",
        confirmButtonText: "Yes, remove it!"
    }).then((result) => {
        if (result.isConfirmed) {
            const REMOVE_ID = ele.closest(".col-md-3").id;
            const index = moviesArr.findIndex((m) => m.id == REMOVE_ID);
            if (index > -1) {
                moviesArr.splice(index, 1);
                localStorage.setItem("moviesArr", JSON.stringify(moviesArr));
                ele.closest(".col-md-3").remove();

                Swal.fire("Deleted!", "Movie has been removed successfully.", "success");
            }
        }
    });
};

// ==== EDIT MOVIE ====
const onEdit = (ele) => {
    const EDIT_ID = ele.closest(".col-md-3").id;
    localStorage.setItem("EDIT_ID", EDIT_ID);

    const EDIT_OBJ = moviesArr.find((movie) => movie.id == EDIT_ID);

    movieTitleControl.value = EDIT_OBJ.title;
    movieImgurlControl.value = EDIT_OBJ.image;
    movieDescriptionControl.value = EDIT_OBJ.description;
    movieRatingControl.value = EDIT_OBJ.rating;

    onModelToggle();
    addMovieBtn.classList.remove("d-none");
    updateMovieBtn.classList.add("d-none");
};

// ==== UPDATE MOVIE ====
const onMovieUpdate = () => {
    const editID = localStorage.getItem("EDIT_ID");
    ///localStorage.removeItem("EDIT_ID");
    movieForm.reset();

    const UPDATED_OBJ = {
        id: editID,
        title: movieTitleControl.value,
        image: movieImgurlControl.value,
        description: movieDescriptionControl.value,
        rating: parseFloat(movieRatingControl.value)
    };

    const index = moviesArr.findIndex(m => m.id == editID);
    moviesArr[index] = UPDATED_OBJ;
    localStorage.setItem("moviesArr", JSON.stringify(moviesArr))
    // Update specific card
    const card = document.getElementById(editID);

    card.innerHTML = `
            <div class="card movieCard text-white">
                <div class="card-header bg-dark text-white text-center">
                    <div class="row">
                        <div class="col-10">
                            <h2 class="m-0">${UPDATED_OBJ.title}</h2>
                        </div>
                        <div class="col-2 d-flex justify-content-start align-items-center">
                            <span class="badge ${setBadgeClass(UPDATED_OBJ.rating)}">${UPDATED_OBJ.rating}</span>
                        </div>
                    </div>
                </div>
                <div class="card-body p-0">
                    <figure>
                        <img src="${UPDATED_OBJ.image}" alt="${UPDATED_OBJ.title}" title="${UPDATED_OBJ.title}" class="img-fluid">
                        <figcaption>
                            <h5>${UPDATED_OBJ.title}</h5>
                            <p>${UPDATED_OBJ.description}</p>
                        </figcaption>
                    </figure>
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-warning" onclick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="onRemove(this)">Remove</button>
                </div>
            </div>
        `;



    movieForm.reset();
    addMovieBtn.classList.remove("d-none");
    updateMovieBtn.classList.add("d-none");


    Swal.fire({
        title: "Updated!",
        text: "Movie details updated successfully!",
        icon: "success",
        timer: 2000,
        confirmButtonColor: "#212529",
    });

}



// ==== MODAL TOGGLE ====
function onModelToggle() {
    movieModel.classList.toggle("active");
    backDrop.classList.toggle("active");
}

// ==== EVENT LISTENERS ====
closeModel.forEach((btn) => btn.addEventListener("click", onModelToggle));
showModelbtn.addEventListener("click", onModelToggle);

movieForm.addEventListener("submit", onMovieAdd);
updateMovieBtn.addEventListener("click", onMovieUpdate);




