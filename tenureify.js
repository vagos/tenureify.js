// tenureify.js
(function () {
  document.querySelectorAll('link[rel~="stylesheet"], style').forEach(n => n.remove());

  document.querySelectorAll('[style]').forEach(el => {
    if (el.classList.length > 0) return;
    el.removeAttribute('style');
  });

  document.querySelectorAll('img, video, picture, canvas, svg, iframe').forEach(el => el.remove());

  const style = document.createElement('style');
  style.textContent = `
    html, body, * {
      font-family: "Times New Roman", Times, serif !important;
      background: white !important;
      color: black !important;
    }
    a {
      color: black !important;
      text-decoration: underline !important;
    }
    code, pre, kbd, samp {
      font-family: "Times New Roman", Times, serif !important;
    }
  `;
  document.head.appendChild(style);
})();
