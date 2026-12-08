import './styles.css';
import './about.css';
import './home.css';
import './menu.css';
import { loadHome } from './initial-load.js';
import { loadMenu } from './menu.js';
import { loadAbout } from './about.js';

const nav = document.querySelector('.header-nav');
const tabs = {
  home: loadHome,
  menu: loadMenu,
  about: loadAbout,
};

loadHome();

nav.addEventListener('click', e => {
  if (e.target.tagName != 'BUTTON') {
    return;
  }
  const content = document.querySelector('#content');
  content.replaceChildren();
  tabs[e.target.dataset.tab]?.();
});
