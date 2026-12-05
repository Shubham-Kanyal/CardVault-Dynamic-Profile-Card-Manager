// ------------------------------1. ADD CARD FUNCTIONALITY------------------------------
let create_card_form = document.querySelector("#create-card-form");
let addnewcards_btn = document.querySelector("#addnewcards-btn");
let createcard_btn = document.querySelector("#createcard-btn");
let cancel_create_card_btn = document.querySelector("#cancel-create-card-btn");
let cancel_edit_card_btn = document.querySelector("#cancel-edit-card-btn");
let close_form_btn = document.querySelector("#close-form-btn");
let close_edit_form_btn = document.querySelector("#close-edit-form-btn");

let cards = JSON.parse(localStorage.getItem("cards")) || [];
let current_card_index = null;

// The actual frontend for the "card" element
let cards_section = document.querySelector(".cards-section");

function add_card() {
    // Only creates a new "CARD" object, and not its frontend
    // Frontend for the cards is handled inside "create_card()" function
    
    // 1. Prevent "create-card-form" FORM submission to retrieve the values entered by the user
    create_card_form.addEventListener("submit", function(dets) {
        dets.preventDefault();
        
        let pfp_val = document.querySelector("#pfp-url-input").value;
        let name_val = document.querySelector("#name-input").value;
        let role_val = document.querySelector("#role-input").value;
        let bio_val = document.querySelector("#bio-input").value;
        let skills_val = document.querySelector("#skills-input").value;

        console.log("CREATE CARD Details-");
        console.log(`PFP URL: ${pfp_val}`);
        console.log(`Name: ${name_val}`);
        console.log(`Role: ${role_val}`);
        console.log(`Bio: ${bio_val}`);
        console.log(`skills: ${skills_val}`);
        
        let card_obj = {
            pfp: pfp_val,
            name: name_val,
            role: role_val,
            bio: bio_val,
            skills: skills_val
        };
        cards.push(card_obj);
        console.log("Cards: ", cards);
        
        // localStorage persistence
        localStorage.setItem("cards", JSON.stringify(cards));
        
        // For creating the DOM
        create_card(card_obj, true);
    });
}

function create_card(card_obj, showToaster = false) {    
    // The actual HTML Card Element to store each card details
    let card = document.createElement("div");
    card.classList.add("card");
    
    let card_dets = document.createElement("div");
    card_dets.classList.add("card-dets");
    
    let card_pfp = document.createElement("img");
    card_pfp.classList.add("card-pfp");
    // card_pfp.setAttribute("src", card_obj.pfp);
    const default_pfp =
    "https://raw.githubusercontent.com/Shubham-Kanyal/CardVault-Dynamic-Profile-Card-Manager/refs/heads/Assets/Assets/Placeholder%20person.png";

    card_pfp.src = card_obj.pfp;

    card_pfp.onerror = function () {
        card_pfp.src = default_pfp;
    };


    
    let card_person = document.createElement("h1");
    card_person.classList.add("card-person");
    card_person.textContent = card_obj.name;
    
    let card_role = document.createElement("h1");
    card_role.classList.add("card-role");
    card_role.textContent = card_obj.role;
    
    let card_bio = document.createElement("h1");
    card_bio.classList.add("card-bio");
    card_bio.textContent = card_obj.bio;
    
    card_dets.append(card_pfp, card_person, card_role, card_bio);
    
    // Card skills
    let card_skills = document.createElement("h1");
    card_skills.classList.add("card-skills");
    
    card_obj.skills.split(",").forEach(function(skill) {
        let card_skill = document.createElement("h1");
        
        card_skill.classList.add("card-skill");
        card_skill.textContent = skill.trim();
        
        card_skills.append(card_skill);
    });

    // Dynamic Card Widgets
    let card_widgets = document.createElement("div");
    card_widgets.classList.add("card-widgets");
    
    let edit_card_btn = document.createElement("button");
    edit_card_btn.classList.add("edit-card-btn");
    let edit_card_btn_span = document.createElement("span");
    edit_card_btn_span.classList.add("material-symbols-outlined");
    edit_card_btn_span.textContent = "edit";
    edit_card_btn.append(edit_card_btn_span);
    
    let copy_card_btn = document.createElement("button");
    copy_card_btn.classList.add("copy-card-btn");
    let copy_card_btn_span = document.createElement("span");
    copy_card_btn_span.classList.add("material-symbols-outlined");
    copy_card_btn_span.textContent = "content_copy";
    copy_card_btn.append(copy_card_btn_span);
    
    let share_card_btn = document.createElement("button");
    share_card_btn.classList.add("share-card-btn");
    let share_card_btn_span = document.createElement("span");
    share_card_btn_span.classList.add("material-symbols-outlined");
    share_card_btn_span.textContent = "share";
    share_card_btn.append(share_card_btn_span);
    
    let fav_card_btn = document.createElement("button");
    fav_card_btn.classList.add("fav-card-btn");
    let fav_card_btn_span = document.createElement("span");
    fav_card_btn_span.classList.add("material-symbols-outlined");
    fav_card_btn_span.textContent = "favorite";
    fav_card_btn.append(fav_card_btn_span);
    
    let pin_card_btn = document.createElement("button");
    pin_card_btn.classList.add("pin-card-btn");
    let pin_card_btn_span = document.createElement("span");
    pin_card_btn_span.classList.add("material-symbols-outlined");
    pin_card_btn_span.textContent = "keep";
    pin_card_btn.append(pin_card_btn_span);
    
    let del_card_btn = document.createElement("button");
    del_card_btn.classList.add("del-card-btn");
    let del_card_btn_span = document.createElement("span");
    del_card_btn_span.classList.add("material-symbols-outlined");
    del_card_btn_span.textContent = "delete";
    del_card_btn.append(del_card_btn_span);
    
    card_widgets.append(edit_card_btn, copy_card_btn, share_card_btn, fav_card_btn, pin_card_btn, del_card_btn);
    card.append(card_dets, card_skills, card_widgets);
    
    cards_section.append(card);

    if (showToaster) {
        let create_card_toaster_msg = document.querySelector(".create-card-toaster-msg");
        create_card_toaster_msg.style.display = "flex";

        setTimeout(function() {
            create_card_toaster_msg.style.display = "none";
        }, 3000);
    }
    create_card_form.setAttribute('style', 'display: none');
}

function load_cards() {
    if (!cards_section) return;

    let saved_cards = JSON.parse(localStorage.getItem("cards")) || [];
    saved_cards.forEach(function(card_obj) {
        create_card(card_obj);
    });
}

if (addnewcards_btn) {
    addnewcards_btn.addEventListener('click', function() {
        create_card_form.setAttribute("style", "display: flex");
        add_card();
    });
}

if (createcard_btn) {
    createcard_btn.addEventListener('click', function() {
        create_card_form.setAttribute("style", "display: flex");
        add_card();
    });
}

load_cards();

if (cancel_create_card_btn) {
    cancel_create_card_btn.addEventListener("click", function() {
        create_card_form.setAttribute("style", "display: none");
    });
}

if (cancel_edit_card_btn) {
    cancel_edit_card_btn.addEventListener("click", function() {
        edit_card_form.setAttribute("style", "display: none");
    });
    
    close_form_btn.addEventListener("click", function() {
        create_card_form.setAttribute("style", "display: none");
    });
}

if (close_edit_form_btn) {
    close_edit_form_btn.addEventListener("click", function() {
        edit_card_form.setAttribute("style", "display: none");
    });
}

// -------------------------------------------------------------------------------------
// ------------------------------2. EDIT CARD FUNCTIONALITY-----------------------------
let edit_card_btn = document.querySelector(".edit-card-btn");
let edit_card_form = document.querySelector("#edit-card-form");

function edit_card(button) {    
    let card_to_edit = button.closest(".card");
    console.log("card to edit: ", card_to_edit);
    
    // Array to store HTML elemnts of all cards
    let all_cards = document.querySelectorAll(".card");
    let card_index = Array.from(all_cards).indexOf(card_to_edit);
    
    current_card_index = card_index;
    let current_card_obj = cards[current_card_index];
    
    console.log("All cards: ", all_cards);
    console.log(`Current card index: ${current_card_index + 1}`);
    console.log("Current card: ", current_card_obj);
    
    // 1. Prevent "edit-card-form" FORM submission to retrieve the values entered by the user
    edit_card_form.addEventListener("submit", function(dets) {
        dets.preventDefault();
        
        let edit_pfp_val = document.querySelector("#edit-pfp-url-input").value;
        let edit_name_val = document.querySelector("#edit-name-input").value;
        let edit_role_val = document.querySelector("#edit-role-input").value;
        let edit_bio_val = document.querySelector("#edit-bio-input").value;
        let edit_skills_val = document.querySelector("#edit-skills-input").value.split(',');
        
        let current_card =  all_cards[current_card_index];
        // let current_card_skills = current_card.querySelector(".card-skills");
        
        console.log("EDIT CARD Details-");
        console.log(`Updated PFP URL: ${edit_pfp_val}`);
        console.log(`Updated Name: ${edit_name_val}`);
        console.log(`Updated Role: ${edit_role_val}`);
        console.log(`Updated Bio: ${edit_bio_val}`);
        console.log(`Updated skills: ${edit_skills_val}`);
        console.dir(edit_skills_val);
        console.log(typeof(edit_skills_val));
        
        current_card_obj.pfp = edit_pfp_val;
        current_card_obj.name = edit_name_val;
        current_card_obj.role = edit_role_val;
        current_card_obj.bio = edit_bio_val;
        // current_card_obj.skills = edit_skills_val;
        
        console.log("Current card object[AFTER EDITING]: ", current_card_obj);
        
        // HTML element of the current card
        // let current_card = all_cards[current_card_index];
        // current_card.setAttribute('style', 'background: red');
        
        current_card.querySelector(".card-pfp").src = edit_pfp_val;
        current_card.querySelector(".card-person").textContent = edit_name_val;
        current_card.querySelector(".card-role").textContent = edit_role_val;
        current_card.querySelector(".card-bio").textContent = edit_bio_val;
        // current_card.querySelector(".card-skills").textContent = edit_skills_val;
        
        // Update skills
        let current_card_skills = current_card.querySelector(".card-skills");
        
        // Remove old skills
        current_card_skills.textContent = "";
        
        // Create new skill elements
        edit_skills_val.forEach(function(skill) {
            let card_skill = document.createElement("h1");
            card_skill.classList.add("card-skill");
            card_skill.textContent = skill.trim();
            current_card_skills.append(card_skill);
        });
        
        // Since the project expects SKILLS to be a string, it gets converted back to STRING from an ARRAY(localStorage should work now)
        current_card_obj.skills = edit_skills_val.join(',');
        localStorage.setItem("cards", JSON.stringify(cards));
        edit_card_form.setAttribute("style", "display: none");
    });
    console.log("typeof(cards): ", typeof(cards));
}


/* 'EVENT DELEGATION'— Since the "edit-card-btn" are dynamically created inside each card, we cannot just use normal 
'addEventListener' to edit_card_btn. Hence, EVENT DELEGATION is used to find the nearest 'edit-card-btn' inside cards_section */
if (cards_section) {
    cards_section.addEventListener("click", function(event) {
        // EVENT DELAGATION
        let edit_btn = event.target.closest(".edit-card-btn");
        
        if (edit_btn) {
            edit_card(edit_btn);
            edit_card_form.setAttribute("style", "display: flex");
        }
        // event.target.closest(".edit-card-btn").addEventListener("click", function() {
    });
}

    
// -------------------------------------------------------------------------------------
// ------------------------------3. COPY CARD FUNCTIONALITY-----------------------------
let copy_card_btn = document.querySelector(".copy-card-btn");

function copy_card(button) {
    let card_to_copy = button.closest(".card");
    
    console.log("Card to copy: ", card_to_copy);
    
    // Array to store HTML elemnts of all cards
    let all_cards = document.querySelectorAll(".card");
    let card_index = Array.from(all_cards).indexOf(card_to_copy);
    
    current_card_index = card_index;
    console.log("Card index: ", current_card_index);
    let current_card_obj = cards[current_card_index];
    let current_card =  all_cards[current_card_index];
    let copied_card_obj = {...current_card_obj};
    
    console.log("Card to be copied: ", current_card_obj);
    console.log("Card to be copied: ", current_card);
    
    // Create the HTML element for the COPIED CARD(CARD COPY)
    let copied_card = current_card.cloneNode(true);
    console.log("Copied card element: ", copied_card);
    
    cards.push(copied_card_obj);
    cards_section.append(copied_card);
    localStorage.setItem('cards', JSON.stringify(cards));

    let copy_card_toaster_msg = document.querySelector(".copy-card-toaster-msg");
    copy_card_toaster_msg.style.display = "flex";

    setTimeout(function() {
        copy_card_toaster_msg.style.display = "none";
    }, 3000);
}

if (cards_section) {
    cards_section.addEventListener("click", function(event) {
        // EVENT DELAGATION
        let copy_btn = event.target.closest(".copy-card-btn");
        
        if (copy_btn) {
            copy_card(copy_btn);
        }
    });
}

// -------------------------------------------------------------------------------------
// ------------------------------4. SHARE CARD FUNCTIONALITY----------------------------
let share_card_btn = document.querySelector(".share-card-btn");

function share_card(button) {
    let card_to_share = button.closest(".card");
    
    console.log("Card to share: ", card_to_share);
    
    // Array to store HTML elemnts of all cards
    let all_cards = document.querySelectorAll(".card");
    let card_index = Array.from(all_cards).indexOf(card_to_share);
    
    current_card_index = card_index;
    console.log("Card index: ", current_card_index);
    let current_card_obj = cards[current_card_index];
    let current_card =  all_cards[current_card_index];

    console.log("Card to be shared: ", current_card_obj);
    console.log("Card to be shared: ", current_card);
    
    // localStorage.setItem('cards', JSON.stringify(cards));
    let share_card_window_url = "card-vault_share-card.html"
    let new_window = window.open(share_card_window_url, '_blank');

    new_window.addEventListener("load", function() {
        let card_clone = current_card.cloneNode(true);
        new_window.document.body.appendChild(card_clone);
    });
    // new_window;
}

if (cards_section) {
    cards_section.addEventListener("click", function(event) {
        // EVENT DELAGATION
        let share_btn = event.target.closest(".share-card-btn");
        
        if (share_btn) {
            share_card(share_btn);
        }
    });
}
// -------------------------------------------------------------------------------------
// ------------------------------5. FAV CARD FUNCTIONALITY------------------------------
let fav_card_btn = document.querySelector(".fav-card-btn");
let fav_cards_section = document.querySelector(".fav-cards-section");
let fav_cards = JSON.parse(localStorage.getItem("fav_cards")) || [];
let fav_cards_count = document.querySelector("#fav-cards-count span");

let fav_card_stat = document.querySelector('.fav-card-stat');

if (fav_cards_count) {
    fav_cards_count.textContent = fav_cards.length;
    // fav_card_stat.textContent = fav_cards.length;
}

if (fav_card_stat) {
    fav_card_stat.textContent = fav_cards.length;
}

function fav_card(button) {
    let card_to_fav = button.closest(".card");
    
    console.log("Card to Favorite: ", card_to_fav);
    
    // Array to store HTML elemnts of all cards
    let all_cards = document.querySelectorAll(".card");
    let card_index = Array.from(all_cards).indexOf(card_to_fav);
    
    current_card_index = card_index;
    console.log("Card index: ", current_card_index);
    let current_card_obj = cards[current_card_index];
    let current_card =  all_cards[current_card_index];
    let fav_card_obj = {...current_card_obj};
    
    console.log("Card to Favorite: ", fav_card_obj);
    console.log("Card to Favorite: ", card_to_fav);

    fav_cards.push(fav_card_obj);
    // pinned_cards_section.appendChild(pin_card);
    // Save the "pinned_cards" array object into localStorage-which can be accessed across multiple pages
    localStorage.setItem('fav_cards', JSON.stringify(fav_cards));

    console.log(localStorage.getItem("fav_cards"));

    let fav_card_toaster_msg = document.querySelector(".fav-card-toaster-msg");
    fav_card_toaster_msg.style.display = "flex";

    setTimeout(function() {
        fav_card_toaster_msg.style.display = "none";
    }, 3000);

    if (fav_cards_count) {
        fav_cards_count.textContent = fav_cards.length
    };
}

function create_fav_card(fav_card_obj) {
    let card = document.createElement("div");
    card.classList.add("card");
    
    let card_dets = document.createElement("div");
    card_dets.classList.add("card-dets");
    
    let card_pfp = document.createElement("img");
    card_pfp.classList.add("card-pfp");
    // card_pfp.setAttribute("src", card_obj.pfp);
    const default_pfp =
    "https://raw.githubusercontent.com/Shubham-Kanyal/CardVault-Dynamic-Profile-Card-Manager/refs/heads/Assets/Assets/Placeholder%20person.png";

    card_pfp.src = fav_card_obj.pfp;

    card_pfp.onerror = function () {
        card_pfp.src = default_pfp;
    };
    
    let card_person = document.createElement("h1");
    card_person.classList.add("card-person");
    card_person.textContent = fav_card_obj.name;
    
    let card_role = document.createElement("h1");
    card_role.classList.add("card-role");
    card_role.textContent = fav_card_obj.role;
    
    let card_bio = document.createElement("h1");
    card_bio.classList.add("card-bio");
    card_bio.textContent = fav_card_obj.bio;
    
    card_dets.append(card_pfp, card_person, card_role, card_bio);
    
    // Card skills
    let card_skills = document.createElement("h1");
    card_skills.classList.add("card-skills");
    
    fav_card_obj.skills.split(",").forEach(function(skill) {
        let card_skill = document.createElement("h1");
        
        card_skill.classList.add("card-skill");
        card_skill.textContent = skill.trim();
        
        card_skills.append(card_skill);
    });

    // Dynamic Card Widgets
    let card_widgets = document.createElement("div");
    card_widgets.classList.add("card-widgets");
    
    let edit_card_btn = document.createElement("button");
    edit_card_btn.classList.add("edit-card-btn");
    let edit_card_btn_span = document.createElement("span");
    edit_card_btn_span.classList.add("material-symbols-outlined");
    edit_card_btn_span.textContent = "edit";
    edit_card_btn.append(edit_card_btn_span);
    
    let copy_card_btn = document.createElement("button");
    copy_card_btn.classList.add("copy-card-btn");
    let copy_card_btn_span = document.createElement("span");
    copy_card_btn_span.classList.add("material-symbols-outlined");
    copy_card_btn_span.textContent = "content_copy";
    copy_card_btn.append(copy_card_btn_span);
    
    let share_card_btn = document.createElement("button");
    share_card_btn.classList.add("share-card-btn");
    let share_card_btn_span = document.createElement("span");
    share_card_btn_span.classList.add("material-symbols-outlined");
    share_card_btn_span.textContent = "share";
    share_card_btn.append(share_card_btn_span);
    
    let fav_card_btn = document.createElement("button");
    fav_card_btn.classList.add("fav-card-btn");
    let fav_card_btn_span = document.createElement("span");
    fav_card_btn_span.classList.add("material-symbols-outlined");
    fav_card_btn_span.textContent = "favorite";
    fav_card_btn.append(fav_card_btn_span);
    
    let pin_card_btn = document.createElement("button");
    pin_card_btn.classList.add("pin-card-btn");
    let pin_card_btn_span = document.createElement("span");
    pin_card_btn_span.classList.add("material-symbols-outlined");
    pin_card_btn_span.textContent = "keep";
    pin_card_btn.append(pin_card_btn_span);
    
    let del_card_btn = document.createElement("button");
    del_card_btn.classList.add("del-card-btn");
    let del_card_btn_span = document.createElement("span");
    del_card_btn_span.classList.add("material-symbols-outlined");
    del_card_btn_span.textContent = "delete";
    del_card_btn.append(del_card_btn_span);
    
    card_widgets.append(edit_card_btn, copy_card_btn, share_card_btn, fav_card_btn, pin_card_btn, del_card_btn);
    card.append(card_dets, card_skills, card_widgets);

    fav_cards_section.append(card);
}

function load_fav_cards() {

    // Do nothing on pages without the pinned-cards section
    if (!fav_cards_section) return;

    let saved_fav_cards = JSON.parse(localStorage.getItem("fav_cards")) || [];

    /* 
    function load_cards() {
    let saved_cards = JSON.parse(localStorage.getItem("cards")) || [];
    saved_cards.forEach(function(card_obj) {
        create_card(card_obj);      // Perform the HTML CARD CREATION fn for each "cards" array's object("card_obj")
    });
}
     */
    saved_fav_cards.forEach(function(fav_card_obj) {
        create_fav_card(fav_card_obj);
    });
}

load_fav_cards();

if (cards_section) {
    cards_section.addEventListener("click", function(event) {
        // EVENT DELAGATION
        let fav_btn = event.target.closest(".fav-card-btn");
        
        if (fav_btn) {
            fav_card(fav_btn);
        }
    });
}



// -------------------------------------------------------------------------------------
// ------------------------------6. PIN CARD FUNCTIONALITY------------------------------
let pin_card_btn = document.querySelector(".pin-card-btn");
let pinned_cards_section = document.querySelector(".pinned-cards-section");
let pinned_cards = JSON.parse(localStorage.getItem("pinned_cards")) || [];
let pinned_cards_count = document.querySelector("#pinned-cards-count span");
let pin_card_stat = document.querySelector('.pin-card-stat');
if (pin_card_stat) {
    pin_card_stat.textContent = pinned_cards.length;
}

if (pinned_cards_count) {
    pinned_cards_count.textContent = pinned_cards.length;
}

function pin_card(button) {
    let card_to_pin = button.closest(".card");
    
    console.log("Card to Pin: ", card_to_pin);
    
    // Array to store HTML elemnts of all cards
    let all_cards = document.querySelectorAll(".card");
    let card_index = Array.from(all_cards).indexOf(card_to_pin);
    
    current_card_index = card_index;
    console.log("Card index: ", current_card_index);
    let current_card_obj = cards[current_card_index];
    let current_card =  all_cards[current_card_index];
    let pin_card_obj = {...current_card_obj};
    
    console.log("Card to be Pinned: ", pin_card_obj);
    console.log("Card to be Pinned: ", card_to_pin);

    pinned_cards.push(pin_card_obj);
    // pinned_cards_section.appendChild(pin_card);
    // Save the "pinned_cards" array object into localStorage-which can be accessed across multiple pages
    localStorage.setItem('pinned_cards', JSON.stringify(pinned_cards));

    console.log(localStorage.getItem("pinned_cards"));

    let pin_card_toaster_msg = document.querySelector(".pin-card-toaster-msg");
    pin_card_toaster_msg.style.display = "flex";

    setTimeout(function() {
        pin_card_toaster_msg.style.display = "none";
    }, 3000);

    if (pinned_cards_count) {
        pinned_cards_count.textContent = pinned_cards.length
    };
}

function create_pin_card(pin_card_obj) {
    let card = document.createElement("div");
    card.classList.add("card");
    
    let card_dets = document.createElement("div");
    card_dets.classList.add("card-dets");
    
    let card_pfp = document.createElement("img");
    card_pfp.classList.add("card-pfp");
    // card_pfp.setAttribute("src", card_obj.pfp);
    const default_pfp =
    "https://raw.githubusercontent.com/Shubham-Kanyal/CardVault-Dynamic-Profile-Card-Manager/refs/heads/Assets/Assets/Placeholder%20person.png";

    card_pfp.src = pin_card_obj.pfp;

    card_pfp.onerror = function () {
        card_pfp.src = default_pfp;
    };
    
    let card_person = document.createElement("h1");
    card_person.classList.add("card-person");
    card_person.textContent = pin_card_obj.name;
    
    let card_role = document.createElement("h1");
    card_role.classList.add("card-role");
    card_role.textContent = pin_card_obj.role;
    
    let card_bio = document.createElement("h1");
    card_bio.classList.add("card-bio");
    card_bio.textContent = pin_card_obj.bio;
    
    card_dets.append(card_pfp, card_person, card_role, card_bio);
    
    // Card skills
    let card_skills = document.createElement("h1");
    card_skills.classList.add("card-skills");
    
    pin_card_obj.skills.split(",").forEach(function(skill) {
        let card_skill = document.createElement("h1");
        
        card_skill.classList.add("card-skill");
        card_skill.textContent = skill.trim();
        
        card_skills.append(card_skill);
    });

    // Dynamic Card Widgets
    let card_widgets = document.createElement("div");
    card_widgets.classList.add("card-widgets");
    
    let edit_card_btn = document.createElement("button");
    edit_card_btn.classList.add("edit-card-btn");
    let edit_card_btn_span = document.createElement("span");
    edit_card_btn_span.classList.add("material-symbols-outlined");
    edit_card_btn_span.textContent = "edit";
    edit_card_btn.append(edit_card_btn_span);
    
    let copy_card_btn = document.createElement("button");
    copy_card_btn.classList.add("copy-card-btn");
    let copy_card_btn_span = document.createElement("span");
    copy_card_btn_span.classList.add("material-symbols-outlined");
    copy_card_btn_span.textContent = "content_copy";
    copy_card_btn.append(copy_card_btn_span);
    
    let share_card_btn = document.createElement("button");
    share_card_btn.classList.add("share-card-btn");
    let share_card_btn_span = document.createElement("span");
    share_card_btn_span.classList.add("material-symbols-outlined");
    share_card_btn_span.textContent = "share";
    share_card_btn.append(share_card_btn_span);
    
    let fav_card_btn = document.createElement("button");
    fav_card_btn.classList.add("fav-card-btn");
    let fav_card_btn_span = document.createElement("span");
    fav_card_btn_span.classList.add("material-symbols-outlined");
    fav_card_btn_span.textContent = "favorite";
    fav_card_btn.append(fav_card_btn_span);
    
    let pin_card_btn = document.createElement("button");
    pin_card_btn.classList.add("pin-card-btn");
    let pin_card_btn_span = document.createElement("span");
    pin_card_btn_span.classList.add("material-symbols-outlined");
    pin_card_btn_span.textContent = "keep";
    pin_card_btn.append(pin_card_btn_span);
    
    let del_card_btn = document.createElement("button");
    del_card_btn.classList.add("del-card-btn");
    let del_card_btn_span = document.createElement("span");
    del_card_btn_span.classList.add("material-symbols-outlined");
    del_card_btn_span.textContent = "delete";
    del_card_btn.append(del_card_btn_span);
    
    card_widgets.append(edit_card_btn, copy_card_btn, share_card_btn, fav_card_btn, pin_card_btn, del_card_btn);
    card.append(card_dets, card_skills, card_widgets);

    pinned_cards_section.append(card);
}

function load_pinned_cards() {

    // Do nothing on pages without the pinned-cards section
    if (!pinned_cards_section) return;

    let saved_pinned_cards = JSON.parse(localStorage.getItem("pinned_cards")) || [];

    /* 
    function load_cards() {
    let saved_cards = JSON.parse(localStorage.getItem("cards")) || [];
    saved_cards.forEach(function(card_obj) {
        create_card(card_obj);      // Perform the HTML CARD CREATION fn for each "cards" array's object("card_obj")
    });
}
     */
    saved_pinned_cards.forEach(function(pin_card_obj) {
        create_pin_card(pin_card_obj);
    });
}

load_pinned_cards();

if (cards_section) {
    cards_section.addEventListener("click", function(event) {
        // EVENT DELAGATION
        let pin_btn = event.target.closest(".pin-card-btn");
        
        if (pin_btn) {
            pin_card(pin_btn);
        }
    });
}



// -------------------------------------------------------------------------------------
// ------------------------------7. DELETE CARD FUNCTIONALITY---------------------------
let del_card_btn = document.querySelector(".del-card-btn");

function delete_card(button) {
    let card_to_delete = button.closest(".card");
    console.log("Card to be deleted: ", card_to_delete);
    
    // Array to store HTML elemnts of all cards
    let all_cards = document.querySelectorAll(".card");
    let card_index = Array.from(all_cards).indexOf(card_to_delete);
    
    current_card_index = card_index;
    console.log("Card index: ", current_card_index);
    let current_card_obj = cards[current_card_index];
    let current_card =  all_cards[current_card_index];
    
    cards.splice(card_index, 1);
    cards_section.removeChild(current_card);
    
    localStorage.setItem('cards', JSON.stringify(cards));
    
    let del_card_toaster_msg = document.querySelector(".del-card-toaster-msg");
    del_card_toaster_msg.style.display = "flex";
    
    setTimeout(function() {
        del_card_toaster_msg.style.display = "none";
    }, 3000);
}

if (cards_section) {
    cards_section.addEventListener("click", function(event) {
        // EVENT DELEGATION
        let del_btn = event.target.closest(".del-card-btn");
        
        if (del_btn) {
            delete_card(del_btn);
        }
    });
}

// -------------------------------------------------------------------------------------
// ------------------------------7. SIDEBAR FUNCTIONALITIES-----------------------------
let sidebar_home_btn = document.querySelector("#sidebar-home-btn");
if (sidebar_home_btn) {
    sidebar_home_btn.addEventListener("click", function() {
        window.location.href = 'card_vault.html';
    });
}

let sidebar_favs_btn = document.querySelector("#sidebar-favs-btn");
if (sidebar_favs_btn) {
    sidebar_favs_btn.addEventListener('click', function() {
        window.location.href = 'favs-and-pinned.html';
    });
}

let sidebar_aboutme_btn = document.querySelector("#sidebar-aboutme-btn");
if (sidebar_aboutme_btn) {
    sidebar_aboutme_btn.addEventListener('click', function() {
        window.location.href = 'about-me.html';
    });
}

let sidebar_projects_btn = document.querySelector("#sidebar-projects-btn");
if (sidebar_projects_btn) {
    sidebar_projects_btn.addEventListener('click', function() {
        window.location.href = 'projects.html';
    });
}

let sidebar_connect_btn = document.querySelector("#sidebar-connect-btn");
if (sidebar_connect_btn) {
    sidebar_connect_btn.addEventListener('click', function() {
        window.location.href = 'connect.html';
    });
}



// -------------------------------------------------------------------------------------
// -----------------------------FAVORITE CARD FUNCTIONALITY-----------------------------

// -------------------------------------------------------------------------------------

// ----------------------------------CREATOR SOCIALS BUTTONS----------------------------
let github_btn = document.querySelector("#github-btn");
let linkedin_btn = document.querySelector("#linkedin-btn");

if (github_btn) {
    github_btn.addEventListener("click", function() {
        window.open("https://github.com/iiiamsk", "_blank");
    });
}

if (linkedin_btn) {
    linkedin_btn.addEventListener("click", function() {
        window.open("https://www.linkedin.com/in/shubhamkanyal/", "_blank");
    });
}

// ___________________________________SOCIAL TABS______________________________________
let linkedin_social_tab = document.querySelector("#linkedin-social-tab");
let github_social_tab = document.querySelector("#github-social-tab");
let instagram_social_tab = document.querySelector("#instagram-social-tab");

if (linkedin_social_tab) {
    linkedin_social_tab.addEventListener("click", function() {
        window.open("https://www.linkedin.com/in/shubhamkanyal/", "_blank");
    });
}

if (github_social_tab) {
    github_social_tab.addEventListener("click", function() {
        window.open("https://github.com/iiiamsk", "_blank");
    });
}

if (instagram_social_tab) {
    instagram_social_tab.addEventListener("click", function() {
        window.open("https://www.instagram.com/iiiamsk/", "_blank");
    });
}
// ____________________________________________________________________________________

// -------------------------------------------------------------------------------------

// --------------------------------EMAIL BUTTONS------------------------------------
let copy_email_btn = document.querySelector("#copy-email-btn");
let copy_email_toaster_msg = document.querySelector(".copy-email-toaster-msg");
let send_email_btn = document.querySelector("#send-email-btn");

console.log(copy_email_btn);
console.log(copy_email_toaster_msg);

if (copy_email_btn && copy_email_toaster_msg) {
    copy_email_btn.addEventListener("click", async function() {
        // ASYNC JS
        // 1. "async" is a keyword used to declare an async function
        // 2. "await" is a keyword used inside an async fn to pause that function till a PROMISE settles

        try {
            await navigator.clipboard.writeText("shbhmkanyal@gmail.com");
            copy_email_toaster_msg.style.display = "flex";
            
            setTimeout(function() {
                copy_email_toaster_msg.style.display = "none";
            }, 3000);
        } catch (error) {
            console.log("Error detected-", error);
        }

    });
}

if (send_email_btn) {
    send_email_btn.addEventListener("click", function() {
        window.location.href = "mailto:shbhmkanyal@gmail.com";
    });
}


// -----------------------------------HIDDEN SIDEBAR------------------------------------
let navbar_menu_btn = document.querySelector("#navbar-menu-btn");
let hidden_sidebar = document.querySelector(".hidden-sidebar");
let close_hidden_side_bar_btn = document.querySelector("#close-hidden-side-bar-btn");

let hidden_sidebar_home_btn = document.querySelector("#hidden-sidebar-home-btn");
let hidden_sidebar_favs_btn = document.querySelector("#hidden-sidebar-favs-btn");
let hidden_sidebar_aboutme_btn = document.querySelector("#hidden-sidebar-aboutme-btn");
let hidden_sidebar_projects_btn = document.querySelector("#hidden-sidebar-projects-btn");
let hidden_sidebar_connect_btn = document.querySelector("#hidden-sidebar-connect-btn");

if (navbar_menu_btn) {
    navbar_menu_btn.addEventListener("click", function() {
        hidden_sidebar.setAttribute("style", "display: flex");
        hidden_sidebar.style.height = '100%';
        hidden_sidebar.style.width = '100%';
        console.log(hidden_sidebar);
        document.querySelector(".main").style.display = "none";
    });
}

if (close_hidden_side_bar_btn && hidden_sidebar) {
    close_hidden_side_bar_btn.addEventListener("click", function() {
        hidden_sidebar.style.display = "none";
        document.querySelector(".main").style.display = "initial";

    });
}

if (hidden_sidebar_home_btn) {
    hidden_sidebar_home_btn.addEventListener("click", function() {
        window.location.href = "card_vault.html";
    });
}

if (hidden_sidebar_favs_btn) {
    hidden_sidebar_favs_btn.addEventListener("click", function() {
        window.location.href = "favs-and-pinned.html";
    });
}

if (hidden_sidebar_aboutme_btn) {
    hidden_sidebar_aboutme_btn.addEventListener("click", function() {
        window.location.href = "about-me.html";
    });
}

if (hidden_sidebar_projects_btn) {
    hidden_sidebar_projects_btn.addEventListener("click", function() {
        window.location.href = "projects.html";
    });
}

if (hidden_sidebar_connect_btn) {
    hidden_sidebar_connect_btn.addEventListener("click", function() {
        window.location.href = "connect.html";
    });
}

// --------------------------------COMPARISON SLIDER------------------------------------
const comparison = document.querySelector('.comparison');
const slider = document.querySelector('.comparison-slider');


if (comparison && slider) {
    let isDragging = false;
    
    function updateSlider(clientX) {
        const rect = comparison.getBoundingClientRect();
    
        let position = ((clientX - rect.left) / rect.width) * 100;
    
        position = Math.max(0, Math.min(100, position));
    
        comparison.style.setProperty(
            '--slider-position',
            `${position}%`
        );
    }
    
    slider.addEventListener('pointerdown', (e) => {
        isDragging = true;
        slider.setPointerCapture(e.pointerId);
        updateSlider(e.clientX);
    });
    
    slider.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        updateSlider(e.clientX);
    });
    
    slider.addEventListener('pointerup', () => {
        isDragging = false;
    });
    
    slider.addEventListener('pointercancel', () => {
        isDragging = false;
    });
}
// -------------------------------------------------------------------------------------




