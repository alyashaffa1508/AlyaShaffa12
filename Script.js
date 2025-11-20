        // Event listener yang berjalan setelah DOM selesai dimuat
        document.addEventListener('DOMContentLoaded', function() {
            
            // Mendapatkan referensi elemen-elemen utama (Display, Gambar Status, dan Tombol)
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            // URL gambar placeholder untuk berbagai status kalkulator
            const imgNormal = 'https://placehold.co/400x100/FCE7F3/C026D3?text=Kalkulator+Siap';
            const imgSuccess = 'https://placehold.co/400x100/10B981/FFFFFF?text=Perhitungan+Sukses!';
            const imgError = 'https://placehold.co/400x100/EF4444/FFFFFF?text=Error+atau+Kosong!';

            /**
             * Fungsi untuk mengubah gambar status berdasarkan keadaan ('normal', 'success', 'error').
             * Ini memberikan feedback visual kepada pengguna.
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    // Kembali ke gambar normal jika tidak ada status sukses/error
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
             * Fungsi untuk menghapus tampilan dan mereset status gambar ke normal (tombol C).
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar ke status normal
            }

            /**
             * Fungsi untuk menghapus karakter terakhir dari tampilan (tombol DEL/Backspace).
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
             * Fungsi untuk menambahkan nilai (angka/operator) ke tampilan.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
             * Fungsi untuk menghitung hasil ekspresi di tampilan (tombol =).
             */
            function calculateResult() {
                // Menangani kasus jika tampilan kosong saat tombol '=' ditekan
                if (display.value.trim() === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    // Mengatur delay 1.5 detik untuk mereset tampilan setelah pesan error/kosong
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    // Menggunakan fungsi eval() untuk mengeksekusi ekspresi matematika
                    // PENTING: eval() berbahaya untuk input user, tapi umum digunakan di kalkulator sederhana.
                    let result = eval(display.value
                        .replace(/%/g, '/100') // Mengganti simbol '%' dengan '/100' untuk perhitungan persentase
                    ); 
                    
                    // Memastikan hasil valid (bukan Infinity atau NaN) dan menampilkannya
                    if (isFinite(result)) {
                        display.value = parseFloat(result.toFixed(10)); // Membatasi desimal untuk menghindari error floating point
                        changeImage('success'); // Mengubah status gambar menjadi sukses
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); // Mengubah status gambar menjadi error
                    setTimeout(clearDisplay, 1500);
                }
            }


            // Menambahkan event listener ke setiap tombol kalkulator
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    // Mendapatkan nilai dari atribut 'data-value' tombol yang diklik
                    const value = button.getAttribute('data-value');

                    // Logika utama berdasarkan nilai tombol (C, DEL, =, default)
                    switch(value) {
                        case 'C':
                            // Tombol Clear (C)
                            clearDisplay();
                            break;
                        case 'DEL':
                            // Tombol Delete (DEL)
                            deleteLastChar();
                            break;
                        case '=':
                            // Tombol Equal (=)
                            calculateResult();
                            break;
                        default:
                            // Tombol Angka dan Operator (+, -, *, /, ., %)
                            // Jika ada hasil sukses/error sebelumnya, hapus tampilan sebelum menambahkan nilai baru
                            if (display.value === 'Error' || display.value === 'Kosong!' || statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            // Menambahkan dukungan input keyboard
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                // Memproses angka, desimal, dan operator
                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (display.value === 'Error' || display.value === 'Kosong!' || statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } 
                // Memproses tombol Enter/Equal
                else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } 
                // Memproses tombol Backspace/Delete
                else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } 
                // Memproses tombol Escape/C untuk Clear
                else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
