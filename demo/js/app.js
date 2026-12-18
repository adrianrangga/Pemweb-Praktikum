// js/app.js — titik masuk integrasi (tanpa variabel global)
import { ambilJSON } from "./api.js";
import {
  aturStatus, bersihkanGrid, kartuProduk, sembunyikanDaftarStatik,
} from "./ui.js";

// Ambil elemen sekali di awal (const di dalam modul = bukan variabel global)
const status = document.querySelector("#status-galeri");
const detail = document.querySelector("#detail-produk");
const grid = document.querySelector("#grid-produk");
const template = document.querySelector("#tpl-kartu");
const daftarStatik = document.querySelector("#daftar-statik");

// Dipanggil saat tombol "Lihat detail" diklik
function tampilkanDetail(produk) {
  detail.textContent = `${produk.nama} — Rp${produk.harga.toLocaleString("id-ID")}`;
  detail.dataset.state = "pilih"; // memicu style .detail[data-state="pilih"]
}

export async function muatGaleri(url = "data/produk.json") {
  aturStatus(status, "Memuat produk…", "loading");   // state 1: loading
  grid.setAttribute("aria-busy", "true");            // kasih tahu screen reader grid lagi dimuat
  try {
    const data = await ambilJSON(url);               // tunggu data JSON
    bersihkanGrid(grid);
    if (!Array.isArray(data) || data.length === 0) { // state 2: empty
      aturStatus(status, "Belum ada produk untuk ditampilkan.", "empty");
      daftarStatik.classList.remove("d-none");       // munculkan lagi daftar statik
      return;
    }
    sembunyikanDaftarStatik(daftarStatik);
    const frag = document.createDocumentFragment();  // wadah sementara, render sekali jalan
    data.forEach((produk) => frag.appendChild(kartuProduk(produk, template, tampilkanDetail)));
    grid.appendChild(frag);
    aturStatus(status, `${data.length} produk berhasil dimuat.`, "success"); // state 3: success
    console.log("[success]", data.length, "kartu dirender");
  } catch (galat) {                                  // state 4: error
    bersihkanGrid(grid);
    aturStatus(status, `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`, "error");
    daftarStatik.classList.remove("d-none");
  } finally {
    grid.removeAttribute("aria-busy");               // selalu dijalankan, sukses maupun gagal
  }
}

// Listener dipasang SEKALI di sini (bukan di dalam fungsi render) supaya tombol nggak bereaksi dua kali
document.querySelector("#btn-muat").addEventListener("click", () => muatGaleri());
document.querySelector("#btn-kosong").addEventListener("click", () => muatGaleri("data/produk-kosong.json"));

// Muat awal saat halaman siap
muatGaleri();
