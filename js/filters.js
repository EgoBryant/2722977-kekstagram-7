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

const initFilters = (renderPhotos) => {
  let photos = [];
  let timerId;
  let activeButton = filters.querySelector('.img-filters__button--active');

  const onFiltersClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }
    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_CLASS);
    clearTimeout(timerId);
    timerId = setTimeout(() => renderPhotos(filterPhotos(photos, activeButton.id)), RENDER_DELAY);
  };

  filters.addEventListener('click', onFiltersClick);
  return (loadedPhotos) => {
    photos = loadedPhotos;
    renderPhotos(photos);
    filters.classList.remove('img-filters--inactive');
  };
};

export {initFilters};
