// Ambil data dari localStorage saat pertama kali
document.addEventListener("DOMContentLoaded", function () {
    tampilkanBarang();
});

// Tambah barang
document.getElementById("form-barang").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const kode = document.getElementById("kode").value.trim();
    const kategori = document.getElementById("kategori").value.trim();
    const jumlah = parseInt(document.getElementById("jumlah").value);
    const lokasi = document.getElementById("lokasi").value.trim();

    if (!nama || !kode || !kategori || isNaN(jumlah) || !lokasi) {
        alert("Harap isi semua kolom!");
        return;
    }

    const barang = {
        nama,
        kode,
        kategori,
        jumlah,
        lokasi
    };

    let data = JSON.parse(localStorage.getItem("inventarisTKJ")) || [];
    data.push(barang);
    localStorage.setItem("inventarisTKJ", JSON.stringify(data));

    // Reset form
    this.reset();

    // Update tampilan
    tampilkanBarang();
});

// Tampilkan data barang
function tampilkanBarang() {
    const tbody = document.getElementById("data-barang");
    tbody.innerHTML = "";

    const data = JSON.parse(localStorage.getItem("inventarisTKJ")) || [];

    if (data.length === 0) {
        tbody.innerHTML = "<tr><td colspan='7'>Belum ada data.</td></tr>";
        return;
    }

    data.forEach((item, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.nama}</td>
            <td>${item.kode}</td>
            <td>${item.kategori}</td>
            <td>${item.jumlah}</td>
            <td>${item.lokasi}</td>
            <td><button onclick="hapusBarang(${index})">Hapus</button></td>
        `;

        tbody.appendChild(tr);
    });
}

// Hapus barang
function hapusBarang(index) {
    const konfirmasi = confirm("Yakin ingin menghapus barang ini?");
    if (!konfirmasi) return;

    let data = JSON.parse(localStorage.getItem("inventarisTKJ")) || [];
    data.splice(index, 1);
    localStorage.setItem("inventarisTKJ", JSON.stringify(data));
    tampilkanBarang();
}
