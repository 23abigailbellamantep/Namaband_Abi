// Database Nama Band berdasarkan Genre
const nameDatabase = {
    rock: [
        "The Velvet Crows",
        "Electric Sunrise",
        "Fading Echoes",
        "The Neon Ghosts",
        "Stereo Zenith",
        "Rift Riders",
        "Analog Heartbeat",
        "Crimson Haze"
    ],
    pop: [
        "Summer Parade",
        "Midnight Bloom",
        "Cloud Nine Theory",
        "Aqua Dreams",
        "Luminous Wave",
        "The Pastel Skies",
        "Aura Pulse",
        "Echo Street"
    ],
    metal: [
        "Abyssal Fury",
        "Iron Sacrament",
        "Void Ritual",
        "Necrotic Strain",
        "Grave Descent",
        "Silent Cataclysm",
        "Blood Torrent",
        "The Fifth Seal"
    ],
    electronic: [
        "Synth Spectrum",
        "Gridlock Pulse",
        "Cybernetic Bliss",
        "Circuit Flow",
        "Digital Bloom",
        "The Glitch Theory",
        "Phase Shift",
        "Vapor Grid"
    ],
    hiphop: [
        "The Concrete Poets",
        "Soul Cypher",
        "Blueprint Verse",
        "Rhyme Architects",
        "The 90's Flow",
        "Abstract Beats",
        "The Corner Muse",
        "Lyric Zenith"
    ]
};

const categorySelect = document.getElementById('category-select');
const generateBtn = document.getElementById('generate-btn');
const nameDisplay = document.getElementById('name-display');
const copyBtn = document.getElementById('copy-btn');

/**
 * Fungsi untuk memilih nama acak berdasarkan genre yang dipilih.
 */
function generateName() {
    const selectedCategory = categorySelect.value;
    const names = nameDatabase[selectedCategory];

    if (!names || names.length === 0) {
        nameDisplay.textContent = "Data tidak ditemukan untuk genre ini.";
        copyBtn.disabled = true;
        return;
    }

    // Mendapatkan indeks acak
    const randomIndex = Math.floor(Math.random() * names.length);
    const newName = names[randomIndex];

    // Tampilkan nama
    nameDisplay.textContent = newName;
    
    // Aktifkan tombol copy
    copyBtn.disabled = false;
    copyBtn.textContent = 'Salin Nama';
    copyBtn.style.backgroundColor = '#5e5e5e'; 
    copyBtn.style.color = 'white';
}

/**
 * Fungsi untuk menyalin teks yang ditampilkan ke clipboard.
 */
function copyName() {
    const nameToCopy = nameDisplay.textContent;
    
    // Gunakan Clipboard API modern
    navigator.clipboard.writeText(nameToCopy).then(() => {
        // Beri feedback visual
        copyBtn.textContent = 'Tersalin! ✅';
        copyBtn.style.backgroundColor = '#39FF14'; 
        copyBtn.style.color = '#1A1A1A';
        
        // Reset tombol setelah 2 detik
        setTimeout(() => {
            copyBtn.textContent = 'Salin Nama';
            copyBtn.style.backgroundColor = '#5e5e5e';
            copyBtn.style.color = 'white';
        }, 2000);

    }).catch(err => {
        alert('Gagal menyalin teks: ' + err);
    });
}

// Menambahkan Event Listeners
generateBtn.addEventListener('click', generateName);
copyBtn.addEventListener('click', copyName);

// Panggil generateName pertama kali agar halaman tidak kosong
document.addEventListener('DOMContentLoaded', generateName);