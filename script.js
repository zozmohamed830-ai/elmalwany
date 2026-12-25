const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const profileImage = document.querySelector('#profileImage');
const avatarFallback = document.querySelector('#avatarFallback');
const profileImageInput = document.querySelector('#profileImageInput');

if (profileImage) {
  profileImage.addEventListener('error', () => {
    profileImage.hidden = true;
    if (avatarFallback) avatarFallback.hidden = false;
  });

  profileImage.addEventListener('load', () => {
    profileImage.hidden = false;
    if (avatarFallback) avatarFallback.hidden = true;
  });
}

profileImageInput?.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file || !profileImage) return;

  const reader = new FileReader();
  reader.addEventListener('load', () => {
    profileImage.src = reader.result;
  });
  reader.readAsDataURL(file);
});

const toast = document.querySelector('.toast');
const streamStatus = document.querySelector('#streamStatus');
const statusText = streamStatus?.querySelector('.status-text');
const profileDot = document.querySelector('.online-dot');
const kickStatusText = document.querySelector('#kickStatusText');
let toastTimer;

function setKickStatus(isLive) {
  streamStatus?.classList.toggle('live', isLive);
  streamStatus?.classList.toggle('offline', !isLive);
  profileDot?.classList.toggle('live', isLive);

  if (statusText) {
    statusText.textContent = isLive ? 'LIVE — البث شغال الآن' : 'OFFLINE — البث متوقف الآن';
  }

  if (kickStatusText) {
    kickStatusText.textContent = isLive ? '🔴 البث مباشر الآن' : 'البث غير متصل الآن';
  }

  if (profileDot) {
    profileDot.title = isLive ? 'البث مباشر الآن' : 'البث متوقف الآن';
  }
}

async function checkKickStatus() {
  try {
    const response = await fetch('https://kick.com/api/v2/channels/7amza-mo', {
      headers: { Accept: 'application/json' },
      cache: 'no-store'
    });

    if (!response.ok) throw new Error(`Kick returned ${response.status}`);

    const channel = await response.json();
    setKickStatus(Boolean(channel.livestream));
  } catch (error) {
    setKickStatus(false);
  }
}

checkKickStatus();
setInterval(checkKickStatus, 60_000);

document.querySelectorAll('.link-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (card.getAttribute('href') === '#') {
      event.preventDefault();
      const platform = card.dataset.platform;
      if (toast) {
        toast.textContent = `أضف رابط ${platform} الرسمي أولًا`;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
      }
    }
  });
});
