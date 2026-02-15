$(document).ready(function () {
  // Fungsi Set Theme
  // Parameter: isDark (true = dark mode, false = light mode)
  // Fungsi ini mengubah tampilan halaman sesuai theme yang dipilih
  function setTheme(isDark) {
    if (isDark) {
      // Dark Mode Aktif

      // 1. Tambah class 'dark' ke body
      // Class ini trigger CSS variables untuk dark mode
      $("body").addClass("dark");

      // 2. Ganti text heading jadi "Dark Mode"
      $("#mode-text").text("DARK MODE");

      // 3. Ganti icon jadi bulan
      $("#icon").text("🌙");

      // 4. Set checkbox jadi checked (toggle geser ke kanan)
      $("#toggle").prop("checked", true);
    } else {
      // Light Mode Aktif

      // 1. Hapus class 'dark' dari body
      // Balik ke CSS variables default (light mode)
      $("body").removeClass("dark");

      // 2. Ganti text heading jadi "Light Mode"
      $("#mode-text").text("LIGHT MODE");

      // 3. Ganti icon jadi matahari
      $("#icon").text("☀️");

      // 4. Set checkbox jadi unchecked (toggle geser ke kiri)
      $("#toggle").prop("checked", false);
    }
  }

  // Fungsi Simpan Theme
  // Simpan pilihan theme user ke localStorage
  // localStorage = storage di browser yang ga hilang pas refresh
  function save(theme) {
    // Simpan dengan key 'theme', value 'light' atau 'dark'
    localStorage.setItem("theme", theme);
  }

  // Fungsi Load Theme
  // Ambil theme yang udah disimpan sebelumnya
  // Return 'light', 'dark', atau null (kalo belum ada)
  function load() {
    return localStorage.getItem("theme");
  }

  // Event Listener: Toggle Switch
  // Pas user klik toggle, function ini jalan
  $("#toggle").on("change", function () {
    // Cek apakah checkbox lagi checked atau ngga
    // is(':checked') return true/false
    var isChecked = $(this).is(":checked");

    // Apply theme sesuai status checkbox
    // Checked = dark mode, Unchecked = light mode
    setTheme(isChecked);

    // Simpan pilihan user ke localStorage
    // Ternary operator: (kondisi) ? nilai_kalo_true : nilai_kalo_false
    save(isChecked ? "dark" : "light");
  });

  // Initial Load
  // Pas pertama kali buka page, load theme yang tersimpan
  // Ambil theme dari localStorage
  var saved = load();

  // Cek apa yang tersimpan
  if (saved === "dark") {
    // Kalo saved = 'dark', aktifkan dark mode
    setTheme(true);
  } else {
    // Kalo saved = 'light' atau null (belum ada), aktifkan light mode
    setTheme(false);
  }
});
