var e=document.querySelector(".gallery__list"),r=document.querySelector(".gallery__large-img");e.addEventListener("click",function(e){var t=e.target.closest("a");if(t){e.preventDefault();var a=t.dataset.source||t.href;a&&r&&(r.src=a)}});
//# sourceMappingURL=index.6bb164aa.js.map
