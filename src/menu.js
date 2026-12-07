const menuItems = [
  {
    name: 'Crispy Tofu Bowl',
    price: '19.50 CHF',
    description:
      'Crispy tofu wit a spicy glaze served with rice and vegetables.',
  },
  {
    name: 'Walnut Mushroom Bolognese',
    price: '22.50 CHF',
    description:
      'Slow-simmered mushroom and walnut ragu over al dente rigatoni',
  },
  {
    name: 'Fried Rice',
    price: '18.00 CHF',
    description: 'freshly pan fryed rice with vegetables and tofu or tempeh',
  },
];

function createMenuItem(item) {
  const card = document.createElement('article');
  card.classList.add('menu-item');

  const title = document.createElement('h3');
  title.classList.add('menu-item-title');
  title.textContent = item.name;

  const price = document.createElement('span');
  price.classList.add('menu-item-price');
  price.textContent = item.price;

  const desc = document.createElement('p');
  desc.classList.add('menu-item-description');
  desc.textContent = item.description;

  card.append(title, price, desc);
  return card;
}

export function loadMenu() {
  const content = document.getElementById('content');
  content.replaceChildren();

  const h1 = document.createElement('h1');
  h1.textContent = 'Menu';

  const menuContainer = document.createElement('div');
  menuContainer.classList.add('menu-container');

  menuItems.forEach(item => {
    menuContainer.appendChild(createMenuItem(item));
  });

  content.append(h1, menuContainer);
}
