
        //  Jelaskan Kodingan ini apa: Kodingan ini membuat seluruh script baru berjalan setelah halaman selesai dimuat agar elemen HTML sudah siap digunakan. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Jelaskan Kodingan ini apa: Kodingan ini mengambil elemen display, gambar status, dan seluruh tombol kalkulator dari HTML sehingga bisa dipakai di JavaScript. 
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Jelaskan Kodingan ini apa: Kodingan ini mendefinisikan tiga gambar berbeda untuk kondisi normal, sukses, dan error pada tampilan kalkulator. 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Jelaskan Kodingan ini apa: Kodingan ini adalah fungsi untuk mengganti gambar status sesuai kondisi seperti sukses, error, atau kembali ke keadaan normal. 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa: Kodingan ini mengatur gambar kembali ke mode normal ketika kondisi tidak termasuk sukses atau error. 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Jelaskan Kodingan ini apa: Kodingan ini berfungsi untuk mengosongkan layar kalkulator dan mengembalikan gambar status ke keadaan normal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Jelaskan Kodingan ini apa: Kodingan ini menghapus satu karakter terakhir dari isi display. 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Jelaskan Kodingan ini apa: Kodingan ini menambahkan karakter atau angka baru ke layar kalkulator sesuai tombol yang ditekan. 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Jelaskan Kodingan ini apa: Kodingan ini adalah fungsi untuk menghitung ekspresi matematika yang ada di layar. 
             */
            function calculateResult() {
                //  Jelaskan Kodingan ini apa: Kodingan ini mengecek apakah display kosong; jika kosong akan menampilkan pesan error dan mengganti gambar menjadi error. 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Jelaskan Kodingan ini apa: Kodingan ini menghapus tampilan otomatis setelah 1,5 detik ketika terjadi error atau display kosong. 
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Jelaskan Kodingan ini apa: Kodingan ini melakukan proses perhitungan dengan eval, yaitu mengeksekusi ekspresi matematika yang dimasukkan pengguna. 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Jelaskan Kodingan ini apa: Kodingan ini mengganti tanda persen (%) menjadi pembagian seratus agar perhitungan persen dapat dilakukan dengan benar. 
                    ); 
                    
                    //  Jelaskan Kodingan ini apa: Kodingan ini mengecek apakah hasil perhitungan merupakan angka yang valid. 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jelaskan Kodingan ini apa: Kodingan ini menampilkan hasil di display dan mengganti gambar menjadi status sukses ketika perhitungan berhasil. 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Jelaskan Kodingan ini apa: Kodingan ini menangani perhitungan yang gagal, menampilkan tulisan "Error", mengganti gambar menjadi error, dan menghapusnya setelah beberapa waktu. 
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Jelaskan Kodingan ini apa: Kodingan ini membuat setiap tombol kalkulator bisa merespons klik dan menjalankan fungsi sesuai nilai tombolnya. 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Jelaskan Kodingan ini apa: Kodingan ini menangani tombol C agar ketika ditekan, layar kalkulator menjadi kosong. 
                    switch(value) {
                        case 'C':
                            //  Jelaskan Kodingan ini apa: Kodingan ini menangani tombol DEL untuk menghapus satu karakter terakhir. 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Jelaskan Kodingan ini apa: Kodingan ini menangani tombol "=" agar kalkulator menghitung hasil 
                            deleteLastChar();
                            break;
                        case '=':
                            //  Jelaskan Kodingan ini apa: Kodingan ini memastikan layar dibersihkan lebih dulu jika sebelumnya muncul gambar sukses atau error sebelum menambahkan input baru. 
                            calculateResult();
                            break;
                        default:
                            //  Jelaskan Kodingan ini apa: Kodingan ini menangani input dari keyboard seperti angka, operator, tanda titik, dan simbol persen. 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Jelaskan Kodingan ini apa: Kodingan ini menangani tombol Enter, Backspace, dan Escape agar bisa digunakan sebagai sama-dengan, hapus karakter, dan clear melalui keyboard. 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    