const lahan = [
    ["subur","kering","subur","subur"],
    ["tandus","kering","kering","subur"],
    ["subur","subur","subur","kering"],
    ["kering","kering","kering","kering"]
];

const weather = { temperature: 28, humidity: 55, windSpeed: 12 };

function isWeatherSuitable(w) {
    return w.temperature >= 20 && w.temperature <= 30 && w.humidity > 50 && w.windSpeed < 15;
}

// kondisi lahan
lahan.forEach((baris, i) => {
    const suburCount = baris.filter(petak => petak === "subur").length;
    if ((suburCount / baris.length) * 100 < 50) {
        lahan[i] = Array(baris.length).fill("kering");
    }
});

// Hitung total petak subur
const totalPetakSubur = lahan.flat().filter(p => p === "subur").length;
const cocokTanam = isWeatherSuitable(weather);
const totalPetakDitanami = cocokTanam ? totalPetakSubur : 0;

// kondisi lahan
console.log("\nKondisi Lahan :");
console.table(lahan);

// cuaca
console.log("\nCuaca Saat Ini:");
console.log(`Suhu             : ${weather.temperature}°C`);
console.log(`Kelembapan       : ${weather.humidity}%`);
console.log(`Kecepatan Angin  : ${weather.windSpeed} km/h`);

// hasil akhir
console.log(`\nTotal petak subur                 : ${totalPetakSubur}`);
console.log(`Jumlah lahan yang cocok ditanam   : ${totalPetakSubur}`);
console.log(`Total petak yang ditanami         : ${totalPetakDitanami}`);

if (cocokTanam) {
    console.log("🌱Cuaca cocok untuk bercocok tanam.");
} else {
    console.log("Cuaca tidak cocok untuk bercocok tanam.");
}
