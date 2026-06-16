// Typing effect
const text = "Associate Software Engineer | Frontend Developer";
let i = 0;

function type() {
  const el = document.querySelector(".typing");
  if (!el) return; // safety check

  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 50);
  }
}

type();