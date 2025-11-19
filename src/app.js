import { getRandomColor } from './utils';

export default function initApp() {
  console.log('Hello world');
  const changePageColorButton = document.createElement('button');
  changePageColorButton.className = 'button';
  changePageColorButton.textContent = 'Изменить цвет страницы';
  document.body.append(changePageColorButton);
  changePageColorButton.addEventListener('click', () => {
    document.body.style.background = getRandomColor();
  });
}
