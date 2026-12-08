// Personalisasi nama tamu dari link: https://domain-anda.pages.dev/?to=Nama+Tamu
const params = new URLSearchParams(window.location.search);
const guestName = (params.get('to') || '').trim().slice(0, 100);

// textContent mencegah nama tamu diperlakukan sebagai HTML.
const guestElement = document.getElementById('guestCover');
if (guestElement) guestElement.textContent = guestName || 'Tamu Undangan';

// Buka undangan
document.getElementById('openInvite')?.addEventListener('click', () => {
  document.getElementById('cover')?.classList.add('hidden');
  document.getElementById('invitation')?.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Hitung mundur menuju akad: 20 Desember 2026
const weddingDate = new Date('2026-12-20T00:00:00+07:00').getTime();
function updateCountdown() {
  const remaining = Math.max(0, weddingDate - Date.now());
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value).padStart(2, '0');
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Musik gamelan: mulai hanya setelah pengunjung menekan tombol.
let audio;
let isPlaying = false;
document.getElementById('musicToggle')?.addEventListener('click', async () => {
  const label = document.querySelector('#musicToggle small');
  if (!audio) {
    audio = new Audio('/music.mp3');
    audio.loop = true;
  }
  try {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
    } else {
      await audio.play();
      isPlaying = true;
    }
  } catch (error) {
    isPlaying = false;
    if (label) label.textContent = 'Musik tidak tersedia';
    return;
  }
  if (label) label.textContent = isPlaying ? 'Musik: ON' : 'Musik: OFF';
});

// Bagikan undangan. Nama tamu ikut terbawa saat membagikan link.
const shareLink = document.getElementById('waShare');
if (shareLink) {
  const personalizedUrl = new URL(window.location.href);
  if (guestName) personalizedUrl.searchParams.set('to', guestName);
  const message = `Undangan Pernikahan Rozikin & Reva${guestName ? ` untuk ${guestName}` : ''}: ${personalizedUrl.href}`;
  shareLink.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
}
