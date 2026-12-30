import {listenForEscape} from './util.js';
import {resetImageEditor} from './image-editor.js';
import {showPreview, resetPreview} from './preview.js';
import {sendPhoto} from './api.js';
import {showMessage} from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
let uploadController = null;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error'
});

const getHashtags = (value) => value.trim() ? value.trim().split(/\s+/) : [];

pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).every((tag) => HASHTAG_PATTERN.test(tag)),
  'Хештег начинается с #, содержит буквы и цифры и не длиннее 20 символов.');
pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).length <= MAX_HASHTAGS,
  'Можно указать не больше пяти хештегов.');
pristine.addValidator(hashtagsInput, (value) => {
  const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
}, 'Хештеги не должны повторяться, даже в разном регистре.');
pristine.addValidator(descriptionInput,
  (value) => value.length <= MAX_COMMENT_LENGTH,
  'Комментарий должен содержать не больше 140 символов.');

let stopListening;
const resetSubmission = () => {
  uploadController = null;
  submitButton.disabled = false;
};

const closeUploadForm = () => {
  if (uploadController) {
    uploadController.abort();
    resetSubmission();
  }
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  stopListening();
  form.reset();
  resetPreview();
  resetImageEditor();
  pristine.reset();
};

const onEscape = (evt) => {
  if (document.querySelector('.error')) {
    return;
  }
  if (evt.target !== hashtagsInput && evt.target !== descriptionInput) {
    evt.preventDefault();
    closeUploadForm();
  }
};

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    showPreview(fileInput.files[0]);
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    stopListening = listenForEscape(onEscape);
    closeButton.focus();
  }
});

closeButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (uploadController || !pristine.validate()) {
    return;
  }
  uploadController = new AbortController();
  const {signal} = uploadController;
  submitButton.disabled = true;
  try {
    await sendPhoto(new FormData(form), signal);
    if (!signal.aborted) {
      resetSubmission();
      closeUploadForm();
      showMessage('success');
    }
  } catch (error) {
    if (!signal.aborted) {
      resetSubmission();
      showMessage('error');
    }
  }
});
