const form = document.getElementById("appointment-form");

const doctor = document.getElementById("doctor");
const date = document.getElementById("date");
const time = document.getElementById("time");

const summaryDoctor = document.getElementById("summary-doctor");
const summaryDate = document.getElementById("summary-date");
const summaryTime = document.getElementById("summary-time");

const savedDoctor = localStorage.getItem("doctor");

if (savedDoctor) {
    for (let i = 0; i < doctor.options.length; i++) {
        if (doctor.options[i].text.includes(savedDoctor)) {
            doctor.selectedIndex = i;
            summaryDoctor.textContent = doctor.options[i].text;
            break;
        }
    }
    localStorage.removeItem("doctor");
}

doctor.addEventListener("change", function () {
    summaryDoctor.textContent =
        doctor.options[doctor.selectedIndex].text;
});

date.addEventListener("change", function () {
    summaryDate.textContent = date.value;
});

time.addEventListener("change", function () {
    summaryTime.textContent =
        time.options[time.selectedIndex].text;
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Appointment Booked Successfully!");
    form.reset();
    summaryDoctor.textContent = "Not selected";
    summaryDate.textContent = "Not selected";
    summaryTime.textContent = "Not selected";
});