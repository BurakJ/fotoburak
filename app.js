const DEFAULT_PHOTOS = [
  {
    id: 'p1',
    title: 'Kır Düğünü — İlk Dans',
    category: 'Düğün',
    url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'p2',
    title: 'Gelin & Damat Portre',
    category: 'Düğün',
    url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'p3',
    title: 'Nişan Yüzük Detayı',
    category: 'Nişan',
    url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'p4',
    title: 'Gün Batımı Dış Çekim',
    category: 'Dış Çekim',
    url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'p5',
    title: 'Doğal Işık Portre',
    category: 'Portre',
    url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'p6',
    title: 'Şehir İçi Çift Çekimi',
    category: 'Dış Çekim',
    url: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80'
  }
];

const DEFAULT_INFO = {
  phone: '0555 000 00 00',
  email: 'iletisim@burakjfoto.com',
  insta: '@burakjfoto',
  city: 'Ankara'
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let photos = readStorage('burakj_photos', DEFAULT_PHOTOS);
let info = readStorage('burakj_info', DEFAULT_INFO);
let requests = readStorage('burakj_requests', []);
let activeCategory = 'Tümü';
let isAdmin = sessionStorage.getItem('burakj_admin') === '1';

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';
  const list = activeCategory === 'Tümü'
    ? photos
    : photos.filter(p => p.category === activeCategory);

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.innerHTML =
      '<img src="' + item.url + '" alt="' + item.title + '" loading="lazy" />' +
      '<div class="photo-meta"><strong>' + item.title + '</strong><span>' + item.category + '</span></div>';
    card.addEventListener('click', () => openLightbox(item));
    grid.appendChild(card);
  });
}

function renderInfo() {
  document.getElementById('infoPhone').textContent = info.phone;
  document.getElementById('infoEmail').textContent = info.email;
  document.getElementById('infoInsta').textContent = info.insta;
  document.getElementById('infoCity').textContent = info.city;

  document.getElementById('editPhone').value = info.phone;
  document.getElementById('editEmail').value = info.email;
  document.getElementById('editInsta').value = info.insta;
  document.getElementById('editCity').value = info.city;
}

function renderQr() {
  const siteUrl = window.location.href.split('#')[0];
  const qrSrc = 'https://api.qrserver.com/v1/create-qr-code/?size=420x420&data=' + encodeURIComponent(siteUrl);
  document.getElementById('qrUrlText').textContent = siteUrl;
  document.getElementById('qrImage').src = qrSrc;
  document.getElementById('downloadQrBtn').href = qrSrc;
}

function openLightbox(item) {
  document.getElementById('lightboxImg').src = item.url;
  document.getElementById('lightboxCaption').textContent = item.title + ' — ' + item.category;
  document.getElementById('lightboxModal').classList.remove('hidden');
}

function renderAdminLists() {
  const photoList = document.getElementById('adminPhotoList');
  photoList.innerHTML = '';
  photos.forEach(item => {
    const row = document.createElement('div');
    row.className = 'admin-item';
    row.innerHTML = '<span>' + item.title + ' (' + item.category + ')</span>';
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'del-btn';
    del.textContent = 'Sil';
    del.addEventListener('click', () => {
      photos = photos.filter(p => p.id !== item.id);
      saveStorage('burakj_photos', photos);
      renderGallery();
      renderAdminLists();
    });
    row.appendChild(del);
    photoList.appendChild(row);
  });

  const reqList = document.getElementById('adminReqList');
  reqList.innerHTML = '';
  if (requests.length === 0) {
    reqList.innerHTML = '<p class="muted">Henüz talep yok.</p>';
    return;
  }
  requests.forEach(r => {
    const row = document.createElement('div');
    row.className = 'admin-item';
    row.innerHTML = '<span><strong>' + r.name + '</strong> — ' + r.phone + ' (' + r.type + ')<br><small class="muted">' + (r.note || '') + '</small></span>';
    reqList.appendChild(row);
  });
}

function syncAdminView() {
  document.getElementById('loginForm').classList.toggle('hidden', isAdmin);
  document.getElementById('adminBody').classList.toggle('hidden', !isAdmin);
  if (isAdmin) renderAdminLists();
}

document.getElementById('filterBar').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery();
});

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const entry = {
    id: String(Date.now()),
    name: document.getElementById('reqName').value.trim(),
    phone: document.getElementById('reqPhone').value.trim(),
    type: document.getElementById('reqType').value,
    note: document.getElementById('reqNote').value.trim()
  };
  requests.unshift(entry);
  saveStorage('burakj_requests', requests);
  e.target.reset();
  document.getElementById('contactMsg').textContent = 'Talebiniz alındı, en kısa sürede dönüş yapılacaktır.';
});

document.getElementById('closeLightbox').addEventListener('click', () => {
  document.getElementById('lightboxModal').classList.add('hidden');
});

document.getElementById('openAdminBtn').addEventListener('click', () => {
  syncAdminView();
  document.getElementById('adminModal').classList.remove('hidden');
});

document.getElementById('closeAdmin').addEventListener('click', () => {
  document.getElementById('adminModal').classList.add('hidden');
});

document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  if (u === 'admin' && p === 'burak') {
    isAdmin = true;
    sessionStorage.setItem('burakj_admin', '1');
    document.getElementById('loginMsg').textContent = '';
    syncAdminView();
  } else {
    document.getElementById('loginMsg').textContent = 'Kullanıcı adı veya şifre hatalı.';
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  isAdmin = false;
  sessionStorage.removeItem('burakj_admin');
  syncAdminView();
});

document.getElementById('addPhotoForm').addEventListener('submit', e => {
  e.preventDefault();
  const item = {
    id: String(Date.now()),
    title: document.getElementById('newPhotoTitle').value.trim(),
    category: document.getElementById('newPhotoCat').value,
    url: document.getElementById('newPhotoUrl').value.trim()
  };
  photos.unshift(item);
  saveStorage('burakj_photos', photos);
  e.target.reset();
  renderGallery();
  renderAdminLists();
});

document.getElementById('editInfoForm').addEventListener('submit', e => {
  e.preventDefault();
  info = {
    phone: document.getElementById('editPhone').value.trim(),
    email: document.getElementById('editEmail').value.trim(),
    insta: document.getElementById('editInsta').value.trim(),
    city: document.getElementById('editCity').value.trim()
  };
  saveStorage('burakj_info', info);
  renderInfo();
});

renderGallery();
renderInfo();
renderQr();
