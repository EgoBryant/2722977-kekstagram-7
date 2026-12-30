const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, options) => {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  return response;
};

const getPhotos = async () => {
  const response = await request('/data');
  return response.json();
};
const sendPhoto = (body, signal) => request('', {method: 'POST', body, signal});

export {getPhotos, sendPhoto};
