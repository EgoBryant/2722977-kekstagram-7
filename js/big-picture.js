import {listenForEscape} from './util.js';
const COMMENTS_PER_PAGE = 5;
const bigPicture = document.querySelector('.big-picture');
const closeButton = bigPicture.querySelector('.big-picture__cancel');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment');
const commentCount = bigPicture.querySelector('.social__comment-count');
const shownCount = commentCount.querySelector('.social__comment-shown-count');
const fullImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const caption = bigPicture.querySelector('.social__caption');
const totalComments = bigPicture.querySelector('.comments-count');
const loadCommentsButton = bigPicture.querySelector('.comments-loader');
let photoComments = [];
let shownComments = 0;
let previousFocus;

let stopListening;
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  stopListening();
  photoComments = [];
  shownComments = 0;
  commentsList.replaceChildren();
  if (previousFocus) {
    previousFocus.focus();
  }
};

const onEscape = (evt) => {
  evt.preventDefault();
  closeBigPicture();
};

const renderNextComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = photoComments.slice(shownComments, shownComments + COMMENTS_PER_PAGE);
  nextComments.forEach(({avatar, name, message}) => {
    const comment = commentTemplate.cloneNode(true);
    const image = comment.querySelector('.social__picture');
    image.src = avatar;
    image.alt = name;
    comment.querySelector('.social__text').textContent = message;
    fragment.appendChild(comment);
  });
  commentsList.appendChild(fragment);
  shownComments += nextComments.length;
  totalComments.textContent = photoComments.length;
  shownCount.textContent = shownComments;
  loadCommentsButton.classList.toggle('hidden', shownComments >= photoComments.length);
};

const openBigPicture = ({url, description, likes, comments}) => {
  previousFocus = document.activeElement;
  fullImage.src = url;
  fullImage.alt = description;
  likesCount.textContent = likes;
  caption.textContent = description;
  photoComments = comments;
  shownComments = 0;
  commentsList.replaceChildren();
  commentCount.classList.remove('hidden');
  renderNextComments();
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  stopListening = listenForEscape(onEscape);
  closeButton.focus();
};

closeButton.addEventListener('click', closeBigPicture);
loadCommentsButton.addEventListener('click', renderNextComments);

export {openBigPicture};
