const hours = [
  {
    day: 'Monday:',
    open: '09:00 - 19:00',
  },
  {
    day: 'Tuesday:',
    open: 'Closed',
  },
  {
    day: 'Wednesday:',
    open: '11:30 - 19:00',
  },
  {
    day: 'Thursday:',
    open: '09:00 - 19:00',
  },
  {
    day: 'Friday:',
    open: '11:30 - 21:00',
  },
  {
    day: 'Saturday:',
    open: '11:30 - 22:00',
  },
  {
    day: 'Sunday:',
    open: '15:00 - 22:00',
  },
];

function createHours(item) {
  const card = document.createElement('article');
  card.classList.add('hour-item');

  const day = document.createElement('p');
  day.textContent = item.day;

  const open = document.createElement('p');
  open.textContent = item.open;

  card.append(day, open);
  return card;
}

export function loadAbout() {
  const content = document.getElementById('content');

  const aboutContainer = document.createElement('article');
  aboutContainer.classList.add('about-us');
  const aboutUsTitle = document.createElement('h3');
  aboutUsTitle.textContent = 'About Us';
  const text = document.createElement('p');
  text.classList.add('about-text');
  text.textContent =
    'All our dishes are 100% vegan. Our chef takes inspiration from all around the world to create his dishes.';
  aboutContainer.append(aboutUsTitle, text);
  const hoursContainer = document.createElement('article');
  hoursContainer.classList.add('about-hours');
  const title = document.createElement('h3');
  title.textContent = 'Opening Hours';
  hoursContainer.append(title);

  hours.forEach(item => {
    hoursContainer.appendChild(createHours(item));
  });

  const h1 = document.createElement('h1');
  h1.textContent = 'Get to know us';

  content.append(h1, hoursContainer, aboutContainer);
}
