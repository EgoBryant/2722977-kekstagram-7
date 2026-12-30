const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const listenForEscape = (onEscape) => {
  const onDocumentKeydown = (evt) => {
    if (evt.key === 'Escape') {
      onEscape(evt);
    }
  };
  document.addEventListener('keydown', onDocumentKeydown);
  return () => document.removeEventListener('keydown', onDocumentKeydown);
};

export {getRandomInteger, listenForEscape};
