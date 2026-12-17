
const blowButton = document.getElementById("blowButton");
const flame = document.getElementById("flame");
const instruction = document.getElementById("instruction");
const loveMessage = document.getElementById("loveMessage");

blowButton.addEventListener("click", () => {
  // Padamkan api lilin
  flame.classList.add("out");

  // Ubah instruksi
  instruction.textContent =
    "Semoga semua doa dan harapanmu terkabul. 💗";

  // Ubah tombol
  blowButton.textContent = "Happy Birthday, Sayang! ❤️";
  blowButton.disabled = true;

  // Tampilkan surat romantis
  loveMessage.classList.remove("hidden");

  // Arahkan perhatian ke surat
  setTimeout(() => {
    loveMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 200);
});
