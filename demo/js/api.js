// js/api.js — pembungkus Fetch (dipakai ulang dari minggu 13)
// "export" = fungsi ini bisa di-import file lain (fitur ES Modules)
export async function ambilJSON(url, opsi = {}) {
  // cache "no-store" biar selalu ambil data terbaru; ...opsi = timpa/tambah setting dari pemanggil
  const respons = await fetch(url, { cache: "no-store", ...opsi });
  // fetch TIDAK melempar error untuk 404/500, jadi kita cek sendiri lewat respons.ok
  if (!respons.ok) {
    throw new Error(`HTTP ${respons.status} ${respons.statusText}`.trim());
  }
  // Server kadang balas halaman HTML 404 dengan status 200, jadi cek tipe kontennya juga
  const tipe = respons.headers.get("content-type") || "";
  if (!tipe.includes("application/json")) {
    throw new Error("Respons bukan JSON — periksa path atau berkas");
  }
  return respons.json(); // ubah isi respons jadi objek/array JavaScript
}
