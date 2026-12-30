import {getPhotos} from './api.js';
import {showLoadError} from './messages.js';
import {renderThumbnails} from './thumbnails.js';
import {openBigPicture} from './big-picture.js';
import {initFilters} from './filters.js';
import './upload-form.js';

const renderPhotos = (photos) => renderThumbnails(photos, openBigPicture);

getPhotos()
  .then((photos) => {
    renderPhotos(photos);
    initFilters(photos, renderPhotos);
  })
  .catch(showLoadError);
