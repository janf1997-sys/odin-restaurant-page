import restaurantImage from './assets/img/restaurant.jpg';

export function loadHome() {
  const content = document.getElementById('content');

  const headline = document.createElement('h1');
  headline.innerText = 'Vegan Restaurant';

  const figure = document.createElement('figure');

  const image = document.createElement('img');
  image.src = restaurantImage;
  image.alt = 'Picture of restaurant inside';
  image.width = 400;

  const figcaption = document.createElement('figcaption');
  figcaption.append('Picture by ');

  const authorLink = document.createElement('a');
  authorLink.href =
    'https://unsplash.com/de/@ninjason?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText';
  authorLink.target = '_blank';
  authorLink.rel = 'noreferrer noopener';
  authorLink.textContent = 'Jason Leung';

  figcaption.append(authorLink, ' on Unsplash');

  figure.append(image, figcaption);

  const p = document.createElement('p');
  p.innerText = 'Best vegan comfort food in town!';
  p.classList.add('subtitle');

  content.append(headline, figure, p);
}
