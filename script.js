const screens = {
  spaces: {src:'assets/comatch-spaces.png',alt:'CoMatch NOC Space showing membership navigation and the new-post composer',caption:'Spaces organise communities with membership navigation and a place to create recruitment posts.'},
  posts: {src:'assets/comatch-posts.png',alt:'CoMatch recruitment post showing an event image, a UX designer request, and commitment level',caption:'Recruitment posts describe opportunities, open roles, and commitment levels.'},
  chat: {src:'assets/comatch-chat.png',alt:'CoMatch real-time chat workspace with a conversation list and message thread',caption:'One-to-one messaging helps potential teammates start a conversation.'},
  profile: {src:'assets/comatch-profile.png',alt:'CoMatch profile showing a cover image, avatar, university, technical skills, and preferred roles',caption:'Profiles introduce members through their university, technical skills, and preferred roles.'}
};
const screenImage = document.querySelector('#project-screen');
document.querySelectorAll('[data-screen]').forEach(button => {
  button.addEventListener('click', () => {
    const screen = screens[button.dataset.screen];
    if (!screenImage || !screen) return;
    screenImage.src = screen.src;
    screenImage.alt = screen.alt;
    document.querySelector('#screen-caption').textContent = screen.caption;
    document.querySelectorAll('[data-screen]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
document.querySelectorAll('[data-year]').forEach(element => { element.textContent = new Date().getFullYear(); });
document.querySelector('[data-copy-email]')?.addEventListener('click', async () => {
  const status = document.querySelector('.copy-status');
  try {
    await navigator.clipboard.writeText('tharnaymin028@gmail.com');
    status.textContent = 'Email copied';
  } catch {
    status.textContent = 'Select the email above to copy it.';
  }
});
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
