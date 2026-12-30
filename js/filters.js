import {getRandomInteger} from './util.js';

const RANDOM_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const pool = photos.slice();
  const selection = [];
  while (pool.length && selection.length < RANDOM_COUNT) {
    const index = getRandomInteger(0, pool.length - 1);
    selection.push(pool.splice(index, 1)[0]);
  }
  return selection;
};

const filterPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((first, second) => second.comments.length - first.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos, renderPhotos) => {
  let timerId;
  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }
    filters.querySelector('.img-filters__button--active').classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);
    clearTimeout(timerId);
    timerId = setTimeout(() => renderPhotos(filterPhotos(photos, button.id)), RENDER_DELAY);
  });
};

export {initFilters};
