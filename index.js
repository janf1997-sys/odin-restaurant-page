/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/img/restaurant.jpg"
/*!***************************************!*\
  !*** ./src/assets/img/restaurant.jpg ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "5a4cb799752a32c3d4b7.jpg";

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAbout: () => (/* binding */ loadAbout)\n/* harmony export */ });\nconst hours = [\n  {\n    day: 'Monday:',\n    open: '09:00 - 19:00',\n  },\n  {\n    day: 'Tuesday:',\n    open: 'Closed',\n  },\n  {\n    day: 'Wednesday:',\n    open: '11:30 - 19:00',\n  },\n  {\n    day: 'Thursday:',\n    open: '09:00 - 19:00',\n  },\n  {\n    day: 'Friday:',\n    open: '11:30 - 21:00',\n  },\n  {\n    day: 'Saturday:',\n    open: '11:30 - 22:00',\n  },\n  {\n    day: 'Sunday:',\n    open: '15:00 - 22:00',\n  },\n];\n\nfunction createHours(item) {\n  const card = document.createElement('article');\n  card.classList.add('hour-item');\n\n  const day = document.createElement('p');\n  day.textContent = item.day;\n\n  const open = document.createElement('p');\n  open.textContent = item.open;\n\n  card.append(day, open);\n  return card;\n}\n\nfunction loadAbout() {\n  const content = document.getElementById('content');\n\n  const aboutContainer = document.createElement('article');\n  aboutContainer.classList.add('about-us');\n  const aboutUsTitle = document.createElement('h3');\n  aboutUsTitle.textContent = 'About Us';\n  const text = document.createElement('p');\n  text.classList.add('about-text');\n  text.textContent =\n    'All our dishes are 100% vegan. Our chef takes inspiration from all around the world to create his dishes.';\n  aboutContainer.append(aboutUsTitle, text);\n  const hoursContainer = document.createElement('article');\n  hoursContainer.classList.add('about-hours');\n  const title = document.createElement('h3');\n  title.textContent = 'Opening Hours';\n  hoursContainer.append(title);\n\n  hours.forEach(item => {\n    hoursContainer.appendChild(createHours(item));\n  });\n\n  const h1 = document.createElement('h1');\n  h1.textContent = 'Get to know us';\n\n  content.append(h1, hoursContainer, aboutContainer);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvYWJvdXQuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVPO0FBQ1A7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsR0FBRzs7QUFFSDtBQUNBOztBQUVBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvYWJvdXQuanM/Zjg3NCJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBob3VycyA9IFtcbiAge1xuICAgIGRheTogJ01vbmRheTonLFxuICAgIG9wZW46ICcwOTowMCAtIDE5OjAwJyxcbiAgfSxcbiAge1xuICAgIGRheTogJ1R1ZXNkYXk6JyxcbiAgICBvcGVuOiAnQ2xvc2VkJyxcbiAgfSxcbiAge1xuICAgIGRheTogJ1dlZG5lc2RheTonLFxuICAgIG9wZW46ICcxMTozMCAtIDE5OjAwJyxcbiAgfSxcbiAge1xuICAgIGRheTogJ1RodXJzZGF5OicsXG4gICAgb3BlbjogJzA5OjAwIC0gMTk6MDAnLFxuICB9LFxuICB7XG4gICAgZGF5OiAnRnJpZGF5OicsXG4gICAgb3BlbjogJzExOjMwIC0gMjE6MDAnLFxuICB9LFxuICB7XG4gICAgZGF5OiAnU2F0dXJkYXk6JyxcbiAgICBvcGVuOiAnMTE6MzAgLSAyMjowMCcsXG4gIH0sXG4gIHtcbiAgICBkYXk6ICdTdW5kYXk6JyxcbiAgICBvcGVuOiAnMTU6MDAgLSAyMjowMCcsXG4gIH0sXG5dO1xuXG5mdW5jdGlvbiBjcmVhdGVIb3VycyhpdGVtKSB7XG4gIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhcnRpY2xlJyk7XG4gIGNhcmQuY2xhc3NMaXN0LmFkZCgnaG91ci1pdGVtJyk7XG5cbiAgY29uc3QgZGF5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICBkYXkudGV4dENvbnRlbnQgPSBpdGVtLmRheTtcblxuICBjb25zdCBvcGVuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICBvcGVuLnRleHRDb250ZW50ID0gaXRlbS5vcGVuO1xuXG4gIGNhcmQuYXBwZW5kKGRheSwgb3Blbik7XG4gIHJldHVybiBjYXJkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbG9hZEFib3V0KCkge1xuICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRlbnQnKTtcblxuICBjb25zdCBhYm91dENvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2FydGljbGUnKTtcbiAgYWJvdXRDb250YWluZXIuY2xhc3NMaXN0LmFkZCgnYWJvdXQtdXMnKTtcbiAgY29uc3QgYWJvdXRVc1RpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaDMnKTtcbiAgYWJvdXRVc1RpdGxlLnRleHRDb250ZW50ID0gJ0Fib3V0IFVzJztcbiAgY29uc3QgdGV4dCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3AnKTtcbiAgdGV4dC5jbGFzc0xpc3QuYWRkKCdhYm91dC10ZXh0Jyk7XG4gIHRleHQudGV4dENvbnRlbnQgPVxuICAgICdBbGwgb3VyIGRpc2hlcyBhcmUgMTAwJSB2ZWdhbi4gT3VyIGNoZWYgdGFrZXMgaW5zcGlyYXRpb24gZnJvbSBhbGwgYXJvdW5kIHRoZSB3b3JsZCB0byBjcmVhdGUgaGlzIGRpc2hlcy4nO1xuICBhYm91dENvbnRhaW5lci5hcHBlbmQoYWJvdXRVc1RpdGxlLCB0ZXh0KTtcbiAgY29uc3QgaG91cnNDb250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhcnRpY2xlJyk7XG4gIGhvdXJzQ29udGFpbmVyLmNsYXNzTGlzdC5hZGQoJ2Fib3V0LWhvdXJzJyk7XG4gIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaDMnKTtcbiAgdGl0bGUudGV4dENvbnRlbnQgPSAnT3BlbmluZyBIb3Vycyc7XG4gIGhvdXJzQ29udGFpbmVyLmFwcGVuZCh0aXRsZSk7XG5cbiAgaG91cnMuZm9yRWFjaChpdGVtID0+IHtcbiAgICBob3Vyc0NvbnRhaW5lci5hcHBlbmRDaGlsZChjcmVhdGVIb3VycyhpdGVtKSk7XG4gIH0pO1xuXG4gIGNvbnN0IGgxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaDEnKTtcbiAgaDEudGV4dENvbnRlbnQgPSAnR2V0IHRvIGtub3cgdXMnO1xuXG4gIGNvbnRlbnQuYXBwZW5kKGgxLCBob3Vyc0NvbnRhaW5lciwgYWJvdXRDb250YWluZXIpO1xufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/about.js\n\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _assets_img_restaurant_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/img/restaurant.jpg */ \"./src/assets/img/restaurant.jpg\");\n\n\nfunction loadHome() {\n  const content = document.getElementById('content');\n\n  const headline = document.createElement('h1');\n  headline.innerText = 'Vegan Restaurant';\n\n  const figure = document.createElement('figure');\n\n  const image = document.createElement('img');\n  image.src = _assets_img_restaurant_jpg__WEBPACK_IMPORTED_MODULE_0__;\n  image.alt = 'Picture of restaurant inside';\n  image.width = 400;\n\n  const figcaption = document.createElement('figcaption');\n  figcaption.append('Picture by ');\n\n  const authorLink = document.createElement('a');\n  authorLink.href =\n    'https://unsplash.com/de/@ninjason?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText';\n  authorLink.target = '_blank';\n  authorLink.rel = 'noreferrer noopener';\n  authorLink.textContent = 'Jason Leung';\n\n  figcaption.append(authorLink, ' on Unsplash');\n\n  figure.append(image, figcaption);\n\n  const p = document.createElement('p');\n  p.innerText = 'Best vegan comfort food in town!';\n  p.classList.add('subtitle');\n\n  content.append(headline, figure, p);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUEwRDs7QUFFbkQ7QUFDUDs7QUFFQTtBQUNBOztBQUVBOztBQUVBO0FBQ0EsY0FBYyx1REFBZTtBQUM3QjtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBLCtEQUErRCx3QkFBd0I7QUFDdkY7QUFDQTtBQUNBOztBQUVBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2hvbWUuanM/OTY3MyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgcmVzdGF1cmFudEltYWdlIGZyb20gJy4vYXNzZXRzL2ltZy9yZXN0YXVyYW50LmpwZyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2FkSG9tZSgpIHtcbiAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb250ZW50Jyk7XG5cbiAgY29uc3QgaGVhZGxpbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoMScpO1xuICBoZWFkbGluZS5pbm5lclRleHQgPSAnVmVnYW4gUmVzdGF1cmFudCc7XG5cbiAgY29uc3QgZmlndXJlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZmlndXJlJyk7XG5cbiAgY29uc3QgaW1hZ2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcbiAgaW1hZ2Uuc3JjID0gcmVzdGF1cmFudEltYWdlO1xuICBpbWFnZS5hbHQgPSAnUGljdHVyZSBvZiByZXN0YXVyYW50IGluc2lkZSc7XG4gIGltYWdlLndpZHRoID0gNDAwO1xuXG4gIGNvbnN0IGZpZ2NhcHRpb24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdmaWdjYXB0aW9uJyk7XG4gIGZpZ2NhcHRpb24uYXBwZW5kKCdQaWN0dXJlIGJ5ICcpO1xuXG4gIGNvbnN0IGF1dGhvckxpbmsgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJyk7XG4gIGF1dGhvckxpbmsuaHJlZiA9XG4gICAgJ2h0dHBzOi8vdW5zcGxhc2guY29tL2RlL0BuaW5qYXNvbj91dG1fc291cmNlPXVuc3BsYXNoJmFtcDt1dG1fbWVkaXVtPXJlZmVycmFsJmFtcDt1dG1fY29udGVudD1jcmVkaXRDb3B5VGV4dCc7XG4gIGF1dGhvckxpbmsudGFyZ2V0ID0gJ19ibGFuayc7XG4gIGF1dGhvckxpbmsucmVsID0gJ25vcmVmZXJyZXIgbm9vcGVuZXInO1xuICBhdXRob3JMaW5rLnRleHRDb250ZW50ID0gJ0phc29uIExldW5nJztcblxuICBmaWdjYXB0aW9uLmFwcGVuZChhdXRob3JMaW5rLCAnIG9uIFVuc3BsYXNoJyk7XG5cbiAgZmlndXJlLmFwcGVuZChpbWFnZSwgZmlnY2FwdGlvbik7XG5cbiAgY29uc3QgcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3AnKTtcbiAgcC5pbm5lclRleHQgPSAnQmVzdCB2ZWdhbiBjb21mb3J0IGZvb2QgaW4gdG93biEnO1xuICBwLmNsYXNzTGlzdC5hZGQoJ3N1YnRpdGxlJyk7XG5cbiAgY29udGVudC5hcHBlbmQoaGVhZGxpbmUsIGZpZ3VyZSwgcCk7XG59XG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/home.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\n\n\n\n\n\n\n\nconst nav = document.querySelector('.header-nav');\nconst tabs = {\n  home: _home_js__WEBPACK_IMPORTED_MODULE_0__.loadHome,\n  menu: _menu_js__WEBPACK_IMPORTED_MODULE_1__.loadMenu,\n  about: _about_js__WEBPACK_IMPORTED_MODULE_2__.loadAbout,\n};\n\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__.loadHome)();\n\nnav.addEventListener('click', e => {\n  if (e.target.tagName != 'BUTTON') {\n    return;\n  }\n  const content = document.querySelector('#content');\n  content.replaceChildren();\n  tabs[e.target.dataset.tab]?.();\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFzQjtBQUNEO0FBQ0Q7QUFDQTtBQUNpQjtBQUNBO0FBQ0U7O0FBRXZDO0FBQ0E7QUFDQSxRQUFRLDhDQUFRO0FBQ2hCLFFBQVEsOENBQVE7QUFDaEIsU0FBUyxnREFBUztBQUNsQjs7QUFFQSxrREFBUTs7QUFFUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaW5kZXguanM/Y2ZjZSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgJy4vc3R5bGVzLmNzcyc7XG5pbXBvcnQgJy4vYWJvdXQuY3NzJztcbmltcG9ydCAnLi9ob21lLmNzcyc7XG5pbXBvcnQgJy4vbWVudS5jc3MnO1xuaW1wb3J0IHsgbG9hZEhvbWUgfSBmcm9tICcuL2hvbWUuanMnO1xuaW1wb3J0IHsgbG9hZE1lbnUgfSBmcm9tICcuL21lbnUuanMnO1xuaW1wb3J0IHsgbG9hZEFib3V0IH0gZnJvbSAnLi9hYm91dC5qcyc7XG5cbmNvbnN0IG5hdiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5oZWFkZXItbmF2Jyk7XG5jb25zdCB0YWJzID0ge1xuICBob21lOiBsb2FkSG9tZSxcbiAgbWVudTogbG9hZE1lbnUsXG4gIGFib3V0OiBsb2FkQWJvdXQsXG59O1xuXG5sb2FkSG9tZSgpO1xuXG5uYXYuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBlID0+IHtcbiAgaWYgKGUudGFyZ2V0LnRhZ05hbWUgIT0gJ0JVVFRPTicpIHtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJyNjb250ZW50Jyk7XG4gIGNvbnRlbnQucmVwbGFjZUNoaWxkcmVuKCk7XG4gIHRhYnNbZS50YXJnZXQuZGF0YXNldC50YWJdPy4oKTtcbn0pO1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadMenu: () => (/* binding */ loadMenu)\n/* harmony export */ });\nconst menuItems = [\n  {\n    name: 'Crispy Tofu Bowl',\n    price: '19.50 CHF',\n    description:\n      'Crispy tofu wit a spicy glaze served with rice and vegetables.',\n  },\n  {\n    name: 'Walnut Mushroom Bolognese',\n    price: '22.50 CHF',\n    description:\n      'Slow-simmered mushroom and walnut ragu over al dente rigatoni',\n  },\n  {\n    name: 'Fried Rice',\n    price: '18.00 CHF',\n    description: 'Freshly pan fryed rice with vegetables and tofu or tempeh',\n  },\n];\n\nfunction createMenuItem(item) {\n  const card = document.createElement('article');\n  card.classList.add('menu-item');\n\n  const title = document.createElement('h3');\n  title.classList.add('menu-item-title');\n  title.textContent = item.name;\n\n  const price = document.createElement('span');\n  price.classList.add('menu-item-price');\n  price.textContent = item.price;\n\n  const desc = document.createElement('p');\n  desc.classList.add('menu-item-description');\n  desc.textContent = item.description;\n\n  card.append(title, desc, price);\n  return card;\n}\n\nfunction loadMenu() {\n  const content = document.getElementById('content');\n\n  const h1 = document.createElement('h1');\n  h1.textContent = 'Menu';\n\n  const menuContainer = document.createElement('section');\n  menuContainer.classList.add('menu-container');\n\n  menuItems.forEach(item => {\n    menuContainer.appendChild(createMenuItem(item));\n  });\n\n  content.append(h1, menuContainer);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTs7QUFFTztBQUNQOztBQUVBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0EsR0FBRzs7QUFFSDtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL21lbnUuanM/NjFjYyJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBtZW51SXRlbXMgPSBbXG4gIHtcbiAgICBuYW1lOiAnQ3Jpc3B5IFRvZnUgQm93bCcsXG4gICAgcHJpY2U6ICcxOS41MCBDSEYnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0NyaXNweSB0b2Z1IHdpdCBhIHNwaWN5IGdsYXplIHNlcnZlZCB3aXRoIHJpY2UgYW5kIHZlZ2V0YWJsZXMuJyxcbiAgfSxcbiAge1xuICAgIG5hbWU6ICdXYWxudXQgTXVzaHJvb20gQm9sb2duZXNlJyxcbiAgICBwcmljZTogJzIyLjUwIENIRicsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnU2xvdy1zaW1tZXJlZCBtdXNocm9vbSBhbmQgd2FsbnV0IHJhZ3Ugb3ZlciBhbCBkZW50ZSByaWdhdG9uaScsXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnRnJpZWQgUmljZScsXG4gICAgcHJpY2U6ICcxOC4wMCBDSEYnLFxuICAgIGRlc2NyaXB0aW9uOiAnRnJlc2hseSBwYW4gZnJ5ZWQgcmljZSB3aXRoIHZlZ2V0YWJsZXMgYW5kIHRvZnUgb3IgdGVtcGVoJyxcbiAgfSxcbl07XG5cbmZ1bmN0aW9uIGNyZWF0ZU1lbnVJdGVtKGl0ZW0pIHtcbiAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2FydGljbGUnKTtcbiAgY2FyZC5jbGFzc0xpc3QuYWRkKCdtZW51LWl0ZW0nKTtcblxuICBjb25zdCB0aXRsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gzJyk7XG4gIHRpdGxlLmNsYXNzTGlzdC5hZGQoJ21lbnUtaXRlbS10aXRsZScpO1xuICB0aXRsZS50ZXh0Q29udGVudCA9IGl0ZW0ubmFtZTtcblxuICBjb25zdCBwcmljZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgcHJpY2UuY2xhc3NMaXN0LmFkZCgnbWVudS1pdGVtLXByaWNlJyk7XG4gIHByaWNlLnRleHRDb250ZW50ID0gaXRlbS5wcmljZTtcblxuICBjb25zdCBkZXNjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgncCcpO1xuICBkZXNjLmNsYXNzTGlzdC5hZGQoJ21lbnUtaXRlbS1kZXNjcmlwdGlvbicpO1xuICBkZXNjLnRleHRDb250ZW50ID0gaXRlbS5kZXNjcmlwdGlvbjtcblxuICBjYXJkLmFwcGVuZCh0aXRsZSwgZGVzYywgcHJpY2UpO1xuICByZXR1cm4gY2FyZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWRNZW51KCkge1xuICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRlbnQnKTtcblxuICBjb25zdCBoMSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2gxJyk7XG4gIGgxLnRleHRDb250ZW50ID0gJ01lbnUnO1xuXG4gIGNvbnN0IG1lbnVDb250YWluZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzZWN0aW9uJyk7XG4gIG1lbnVDb250YWluZXIuY2xhc3NMaXN0LmFkZCgnbWVudS1jb250YWluZXInKTtcblxuICBtZW51SXRlbXMuZm9yRWFjaChpdGVtID0+IHtcbiAgICBtZW51Q29udGFpbmVyLmFwcGVuZENoaWxkKGNyZWF0ZU1lbnVJdGVtKGl0ZW0pKTtcbiAgfSk7XG5cbiAgY29udGVudC5hcHBlbmQoaDEsIG1lbnVDb250YWluZXIpO1xufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			const currentScript = document.currentScript;
/******/ 			if (!currentScript || /^script$/i.test(currentScript.tagName)) {
/******/ 				scriptUrl = currentScript?.src;
/******/ 				if (!scriptUrl) {
/******/ 					const scripts = document.getElementsByTagName("script");
/******/ 					let i = scripts.length;
/******/ 					while (i && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[--i].src;
/******/ 				}
/******/ 			}
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;