const btn = document.getElementById('create-btn');
btn.addEventListener('click',()=>{
    document.querySelector('.main-content-pre').classList.add('hidden');
    document.querySelector('.main-content-post').classList.remove('hidden');
});

const fileInput = document.getElementById('post-img'); // input field
const prePreview = document.getElementById('pre-preview-img'); // default icon image
const postPreview = document.getElementById('post-preview-img'); // user selected image

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function(e) {
      prePreview.classList.add('hidden');

      postPreview.classList.remove('hidden');

      postPreview.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});