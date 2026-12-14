const result = document.getElementById("result");
const input = document.getElementById("input");
const goalPoint = document.getElementById("goal");
const back = document.querySelector("body");

function goal(nowLength) {
  const nowGoal = Number(goalPoint.value);
  let percent = 0;

  if (nowGoal > 0) {
    percent = Math.min(100, (nowLength / nowGoal) * 100);
  }

  const fillColor = nowGoal > 0 && nowLength >= nowGoal ? "#4ec3e0" : "#a2dff7";
  const baseColor = "#eef7fb";

  back.style.background = `linear-gradient(to top, ${fillColor} ${percent}%, ${baseColor} ${percent}%)`;
}

input.addEventListener("input", () => {
  const nowInput = input.value;

  if (nowInput.length === 0) {
    result.textContent = 0;
  } else {
    result.textContent = nowInput.length;
  }

  goal(nowInput.length);
});

goalPoint.addEventListener("input", () => {
  goal(input.value.length);
});