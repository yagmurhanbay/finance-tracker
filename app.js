let islemler = JSON.parse(localStorage.getItem("islemler")) || [];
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
  localStorage.setItem("islemler", JSON.stringify(islemler));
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

    const sil = document.createElement("button");
    sil.textContent = "✕";
    sil.classList.add("sil");

    li.append(isim, tutar, sil);

    li.dataset.id = islem.id;
    liste.append(li);
  });

  document.querySelector("#bos-mesaj").style.display =
    islemler.length === 0 ? "block" : "none";
      const gelir = islemler
    .filter((i) => i.tur === "gelir")
    .reduce((toplam, i) => toplam + i.tutar, 0);

  const gider = islemler
    .filter((i) => i.tur === "gider")
    .reduce((toplam, i) => toplam + i.tutar, 0);

  const bakiye = gelir - gider;

  document.querySelector("#gelir").textContent = gelir;
  document.querySelector("#gider").textContent = gider;
  document.querySelector("#bakiye").textContent = bakiye;
}
document.querySelector("#liste").addEventListener("click", (e) => {
  if (!e.target.classList.contains("sil")) return;

  const id = Number(e.target.closest("li").dataset.id);
  islemler = islemler.filter((i) => i.id !== id);
  ekranaBas();
});
ekranaBas();