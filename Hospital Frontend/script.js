const P_API = "http://localhost:8081/patients";
const D_API = "http://localhost:8081/doctors";
const A_API = "http://localhost:8081/appointments";

// ================= PATIENT =================
function addPatient() {
    fetch(P_API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: pname.value,
            age: page.value,
            disease: pdisease.value
        })
    }).then(() => loadPatients());
}

function loadPatients() {
    fetch(P_API)
    .then(res => res.json())
    .then(data => {
        let table = "<tr><th>ID</th><th>Name</th><th>Age</th><th>Disease</th></tr>";
        data.forEach(p => {
            table += `<tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>${p.age}</td>
                <td>${p.disease}</td>
            </tr>`;
        });
        ptable.innerHTML = table;
    });
}

// ================= DOCTOR =================
function addDoctor() {
    fetch(D_API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: dname.value,
            specialization: dspec.value
        })
    }).then(() => loadDoctors());
}

function loadDoctors() {
    fetch(D_API)
    .then(res => res.json())
    .then(data => {
        console.log(data)
        let table = "<tr><th>ID</th><th>Name</th><th>Specialization</th></tr>";
        data.forEach(d => {
            table += `<tr>
                <td>${d.id}</td>
                <td>${d.name}</td>
                <td>${d.specialization}</td>
            </tr>`;
        });
        dtable.innerHTML = table;
    });
}

// ================= APPOINTMENT =================
function addAppointment() {
    fetch(A_API, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            patient: { id: pid.value },
            doctor: { id: did.value },

            date: date.value
        })
    }).then(() => loadAppointments());
}

function loadAppointments() {
    fetch(A_API)
    .then(res => res.json())
    .then(data => {
        let table = "<tr><th>ID</th><th>Patient Name</th><th>Patient Age</th><th>Doctor Name</th><th>Date</th></tr>";
        data.forEach(a => {
          table += `
          <tr>
        <td>${a.id}</td>
        <td>${a.patient.name}</td>
        <td>${a.patient.age}</td>
        <td>${a.doctor.name}</td>
        <td>${a.date}</td>
    </tr>`;
});

        atable.innerHTML = table;
    });
}

// LOAD ALL ON START
loadPatients();
loadDoctors();
loadAppointments();
