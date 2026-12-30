const preview = document.querySelector('.img-upload__preview img');
const originalSource = preview.src;
const effectPreviews = document.querySelectorAll('.effects__preview');
let imageUrl;

const resetPreview = () => {
  if (imageUrl) {
    preview.src = originalSource;
    effectPreviews.forEach((element) => {
      element.style.backgroundImage = '';
    });
    URL.revokeObjectURL(imageUrl);
    imageUrl = null;
  }
};

const showPreview = (file) => {
  resetPreview();
  imageUrl = URL.createObjectURL(file);
  preview.src = imageUrl;
  effectPreviews.forEach((element) => {
    element.style.backgroundImage = `url("${imageUrl}")`;
  });
};

export {showPreview, resetPreview};
