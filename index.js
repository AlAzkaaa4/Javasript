function tampil() {
    let teks = document.getElementById("inputTeks").value;
    let output = document.getElementById("output");

    if (teks.trim() !== "") {
        output.innerText = "Isi: " + teks;
    } else {
        output.innerText = "Input masih kosong.";
    }
}