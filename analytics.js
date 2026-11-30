/* Penghitung pengunjung dan klik link (GoatCounter).
   1) Akun GoatCounter: toobey (dashboard: toobey.goatcounter.com).
   2) KODE di bawah harus sama dengan nama akun (huruf kecil). Kalau dikosongkan, tidak ada yang dikirim. */
(function () {
  var KODE = 'toobey';

  if (!KODE) return;

  // Pasang GoatCounter: otomatis menghitung kunjungan halaman
  var s = document.createElement('script');
  s.async = true;
  s.src = '//gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + KODE + '.goatcounter.com/count');
  document.head.appendChild(s);

  // Beri nama pada link yang diklik
  function namaLink(a) {
    var nama = a.getAttribute('aria-label');
    if (!nama) {
      var kartu = a.closest('.nft');
      var judul = kartu && kartu.querySelector('.nm');
      nama = judul ? 'Download ' + judul.textContent.trim()
                   : a.textContent.replace(/\s+/g, ' ').trim();
    }
    nama = (nama || 'link').replace(/[\u25CF\u2192]/g, '').replace(/\s+/g, ' ').trim();
    return nama.slice(0, 60);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') return; // abaikan link di dalam halaman
    var nama = namaLink(a);
    var slug = nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: 'klik/' + slug, title: nama, event: true });
    }
  }, true);
})();
