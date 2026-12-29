var $ = function(id) { return document.getElementById(id); };
var ilkFoto = [
  { id: 1, b: "Kır Düğünü", k: "Düğün", u: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80" },
  { id: 2, b: "Gelin & Damat", k: "Düğün", u: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80" },
  { id: 3, b: "Nişan Yüzük", k: "Nişan", u: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80" },
  { id: 4, b: "Gün Batımı", k: "Dış Çekim", u: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80" },
  { id: 5, b: "Doğal Portre", k: "Portre", u: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80" },
  { id: 6, b: "Çift Çekimi", k: "Dış Çekim", u: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80" }
];
var ilkBilgi = { tel: "0535 031 3965", mail: "burak@mail.com", sehir: "Karaman / Ermenek ve Çevresi" };

var fotolar = JSON.parse(localStorage.getItem("bj_f")) || ilkFoto;
var bilgi = JSON.parse(localStorage.getItem("bj_b")) || ilkBilgi;
var talepler = JSON.parse(localStorage.getItem("bj_t")) || [];
var kat = "Tümü";
var admin = sessionStorage.getItem("bj_a") === "1";

function kaydet() {
  localStorage.setItem("bj_f", JSON.stringify(fotolar));
  localStorage.setItem("bj_b", JSON.stringify(bilgi));
  localStorage.setItem("bj_t", JSON.stringify(talepler));
}

function galeriCiz() {
  $("galeri").innerHTML = "";
  fotolar.filter(function(f) { return kat === "Tümü" || f.k === kat; }).forEach(function(f) {
    var d = document.createElement("div");
    d.className = "foto";
    d.innerHTML = '<img src="' + f.u + '" alt="' + f.b + '"><div><b>' + f.b + '</b><small>' + f.k + '</small></div>';
    d.onclick = function() { $("buyukFoto").src = f.u; $("buyukYazi").textContent = f.b + " — " + f.k; $("fotoModal").classList.remove("gizli"); };
    $("galeri").appendChild(d);
  });
}

function bilgiCiz() {
  $("bTel").textContent = $("eTel").value = bilgi.tel;
  $("bMail").textContent = $("eMail").value = bilgi.mail;
  $("bSehir").textContent = $("eSehir").value = bilgi.sehir;
}

function adminCiz() {
  $("girisForm").classList.toggle("gizli", admin);
  $("adminIc").classList.toggle("gizli", !admin);
  if (!admin) return;
  $("aFoto").innerHTML = "";
  fotolar.forEach(function(f) {
    var r = document.createElement("div");
    r.className = "satir";
    r.innerHTML = "<span>" + f.b + " (" + f.k + ")</span>";
    var s = document.createElement("button");
    s.className = "kucuk"; s.textContent = "Sil";
    s.onclick = function() { fotolar = fotolar.filter(function(x) { return x.id !== f.id; }); kaydet(); galeriCiz(); adminCiz(); };
    r.appendChild(s); $("aFoto").appendChild(r);
  });
  $("aTalep").innerHTML = talepler.length
    ? talepler.map(function(t) { return '<div class="satir"><span><b>' + t.ad + '</b> — ' + t.tel + ' (' + t.tur + ')<br>' + t.not + '</span></div>'; }).join("")
    : "<small>Talep yok.</small>";
}

var qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(location.href.split("#")[0]);
$("qrImg").src = $("qrIndir").href = qrUrl;

$("filtreler").onclick = function(e) {
  if (!e.target.dataset.k) return;
  kat = e.target.dataset.k;
  document.querySelectorAll(".filtre").forEach(function(b) { b.classList.remove("aktif"); });
  e.target.classList.add("aktif"); galeriCiz();
};
$("talepForm").onsubmit = function(e) {
  e.preventDefault();
  talepler.unshift({ ad: $("ad").value, tel: $("tel").value, tur: $("tur").value, not: $("not").value });
  kaydet(); e.target.reset(); $("formMsg").textContent = "Talebiniz alındı.";
};
$("fotoKapat").onclick = function() { $("fotoModal").classList.add("gizli"); };
$("adminAc").onclick = function() { adminCiz(); $("adminModal").classList.remove("gizli"); };
$("adminKapat").onclick = function() { $("adminModal").classList.add("gizli"); };
$("girisForm").onsubmit = function(e) {
  e.preventDefault();
  if ($("kadi").value === "admin" && $("sifre").value === "burak") { admin = true; sessionStorage.setItem("bj_a", "1"); $("hata").textContent = ""; adminCiz(); }
  else $("hata").textContent = "Hatalı giriş.";
};
$("cikis").onclick = function() { admin = false; sessionStorage.removeItem("bj_a"); adminCiz(); };
$("ekleForm").onsubmit = function(e) {
  e.preventDefault();
  fotolar.unshift({ id: Date.now(), b: $("yBaslik").value, k: $("yKat").value, u: $("yUrl").value });
  kaydet(); e.target.reset(); galeriCiz(); adminCiz();
};
$("bilgiForm").onsubmit = function(e) {
  e.preventDefault();
  bilgi = { tel: $("eTel").value, mail: $("eMail").value, sehir: $("eSehir").value };
  kaydet(); bilgiCiz();
};

galeriCiz(); bilgiCiz();
