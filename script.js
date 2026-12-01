(() => {
  const button = document.querySelector('#themeToggle');
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('theme'); } catch {}
  function apply() {
    const dark = preference ? preference === 'dark' : media.matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(dark));
  }
  button.addEventListener('click', () => {
    preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', preference); } catch {}
    apply();
  });
  media.addEventListener('change', apply);
  apply();
})();

// Website visitors read the published copy. Edits are made in the private Google Doc.
(() => {
  const publishedCV = 'https://docs.google.com/document/d/e/2PACX-1vTZ9EjQIgtwFUbrCyjGd9KRHh7Zd5UXpps09AiPESA_kMsu8OsmfNdgmfwr5Zh7vP3tFF08Td2mSWs6/pub?embedded=true';
  function createViewer() {
    const frame = document.createElement('iframe');
    frame.className = 'cv-frame';
    frame.title = 'Academic CV of Lila Ballav Bhusal';
    frame.src = publishedCV;
    frame.referrerPolicy = 'no-referrer';
    return frame;
  }
  const page = document.getElementById('cv-document');
  if (page) {
    page.append(createViewer());
    return;
  }
  if (typeof HTMLDialogElement === 'undefined') return;
  const dialog = document.createElement('dialog');
  dialog.className = 'cv-dialog';
  dialog.setAttribute('aria-labelledby', 'cv-dialog-title');
  const toolbar = document.createElement('div');
  toolbar.className = 'cv-toolbar';
  const title = document.createElement('h2');
  title.id = 'cv-dialog-title';
  title.textContent = 'Curriculum vitae';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Close';
  close.autofocus = true;
  close.addEventListener('click', () => dialog.close());
  toolbar.append(title, close);
  dialog.append(toolbar);
  document.body.append(dialog);
  let opener;
  for (const link of document.querySelectorAll('a[href="cv.html"]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      dialog.append(createViewer());
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialog.querySelector('iframe')?.remove();
    opener?.focus();
  });
})();
