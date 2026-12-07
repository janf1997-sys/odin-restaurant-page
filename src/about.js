const hours = [
  {
    day: 'Monday',
    open: '09:00 - 19:00',
  },
  {
    day: 'Tuesday',
    open: 'closed',
  },
  {
    day: 'Wednesday',
    open: '11:30 - 19:00',
  },
  {
    day: 'Thursday',
    open: '09:00 - 19:00',
  },
  {
    day: 'Friday',
    open: '11:30 - 21:00',
  },
  {
    day: 'Saturday',
    open: '11:30 - 22:00',
  },
  {
    day: 'Sunday',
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

  const hoursContainer = document.createElement('div');
  hoursContainer.classList.add('about-hours');
  const title = document.createElement('h3');
  title.textContent = 'Opening Hours';
  hoursContainer.append(title);

  hours.forEach(item => {
    hoursContainer.appendChild(createHours(item));
  });

  content.append(hoursContainer);
}
