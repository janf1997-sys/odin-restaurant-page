import './styles.css';
import { loadHome } from './initial-load.js';
import { loadMenu } from './menu.js';
import { loadAbout } from './about.js';

const home = document.querySelector('.home');
const menu = document.querySelector('.menu');
const about = document.querySelector('.about');

loadHome();

home.addEventListener('click', () => {
  const content = document.getElementById('content');
  content.replaceChildren();
  loadHome();
});

menu.addEventListener('click', () => {
  const content = document.getElementById('content');
  content.replaceChildren();
  loadMenu();
});

about.addEventListener('click', () => {
  const content = document.getElementById('content');
  content.replaceChildren();
  loadAbout();
});
