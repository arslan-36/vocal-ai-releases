const screens = {
  dictation: `<span class="app-eyebrow">YOUR VOICE, AT WORK</span><h3>Make room for your thoughts.</h3><p>Speak naturally. Keep your words close.</p><div class="app-action-card"><div class="app-action-icon">⌁</div><div><strong>Ready when you are</strong><small>Hold F8 to dictate · Ctrl+Shift+Space toggles</small></div><span class="app-action-button">Start dictation</span></div><div class="app-stats"><span><b>128</b> words captured</span><span><b>4</b> recordings saved</span><span><b>8</b> minutes recorded</span></div><div class="app-list-head">Recent dictations <span>↧ Export history</span></div><div class="app-search">⌕ &nbsp; Search your words...</div><div class="app-entry"><small>Today, 10:42 AM &nbsp; · &nbsp; 0:28 &nbsp; · &nbsp; Translated to English</small><p>Let’s send the revised proposal on Friday and keep the next meeting focused on the timeline.</p><button type="button" tabindex="-1">▢ Copy</button></div><div class="app-entry"><small>Yesterday, 4:16 PM &nbsp; · &nbsp; 0:41</small><p>Prepare a short outline for the product launch and review the final details with the team.</p></div>`,
  meetings: `<span class="app-eyebrow">YOUR VOICE, AT WORK</span><h3>Keep the conversation.</h3><p>Record your microphone or computer audio, then turn the conversation into notes.</p><div class="app-action-card"><div class="app-action-icon">♧</div><div><strong>Ready for your next meeting</strong><small>Select the audio you want to capture</small></div><span class="app-action-button">Record meeting</span></div><div class="app-meeting-sources"><span class="app-source">Microphone</span><span class="app-source">Computer audio</span><span class="app-source active">Both sides ✓</span></div><div class="app-list-head">Meeting notes <span>↧ Export history</span></div><div class="app-search">⌕ &nbsp; Search meetings...</div><div class="app-note-panel"><b>Weekly planning · 32 min</b><p><strong>Key points</strong> · Confirm the timeline and share the updated draft.</p><p><strong>Follow up</strong> · Review feedback together on Friday.</p><p>▶ &nbsp; Saved audio available for review</p></div>`,
  words: `<span class="app-eyebrow">YOUR VOICE, AT WORK</span><h3>Make it sound like you.</h3><p>Teach Vocal your vocabulary and give familiar phrases a shortcut.</p><div class="app-list-head">Add a word or shortcut</div><div class="app-word-grid"><div class="app-input">Spoken word or phrase</div><div class="app-input">Preferred spelling</div></div><div class="app-action-card"><div class="app-action-icon">✦</div><div><strong>Your vocabulary</strong><small>Names and technical terms stay on this device</small></div><span class="app-action-button">Save word</span></div><div class="app-note-panel"><b>Saved words</b><p><span class="app-tag">Vocal AI</span><span class="app-tag">Project Atlas</span><span class="app-tag">Q4 roadmap</span></p></div><div class="app-note-panel"><b>Review suggestions</b><p>Review unfamiliar terms before adding them. Nothing is silently saved to your vocabulary.</p></div>`
};

const panel = document.querySelector('#app-content');
const tabs = [...document.querySelectorAll('.tour-tab')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let active = 'dictation';

function showScreen(name, animate = true) {
  if (!Object.hasOwn(screens, name) || (name === active && panel.innerHTML)) return;
  active = name;
  panel.innerHTML = screens[name];
  const labels = { dictation: 'Dictation preview', meetings: 'Meetings preview', words: 'Words and snippets preview' };
  document.querySelector('#preview-panel').setAttribute('aria-label', labels[name]);
  tabs.forEach(tab => {
    const selected = tab.dataset.screen === name;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  document.querySelectorAll('.app-menu-item[data-menu]').forEach(item => item.classList.toggle('selected', item.dataset.menu === name));
  if (animate && !reduceMotion.matches && window.gsap) {
    gsap.fromTo(panel.children, {opacity:0,y:10}, {opacity:1,y:0,duration:.45,stagger:.035,ease:'power2.out',clearProps:'transform'});
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showScreen(tab.dataset.screen));
  tab.addEventListener('keydown', event => {
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    tabs[next].focus();
    showScreen(tabs[next].dataset.screen);
  });
});
showScreen(active, false);

if (window.gsap && !reduceMotion.matches) {
  gsap.from('.hero-copy > *', {opacity:0,y:24,duration:.7,stagger:.09,ease:'power2.out',clearProps:'transform'});
  gsap.from('.hero-card', {opacity:0,y:30,rotation:2,scale:.94,duration:1,ease:'power3.out',delay:.2,clearProps:'transform'});
  gsap.from('.floating-note', {opacity:0,y:15,duration:.65,stagger:.15,ease:'power2.out',delay:.7,clearProps:'transform'});
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const targets = entry.target.matches('.feature-grid,.steps') ? entry.target.children : [entry.target];
      gsap.from(targets, {opacity:0,y:25,duration:.65,stagger:.1,ease:'power2.out',clearProps:'transform'});
    }
  }, {threshold:.12});
  document.querySelectorAll('.section-intro,.feature-grid,.steps,.preview-frame').forEach(el => observer.observe(el));
}
