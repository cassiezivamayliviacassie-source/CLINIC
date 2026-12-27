// DAFTAR HARGA

const services = {

    "General Consultation": 75000,
    "Medical Check Up": 150000,
    "Nutrition Consultation": 100000,
    "Skin Consultation": 85000,
    "Facial Treatment": 150000,
    "Acne Treatment": 175000,
    "Brightening Treatment": 200000,
    "Body Treatment": 180000

};


// NOMOR ANTREAN

let queueNumber = Number(
    localStorage.getItem("queueNumber")
) || 0;


// TANGGAL MINIMAL HARI INI

const dateInput = document.getElementById("tanggal");

const today = new Date();

const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = todayString;


// FORM PENDAFTARAN

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value;

    const umur = document.getElementById("umur").value;

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const telepon = document.getElementById("telepon").value;

    const gender = document.getElementById("gender").value;

    const layanan = document.getElementById("layanan").value;

    const tanggal = document.getElementById("tanggal").value;

    const keluhan = document.getElementById("keluhan").value;


    // VALIDASI PASSWORD

    if (password.length < 6) {

        alert("Password minimal 6 karakter!");

        return;

    }


    // HARGA LAYANAN

    const harga = services[layanan];


    // NOMOR ANTREAN

    queueNumber++;

    localStorage.setItem("queueNumber", queueNumber);

    const nomorAntrean =
        "LM-" + String(queueNumber).padStart(3, "0");


    // FORMAT RUPIAH

    const hargaRupiah = harga.toLocaleString("id-ID");


    // TAMPILKAN BUKTI PENDAFTARAN

    const hasil = document.getElementById("hasil");

    hasil.style.display = "block";

    hasil.innerHTML = `

        <h3>Appointment Successful!</h3>

        <p>
            Thank you for choosing LUMÉA Health & Beauty Clinic.
            Your appointment registration has been received.
        </p>

        <br>

        <p><b>Queue Number:</b> ${nomorAntrean}</p>

        <p><b>Patient Name:</b> ${nama}</p>

        <p><b>Age:</b> ${umur} years</p>

        <p><b>Email:</b> ${email}</p>

        <p><b>Phone:</b> ${telepon}</p>

        <p><b>Gender:</b> ${gender}</p>

        <p><b>Selected Service:</b> ${layanan}</p>

        <p><b>Appointment Date:</b> ${tanggal}</p>

        <p><b>Complaints:</b> ${keluhan || "-"}</p>

        <br>

        <hr>

        <h3>Total Price: Rp${hargaRupiah}</h3>

        <p>
            Please save your queue number and show it
            to our clinic staff during your visit.
        </p>

        <button onclick="window.print()">
            Print Appointment
        </button>

    `;


    // ARAHKAN KE BUKTI PENDAFTARAN

    hasil.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});