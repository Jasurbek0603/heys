const num = +prompt("soniyalar kiriting");

function getMinutes(seconds) {
  const s = seconds % 60;
  const m = (seconds - s) / 60;
  return `${m} daqiqa ${s} soniya `;
}
 let current = num;
const id = setInterval(() => {
  console.log(getMinutes(current));
  current = current - 1;
  if (current === 0) {
    clearInterval(id);
  }
}, 1000);
