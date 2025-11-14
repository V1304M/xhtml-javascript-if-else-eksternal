function checkAgeGender() {
  var umur = prompt("Masukkan umur Anda:");
  var jenisKelamin = prompt("Masukkan jenis kelamin (M/F):");

  umur = parseInt(umur);

  if (umur >= 17 && jenisKelamin === "M") {
      alert("Anda laki-laki dewasa.");
  } else if (umur >= 17 && jenisKelamin === "F") {
      alert("Anda perempuan dewasa.");
  } else if (umur < 17 && jenisKelamin === "M") {
      alert("Anda laki-laki belum dewasa.");
  } else if (umur < 17 && jenisKelamin === "F") {
      alert("Anda perempuan belum dewasa.");
  } else {
      alert("Input tidak valid.");
  }
}