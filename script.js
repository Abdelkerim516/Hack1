const emoji = document.getElementById("emoji");

const emojis = ["😊", "😄", "😁", "😎", "🔥", "🚀"];
let index = 0;

emoji.addEventListener("click", () => {
  index = (index + 1) % emojis.length;
  emoji.textContent = emojis[index];

  emoji.style.transform = "scale(1.3)";
  setTimeout(() => {
    emoji.style.transform = "scale(1)";
  }, 200);
});
