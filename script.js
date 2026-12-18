
let jobs = JSON.parse(
    localStorage.getItem("jobs")
) || [];

const form = document.getElementById("jobForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const job = {
        id: Date.now(),
        company: document.getElementById("company").value,
        role: document.getElementById("role").value,
        date: document.getElementById("date").value,
        status: document.getElementById("status").value
    };

    jobs.push(job);

    saveJobs();
    form.reset();
});

function saveJobs() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs();
}

function displayJobs() {
    const jobList = document.getElementById("jobList");
    const search = document.getElementById("search")
        .value.toLowerCase();

    jobList.innerHTML = "";

    const filteredJobs = jobs.filter(job =>
        job.company.toLowerCase().includes(search) ||
        job.role.toLowerCase().includes(search)
    );

    filteredJobs.forEach(job => {
        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.company;

        const role = document.createElement("p");
        role.textContent = "Role: " + job.role;

        const date = document.createElement("p");
        date.textContent = "Date: " + job.date;

        const status = document.createElement("p");
        status.textContent = "Status: " + job.status;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            jobs = jobs.filter(item => item.id !== job.id);
            saveJobs();
        });

        card.append(title, role, date, status, deleteButton);
        jobList.appendChild(card);
    });

    document.getElementById("total").textContent = jobs.length;

    document.getElementById("interviews").textContent =
        jobs.filter(job => job.status === "Interview").length;

    document.getElementById("selected").textContent =
        jobs.filter(job => job.status === "Selected").length;
}

document.getElementById("search").addEventListener(
    "input", displayJobs
);

displayJobs();