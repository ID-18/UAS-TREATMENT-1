document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("formPeminjaman");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const data = {
            nama: document.getElementById("nama").value.trim(),
            nim: document.getElementById("nim").value.trim(),
            layanan: document.getElementById("layanan").value,
            keterangan: document.getElementById("keterangan").value.trim()
        };

        let database = JSON.parse(localStorage.getItem("peminjaman")) || [];

        // Tambahkan data baru
        database.push(data);

        // Simpan ke LocalStorage
        localStorage.setItem("peminjaman", JSON.stringify(database));

        alert("Data berhasil disimpan!");

        form.reset();

        window.location.href = "data.html";

    });

});