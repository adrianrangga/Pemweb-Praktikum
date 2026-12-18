// js/ui.js — render kartu dan pengelolaan status (DOM modern)

// Peta: nama state -> kelas alert Bootstrap yang dipakai
const KELAS_STATUS = {
  loading: "alert alert-info",
  empty: "alert alert-secondary",
  success: "alert alert-success",
  error: "alert alert-danger",
};

// Mengatur tampilan kotak status sesuai state
export function aturStatus(elemen, pesan, state) {
  elemen.className = KELAS_STATUS[state] || "alert alert-info"; // ganti seluruh kelas (className = timpa semua)
  elemen.textContent = pesan;                                   // isi teks, aman dari injeksi markup
  elemen.dataset.state = state;                                 // tulis data-state="..." sebagai bukti uji
  // error dibacakan langsung (assertive), state lain menunggu jeda (polite)
  elemen.setAttribute("aria-live", state === "error" ? "assertive" : "polite");
}

// Kosongkan grid sebelum render ulang (biar kartu nggak numpuk)
export function bersihkanGrid(elemen) {
  elemen.replaceChildren(); // lebih aman daripada innerHTML = ""
}

/**
 * Membuat satu kartu dari <template>. Data ditulis dengan textContent,
 * bukan innerHTML, agar tidak menyuntikkan markup.
 */
export function kartuProduk(produk, template, saatDetail) {
  const frag = template.content.cloneNode(true);     // salin isi template
  const kolom = frag.querySelector(".col-md-6");     // pembungkus kolom grid
  const kartu = frag.querySelector(".produk");
  kartu.dataset.id = String(produk.id);              // simpan id di data-id
  frag.querySelector(".card-title").textContent = produk.nama;
  frag.querySelector(".card-text").textContent =
    `Harga: Rp${produk.harga.toLocaleString("id-ID")} · ${produk.kategori}`; // 35000 -> 35.000
  frag.querySelector(".kategori").textContent = produk.kategori;
  const tombol = frag.querySelector(".detail");
  // Listener dipasang SEKALI per kartu saat kartu dibuat; saatDetail = callback dari app.js
  tombol.addEventListener("click", () => saatDetail(produk));
  return kolom;
}

// Sembunyikan daftar statik pakai kelas utilitas Bootstrap d-none
export function sembunyikanDaftarStatik(elemen) {
  elemen.classList.add("d-none"); // Enhancement: konten dasar tetap ada di HTML
}
