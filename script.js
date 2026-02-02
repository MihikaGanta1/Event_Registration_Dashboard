// STEP 2: DOM References
const eventList = document.getElementById("eventList");
const eventTitle = document.getElementById("eventTitle");
const eventDesc = document.getElementById("eventDesc");
const countSpan = document.getElementById("count");
const registerBtn = document.getElementById("registerBtn");
const unregisterBtn = document.getElementById("unregisterBtn");
const addEventBtn = document.getElementById("addEventBtn");

// STEP 3: Event Data
let events = [
    { id: 1, title: "Music Night", participants: 0 },
    { id: 2, title: "Sports Meet", participants: 0 }
];

let selectedEvent = null;

// STEP 4: Render Event List
function renderEventList() {
    eventList.innerHTML = "";

    events.forEach(event => {
        const li = document.createElement("li");
        li.textContent = event.title;

        li.addEventListener("click", () => handleEventSelection(event, li));
        eventList.appendChild(li);
    });
}

// STEP 5: Handle Event Selection
function handleEventSelection(event, clickedItem) {
    selectedEvent = event;

    document.querySelectorAll("#eventList li").forEach(li =>
        li.classList.remove("selected")
    );
    clickedItem.classList.add("selected");

    updateEventDetails();
}

// STEP 6: Update Event Details UI
function updateEventDetails() {
    if (!selectedEvent) return;

    eventTitle.textContent = selectedEvent.title;
    countSpan.textContent = selectedEvent.participants;
}

// STEP 7: Register Participant
registerBtn.addEventListener("click", () => {
    if (!selectedEvent) {
        alert("Please select an event first!");
        return;
    }

    selectedEvent.participants++;
    updateEventDetails();
});

// STEP 8: Unregister Participant
unregisterBtn.addEventListener("click", () => {
    if (!selectedEvent) {
        alert("Please select an event first!");
        return;
    }

    if (selectedEvent.participants > 0) {
        selectedEvent.participants--;
        updateEventDetails();
    }
});

// STEP 9: Add New Event with Validation
addEventBtn.addEventListener("click", () => {
    const title = prompt("Enter event title:");

    if (!title ) {
        alert("Title is required!");
        return;
    }

    const newEvent = {
        id: events.length + 1,
        title: title.trim(),
        participants: 0
    };

    events.push(newEvent);
    renderEventList();
});


renderEventList();
