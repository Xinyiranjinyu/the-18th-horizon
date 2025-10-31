// 照片轮播 - 淡入淡出效果
let photos = document.querySelectorAll("#photo-container img");
let current = 0;

// 初始化：第一张显示，其他透明
photos.forEach((img, i) => {
  img.style.opacity = i === 0 ? 1 : 0;
});

function showPhoto(index) {
  photos.forEach((img, i) => {
    img.style.opacity = i === index ? 1 : 0;
  });
}

setInterval(() => {
  current = (current + 1) % photos.length;
  showPhoto(current);
}, 4000); // 每4秒切换