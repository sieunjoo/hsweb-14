/* ---------- 할 일 목록 ---------- */
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const left = document.getElementById("todo-left");

function updateLeft() {
  const n = list.querySelectorAll("li:not(.done)").length;
  left.textContent = `남은 할 일: ${n}개`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  span.addEventListener("click", () => {      // 글자를 누르면 완료 표시
    li.classList.toggle("done");
    updateLeft();
  });

  const del = document.createElement("button");
  del.type = "button";
  del.textContent = "삭제";
  del.addEventListener("click", () => {       // 삭제 버튼
    li.remove();
    updateLeft();
  });

  li.append(span, del);
  list.append(li);
  input.value = "";
  updateLeft();
});
updateLeft();

/* ---------- 성적표 ---------- */
// 학생 데이터는 배열 안의 객체로 관리합니다. (이름과 점수는 마음대로 바꾸세요)
const students = [
  { name: "학생 1", score: 92 },
  { name: "학생 2", score: 85 },
  { name: "학생 3", score: 71 },
  { name: "학생 4", score: 58 },
];

function toGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

const body = document.getElementById("grade-body");
students.forEach((s) => {
  const tr = document.createElement("tr");
  [s.name, s.score, toGrade(s.score)].forEach((value) => {
    const td = document.createElement("td");
    td.textContent = value;
    tr.append(td);
  });
  body.append(tr);
});

const total = students.reduce((sum, s) => sum + s.score, 0);
document.getElementById("grade-avg").textContent =
  `평균: ${(total / students.length).toFixed(1)}점`;
