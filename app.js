let islemler = [];
const form = document.querySelector("#form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const islem = {
     id: Date.now(),
     aciklama: document.querySelector("#aciklama").value,
     tutar: Number(document.querySelector("#tutar").value),
     tur: document.querySelector("#tur").value,
    };
    islemler.push(islem);
    ekranaBas();
    form.reset();
});

function ekranaBas() {
  const liste = document.querySelector("#liste");
  liste.innerHTML = "";

  islemler.forEach((islem) => {
    const li = document.createElement("li");

    const isim = document.createElement("span");
    isim.textContent = islem.aciklama;

    const tutar = document.createElement("span");
    const isaret = islem.tur === "gelir" ? "+" : "-";
    tutar.textContent = `${isaret}${islem.tutar} ₺`;
    tutar.classList.add(islem.tur);

    li.append(isim, tutar);
    li.dataset.id = islem.id;
    liste.append(li);
  });

  document.querySelector("#bos-mesaj").style.display =
    islemler.length === 0 ? "block" : "none";
}