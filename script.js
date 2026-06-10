let events = [
{
name:"Web Development Workshop",
date:"2026-06-20",
description:"Learn HTML, CSS and JavaScript."
},

{
name:"AI Seminar",
date:"2026-07-15",
description:"Introduction to Artificial Intelligence."
},

{
name:"Programming Contest",
date:"2025-01-15",
description:"Competitive coding event."
}
];

displayEvents();

function displayEvents(filteredEvents = events){

    document.getElementById("eventList").innerHTML = "";

    filteredEvents.forEach((event,index)=>{

        let today = new Date();
        let eventDate = new Date(event.date);

        let card = document.createElement("div");

        if(eventDate < today){
            card.className = "card past";
        }
        else{
            card.className = "card";
        }

        card.innerHTML = `
        <h3>${event.name}</h3>
        <p><strong>Date:</strong> ${event.date}</p>
        <p>${event.description}</p>

        <button class="deleteBtn" onclick="deleteEvent(${index})">
        Delete
        </button>
        `;

        document.getElementById("eventList").appendChild(card);

    });

}

function addEvent(){

    let name = document.getElementById("eventName").value;
    let date = document.getElementById("eventDate").value;
    let description = document.getElementById("eventDescription").value;

    if(name==="" || date==="" || description===""){
        document.getElementById("warning").innerHTML =
        "All fields are required!";
        return;
    }

    document.getElementById("warning").innerHTML = "";

    events.push({
        name:name,
        date:date,
        description:description
    });

    events.sort((a,b)=>new Date(a.date)-new Date(b.date));

    displayEvents();

    document.getElementById("eventName").value="";
    document.getElementById("eventDate").value="";
    document.getElementById("eventDescription").value="";
}

function deleteEvent(index){
    events.splice(index,1);
    displayEvents();
}

document.getElementById("searchInput").addEventListener("keyup",function(){

    let value = this.value.toLowerCase();

    let filtered = events.filter(event =>
        event.name.toLowerCase().includes(value)
        ||
        event.date.includes(value)
    );

    displayEvents(filtered);

});