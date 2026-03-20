<?php

declare(strict_types=1);

function quiz_questions(): array
{
    return [
        [
            'id' => 1,
            'question' => 'Saat siswi lewat lalu ada komentar tubuh bernada melecehkan dan teman-temannya tertawa. Ini termasuk?',
            'options' => [
                'A. Candaan biasa antar siswa',
                'B. Komentar wajar selama tidak menyentuh',
                'C. Perilaku yang termasuk kekerasan seksual verbal',
                'D. Tidak masalah jika hanya sekali',
            ],
            'correct' => 'C. Perilaku yang termasuk kekerasan seksual verbal',
            'explanation' => 'Komentar melecehkan tubuh termasuk pelecehan verbal walau tanpa kontak fisik.',
        ],
        [
            'id' => 2,
            'question' => 'Foto teman diberi komentar seksual lalu disebarkan tanpa izin. Masalah utamanya?',
            'options' => [
                'A. Menyebarkan foto dengan komentar bernuansa seksual tanpa persetujuan',
                'B. Mengambil foto teman tanpa izin',
                'C. Bercanda di grup kelas',
                'D. Menggunakan media sosial saat jam sekolah',
            ],
            'correct' => 'A. Menyebarkan foto dengan komentar bernuansa seksual tanpa persetujuan',
            'explanation' => 'Ini termasuk kekerasan seksual digital karena tanpa persetujuan korban.',
        ],
        [
            'id' => 3,
            'question' => 'Candaan seksual di sekolah dibiarkan sampai jadi sentuhan tidak pantas. Faktor penyebab utama?',
            'options' => [
                'A. Kurangnya pengawasan guru saja',
                'B. Budaya bercanda yang menormalisasi pelecehan',
                'C. Karena siswa masih remaja',
                'D. Karena teman perempuan tidak menegur',
            ],
            'correct' => 'B. Budaya bercanda yang menormalisasi pelecehan',
            'explanation' => 'Normalisasi candaan seksual membuat pelaku makin berani melakukan pelecehan.',
        ],
        [
            'id' => 4,
            'question' => 'Korban jadi sering absen, malu, dan menarik diri setelah dilecehkan verbal. Dampak paling terlihat?',
            'options' => [
                'A. Dampak ekonomi',
                'B. Dampak fisik langsung',
                'C. Dampak hukum',
                'D. Dampak sosial dan psikologis',
            ],
            'correct' => 'D. Dampak sosial dan psikologis',
            'explanation' => 'Korban bisa mengalami kecemasan, isolasi sosial, dan gangguan mental.',
        ],
        [
            'id' => 5,
            'question' => 'Saat foto bersama ada yang merangkul pinggang tanpa izin dan korban tidak nyaman. Langkah paling tepat?',
            'options' => [
                'A. Diam saja',
                'B. Menghindar tanpa berkata apa-apa',
                'C. Mengatakan dengan tegas bahwa ia tidak nyaman',
                'D. Menertawakan situasi',
            ],
            'correct' => 'C. Mengatakan dengan tegas bahwa ia tidak nyaman',
            'explanation' => 'Body boundaries artinya berani menyatakan batas kenyamanan tubuh.',
        ],
        [
            'id' => 6,
            'question' => 'Pacar menekan emosional: Kalau sayang harus nurut. Ini termasuk?',
            'options' => [
                'A. Tekanan emosional untuk melakukan hal yang tidak diinginkan',
                'B. Ajakan pacaran biasa',
                'C. Masalah komunikasi pasangan',
                'D. Kesalahpahaman',
            ],
            'correct' => 'A. Tekanan emosional untuk melakukan hal yang tidak diinginkan',
            'explanation' => 'Memaksa secara emosional termasuk kekerasan seksual dalam pacaran.',
        ],
        [
            'id' => 7,
            'question' => 'Orang baru di media sosial meminta foto pribadi. Keputusan aman?',
            'options' => [
                'A. Mengirim foto agar tidak dianggap sombong',
                'B. Mengirim foto tanpa wajah',
                'C. Menolak dan menghentikan percakapan',
                'D. Mengirim foto sekali lihat',
            ],
            'correct' => 'C. Menolak dan menghentikan percakapan',
            'explanation' => 'Foto pribadi bisa disalahgunakan, jadi paling aman menolak.',
        ],
        [
            'id' => 8,
            'question' => 'Teman sering diganggu senior dan takut melapor. Sebagai teman, langkah terbaik?',
            'options' => [
                'A. Diam saja',
                'B. Membalas perlakuan senior',
                'C. Menemani ke mana pun',
                'D. Membantu teman melapor ke guru BK atau pihak sekolah',
            ],
            'correct' => 'D. Membantu teman melapor ke guru BK atau pihak sekolah',
            'explanation' => 'Pelaporan resmi membantu menghentikan kekerasan dan melindungi korban.',
        ],
        [
            'id' => 9,
            'question' => 'Korban takut cerita karena merasa akan disalahkan. Hak korban sebenarnya?',
            'options' => [
                'A. Hak untuk disalahkan',
                'B. Hak untuk didukung dan dilindungi',
                'C. Hak merahasiakan kejadian selamanya',
                'D. Hak menyelesaikan sendiri',
            ],
            'correct' => 'B. Hak untuk didukung dan dilindungi',
            'explanation' => 'Korban berhak perlindungan, dukungan, dan penanganan aman tanpa disalahkan.',
        ],
        [
            'id' => 10,
            'question' => 'Temanmu cerita mengalami pelecehan seksual dan terlihat takut. Respons paling tepat?',
            'options' => [
                'A. Mendengarkan dengan empati dan membantu mencari bantuan',
                'B. Menyalahkan karena tidak berhati-hati',
                'C. Menyuruh melupakan kejadian',
                'D. Menyebarkan cerita agar pelaku dipermalukan',
            ],
            'correct' => 'A. Mendengarkan dengan empati dan membantu mencari bantuan',
            'explanation' => 'Dukungan sosial sangat penting dalam proses pemulihan korban.',
        ],
    ];
}
