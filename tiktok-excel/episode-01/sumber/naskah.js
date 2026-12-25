// [adegan, narasi, teks layar opsional]. Durasi dihitung dari panjang narasi sampai suara asli tersedia.
const NASKAH=[
["hook","Baru pertama buka Excel dan bingung lihat tombolnya?"],
["intro","Halo, saya Arip, kita kasih tahu excel."],
["file","Ini workbook, file Excel kamu."],
["sheet","Di dalamnya ada sheet, yaitu lembar kerjanya."],
["kolom","Huruf di atas ini kolom."],
["baris","Angka di samping ini baris."],
["sel","Pertemuannya disebut sel. Kolom B, baris 3, berarti sel B3."],
["namebox","Name Box menunjukkan alamat sel."],
["fbar","Formula Bar menunjukkan isi dan rumusnya."],
["ribbon","Deretan tombol di atas namanya Ribbon, dibagi per tab."],
["Home","Home untuk merapikan tampilan data."],
["Insert","Insert untuk menambah tabel dan grafik."],
["Page Layout","Page Layout untuk mengatur hasil cetak."],
["Formulas","Formulas untuk mencari rumus."],
["Data","Data untuk mengurutkan dan menyaring."],
["Review","Review untuk komentar dan proteksi."],
["View","View untuk mengatur tampilan layar."],
["tenang","Tidak perlu hafal semua. Mulai dari tab Home dulu."],
["ketik","Sekarang coba. Klik sel A1, ketik nama kamu, lalu tekan Enter."],
["selesai","Selesai! Kamu sudah mulai pakai Excel."],
["cta","Follow untuk Episode 2: tombol penting di tab Home."]];
let _t=0;const SEG=NASKAH.map(([s,x])=>{const d=x.length/14.5+.45,o={s,x,a:_t,d};_t+=d;return o});const TOTAL=_t+.8;
