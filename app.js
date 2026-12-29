var varsayilanFotolar = [
  { id: 1, baslik: "Kır Düğünü", kat: "Düğün", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80" },
  { id: 2, baslik: "Gelin & Damat", kat: "Düğün", url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80" },
  { id: 3, baslik: "Nişan Yüzük", kat: "Nişan", url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80" },
  { id: 4, baslik: "Gün Batımı", kat: "Dış Çekim", url: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80" },
  { id: 5, baslik: "Doğal Portre", kat: "Portre", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80" },
  { id: 6, baslik: "Çift Çekimi", kat: "Dış Çekim", url: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80" }
];

var varsayilanBilgi = {
  tel: "0555 000 00 00",
  mail: "iletisim@burakjfoto.com",
  insta: "@burakjfoto",
  sehir: "Karaman / Ermenek ve Çevresi"
};

var fotolar = JSON.parse(localStorage.getItem("bj_fotolar")) || varsayilanFotolar;
var bilgi = JSON.parse(localStorage.getItem("bj_bilgi")) || varsayilanBilgi;
var talepler = JSON.parse(localStorage.getItem("bj_talepler")) || [];
var aktifKat = "Tümü";
var girisYapildi = sessionStorage.getItem("bj_admin") === "1";

function kaydet() {
  localStorage.setItem("bj_fotolar", JSON.stringify(fotolar));
  localStorage.setItem("bj_bilgi", JSON.stringify(bilgi));
  localStorage.setItem("bj_talepler", JSON.stringify(talepler));
}

function galeriCiz() {
  var galeri = document.getElementById("galeri");
  galeri.innerHTML = "";
  var liste = aktifKat === "Tümü" ? fotolar : fotolar.filter(function(f) { return f.kat === aktifKat; });

  liste.forEach(function(f) {
    var kart = document.createElement("div");
    kart.className = "foto-kart";
    kart.innerHTML = '<img src="' + f.url + '" alt="' + f.baslik + '"><div><strong>' + f.baslik + '</strong><span>' + f.kat + '</span></div>';
    kart.onclick = function() {
      document.getElementById("buyukFoto").src = f.url;
      document.getElementById("buyukYazi").textContent = f.baslik + " — " + f.kat;
      document.getElementById("fotoModal").classList.remove("gizli");
    };
    galeri.appendChild(kart);
  });
}

function bilgiCiz() {
  document.getElementById("bilgiTel").textContent = bilgi.tel;
  document.getElementById("bilgiMail").textContent = bilgi.mail;
  document.getElementById("bilgiInsta").textContent = bilgi.insta;
  document.getElementById("bilgiSehir").textContent = bilgi.sehir;
  document.getElementById("eTel").value = bilgi.tel;
  document.getElementById("eMail").value = bilgi.mail;
  document.getElementById("eInsta").value = bilgi.insta;
  document.getElementById("eSehir").value = bilgi.sehir;
}

function qrCiz() {
  var adres = window.location.href.split("#")[0];
  var qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(adres);
  document.getElementById("qrResim").src = qrUrl;
  document.getElementById("qrIndir").href = qrUrl;
}

function adminCiz() {
  document.getElementById("girisForm").classList.toggle("gizli", girisYapildi);
  document.getElementById("adminIcerik").classList.toggle("gizli", !girisYapildi);
  if (!girisYapildi) return;

  var fListe = document.getElementById("adminFotoListe");
  fListe.innerHTML = "";
  fotolar.forEach(function(f) {
    var satir = document.createElement("div");
    satir.className = "satir";
    satir.innerHTML = "<span>" + f.baslik + " (" + f.kat + ")</span>";
    var sil = document.createElement("button");
    sil.textContent = "Sil";
    sil.className = "buton-kucuk";
    sil.onclick = function() {
      fotolar = fotolar.filter(function(x) { return x.id !== f.id; });
      kaydet(); galeriCiz(); adminCiz();
    };
    satir.appendChild(sil);
    fListe.appendChild(satir);
  });

  var tListe = document.getElementById("adminTalepListe");
  tListe.innerHTML = talepler.length ? "" : "<p class='soluk'>Talep yok.</p>";
  talepler.forEach(function(t) {
    var satir = document.createElement("div");
    satir.className = "satir";
    satir.innerHTML = "<span><strong>" + t.ad + "</strong> — " + t.tel + " (" + t.tur + ")<br>" + t.not + "</span>";
    tListe.appendChild(satir);
  });
}

document.getElementById("filtreler").onclick = function(e) {
  if (!e.target.dataset.kat) return;
  aktifKat = e.target.dataset.kat;
  document.querySelectorAll(".filtre").forEach(function(b) { b.classList.remove("aktif"); });
  e.target.classList.add("aktif");
  galeriCiz();
};

document.getElementById("talepForm").onsubmit = function(e) {
  e.preventDefault();
  talepler.unshift({
    ad: document.getElementById("ad").value,
    tel: document.getElementById("tel").value,
    tur: document.getElementById("tur").value,
    not: document.getElementById("not").value
  });
  kaydet();
  e.target.reset();
  document.getElementById("formMesaj").textContent = "Talebiniz alındı.";
};

document.getElementById("fotoKapat").onclick = function() { document.getElementById("fotoModal").classList.add("gizli"); };
document.getElementById("adminAc").onclick = function() { adminCiz(); document.getElementById("adminModal").classList.remove("gizli"); };
document.getElementById("adminKapat").onclick = function() { document.getElementById("adminModal").classList.add("gizli"); };

document.getElementById("girisForm").onsubmit = function(e) {
  e.preventDefault();
  if (document.getElementById("kadi").value === "admin" && document.getElementById("sifre").value === "burak") {
    girisYapildi = true;
    sessionStorage.setItem("bj_admin", "1");
    document.getElementById("girisHata").textContent = "";
    adminCiz();
  } else {
    document.getElementById("girisHata").textContent = "Hatalı kullanıcı adı veya şifre.";
  }
};

document.getElementById("cikisBtn").onclick = function() {
  girisYapildi = false;
  sessionStorage.removeItem("bj_admin");
  adminCiz();
};

document.getElementById("fotoEkleForm").onsubmit = function(e) {
  e.preventDefault();
  fotolar.unshift({
    id: Date.now(),
    baslik: document.getElementById("yeniBaslik").value,
    kat: document.getElementById("yeniKat").value,
    url: document.getElementById("yeniUrl").value
  });
  kaydet(); e.target.reset(); galeriCiz(); adminCiz();
};

document.getElementById("bilgiForm").onsubmit = function(e) {
  e.preventDefault();
  bilgi = {
    tel: document.getElementById("eTel").value,
    mail: document.getElementById("eMail").value,
    insta: document.getElementById("eInsta").value,
    sehir: document.getElementById("eSehir").value
  };
  kaydet(); bilgiCiz();
};

galeriCiz();
bilgiCiz();
qrCiz();
