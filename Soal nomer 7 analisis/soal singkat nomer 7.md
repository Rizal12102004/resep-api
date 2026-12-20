Analisis kode

1. Bagaimana Dependency Injection bekerja dari Controller hingga Repository?
jawabannya :
Di NestJS, kita tidak perlu membuat objek secara manual dengan kata kunci new. Sebagai gantinya, NestJS secara otomatis menyiapkan dan menyambungkan setiap komponen yang dibutuhkan. Alurnya dimulai dari Mongoose Model yang dimasukkan ke dalam RecipesRepository, lalu RecipesRepository dimasukkan ke RecipesService, dan terakhir RecipesService dimasukkan ke RecipesController melalui bagian constructor. Dengan cara ini, semua lapisan bisa langsung saling terhubung dan bekerja sama saat aplikasi dijalankan.

2. Apa akibat jika RecipesRepository tidak didaftarkan dalam providers?
jawabannya
Aplikasi NestJS akan gagal dijalankan (muncul error saat start) karena NestJS tidak mengenali RecipesRepository sebagai komponen yang bisa digunakan oleh RecipesService. Pesan error yang biasanya muncul adalah UnknownDependenciesException.

3. Mengapa query database sebaiknya tidak berada langsung di Controller?
jawabannya
Agar kode tetap rapi dan setiap bagian memiliki tugasnya masing-masing. Tugas Controller cukup menerima request dari pengguna dan mengirimkan response. Jika urusan database ikut ditaruh di dalam Controller, kode akan menjadi berantakan, susah dibaca, dan sulit diperbaiki jika suatu saat ada perubahan pada struktur database atau cara pengambilan data.