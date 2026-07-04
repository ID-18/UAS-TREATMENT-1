document.addEventListener("DOMContentLoaded", function () {

    let dataPeminjaman = JSON.parse(localStorage.getItem("peminjaman")) || [];

    const tbody = document.getElementById("tbody");
    const total = document.getElementById("total");
    const jumlahData = document.getElementById("jumlahData");
    const layanan = document.getElementById("layanan");

    tampilData();

    function tampilData(data = dataPeminjaman) {

        tbody.innerHTML = "";

        if (data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center;">
                        Belum ada data peminjaman.
                    </td>
                </tr>
            `;

        } else {

            data.forEach((item, index) => {

                tbody.innerHTML += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${item.nama}</td>
                        <td>${item.nim}</td>
                        <td>${item.layanan}</td>
                        <td>${item.keterangan}</td>
                        <td>
                            <button class="btn-edit" onclick="editData(${index})">Edit</button>
                            <button class="btn-hapus" onclick="hapusData(${index})">Hapus</button>
                        </td>
                    </tr>
                `;

            });

        }

        if (total)
            total.textContent = dataPeminjaman.length;

        if (jumlahData)
            jumlahData.textContent = "Total Data : " + dataPeminjaman.length;

        if (layanan) {

            let jumlahLayanan = dataPeminjaman.filter(item =>
                item.layanan === "Peminjaman Buku"
            ).length;

            layanan.textContent = jumlahLayanan;
        }

    }

    // =========================
    // EDIT
    // =========================
    window.editData = function (index) {

        let data = dataPeminjaman[index];

        const nama = prompt("Nama", data.nama);
        if (nama === null) return;

        const nim = prompt("NIM", data.nim);
        if (nim === null) return;

        const layanan = prompt("Jenis Layanan", data.layanan);
        if (layanan === null) return;

        const keterangan = prompt("Keterangan", data.keterangan);
        if (keterangan === null) return;

        dataPeminjaman[index] = {
            nama,
            nim,
            layanan,
            keterangan
        };

        localStorage.setItem("peminjaman", JSON.stringify(dataPeminjaman));

        tampilData();

    }

    // =========================
    // HAPUS
    // =========================
    window.hapusData = function (index) {

        if (confirm("Yakin ingin menghapus data?")) {

            dataPeminjaman.splice(index, 1);

            localStorage.setItem("peminjaman", JSON.stringify(dataPeminjaman));

            tampilData();

        }

    }

    // =========================
    // HAPUS SEMUA
    // =========================
    window.hapusSemua = function () {

        if (confirm("Hapus semua data?")) {

            localStorage.removeItem("peminjaman");

            dataPeminjaman = [];

            tampilData();

        }

    }

    // =========================
    // SEARCH
    // =========================
    window.cariData = function () {

        const keyword = document.getElementById("search").value.toLowerCase();

        const hasil = dataPeminjaman.filter(item =>

            item.nama.toLowerCase().includes(keyword) ||

            item.nim.toLowerCase().includes(keyword)

        );

        tampilData(hasil);

    }

});