let volunteers = JSON.parse(localStorage.getItem("volunteers")) || [];

displayVolunteers();

function registerVolunteer() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let interest = document.getElementById("interest").value;

    if (name === "" || email === "" || phone === "" || interest === "") {
        alert("Please fill all fields");
        return;
    }

    let volunteer = {
        name: name,
        email: email,
        phone: phone,
        interest: interest
    };

    volunteers.push(volunteer);

    localStorage.setItem(
        "volunteers",
        JSON.stringify(volunteers)
    );

    displayVolunteers();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("interest").value = "";
}

function displayVolunteers() {

    let list = document.getElementById("volunteerList");

    list.innerHTML = "";

    volunteers.forEach(function(v, index) {

        let li = document.createElement("li");

        li.innerHTML =
            "Name: " + v.name +
            " | Email: " + v.email +
            " | Phone: " + v.phone +
            " | Interest: " + v.interest +
            ' <button onclick="deleteVolunteer(' + index + ')">Delete</button>';

        list.appendChild(li);
    });

    updateCount();
}

function updateCount() {
    document.getElementById("count").innerText =
        volunteers.length;
}

function deleteVolunteer(index) {

    volunteers.splice(index, 1);

    localStorage.setItem(
        "volunteers",
        JSON.stringify(volunteers)
    );

    displayVolunteers();
}

function searchVolunteer() {

    let input =
        document.getElementById("search").value.toLowerCase();

    let volunteerItems =
        document.querySelectorAll("#volunteerList li");

    volunteerItems.forEach(function(item) {

        if (item.textContent.toLowerCase().includes(input)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });
}