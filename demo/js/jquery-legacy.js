/* Gaya jQuery legacy — sengaja tidak memakai modul ES6. */
$(function () {                       // $(fn) = jalankan fn saat DOM siap
  console.log("jQuery versi:", $.fn.jquery);

  function muatLegacy() {
    $("#status-legacy")
      .removeClass()                  // hapus semua kelas
      .addClass("status alert alert-info")
      .text("Memuat produk…");        // .text() = padanan textContent

    $.getJSON("data/produk.json")     // padanan fetch + res.json()
      .done(function (data) {         // sukses
        var $grid = $("#grid-legacy").empty(); // .empty() = padanan replaceChildren()
        $.each(data, function (_i, p) {        // loop array
          var $kartu = $(
            '<div class="col-md-6 col-xl-4"><article class="card h-100 shadow-sm legacy"></article></div>'
          );
          $kartu.find(".legacy")
            .append($("<h3>").addClass("h5 card-title").text(p.nama))
            .append($("<p>").addClass("card-text small").text("Rp" + p.harga.toLocaleString("id-ID")))
            .append($("<span>").addClass("badge text-bg-secondary").text(p.kategori));
          $grid.append($kartu);
        });
        $("#status-legacy")
          .removeClass()
          .addClass("status alert alert-success")
          .text(data.length + " produk berhasil dimuat (jQuery).");
      })
      .fail(function () {             // gagal (jQuery otomatis menganggap 404 sebagai gagal)
        $("#status-legacy")
          .removeClass()
          .addClass("status alert alert-danger")
          .text("Gagal memuat data dengan jQuery.");
      });
  }

  $("#btn-muat-legacy").on("click", muatLegacy);   // padanan addEventListener
  $("#btn-klasik").on("click", function () {
    $(".legacy").addClass("border-primary").toggleClass("shadow");
  });

  muatLegacy();
});
