const style = document.createElement("style");
style.textContent = `
  * {
    direction: rtl !important;
    unicode-bidi: bidi-override !important;
  }
`;
document.documentElement.appendChild(style);