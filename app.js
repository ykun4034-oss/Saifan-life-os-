
const schedule = {
  Monday: [
    ["6:30 AM", "Wake up and freshen up"],
    ["7:00 AM", "English practice"],
    ["8:00 AM", "Python coding"],
    ["9:00 AM", "Japanese N5"],
    ["10:00 AM", "Breakfast and personal work"],
    ["11:00 AM", "Free time / project planning"],
    ["1:00 PM", "Lunch and rest"],
    ["3:00 PM", "Web development"],
    ["5:00 PM", "Fitness and walk"],
    ["7:00 PM", "Revision and hobbies"],
    ["10:00 PM", "Sleep"]
  ],
  Tuesday: [
    ["6:30 AM", "Wake up and prepare"],
    ["7:30–9:00 AM", "MDCE class"],
    ["9:00–10:00 AM", "Breakfast and travel"],
    ["11:00 AM–8:00 PM", "Work"],
    ["8:00 PM", "Return, dinner and rest"],
    ["10:00 PM", "Sleep"]
  ],
  Wednesday: [
    ["6:30 AM", "Wake up"],
    ["7:00 AM", "English practice"],
    ["8:00 AM", "Python practice"],
    ["9:00 AM", "Japanese N5"],
    ["10:00 AM", "Get ready for work"],
    ["11:00 AM–8:00 PM", "Work"],
    ["8:00 PM", "Dinner and rest"],
    ["10:00 PM", "Sleep"]
  ],
  Thursday: [
    ["6:30 AM", "Wake up and prepare"],
    ["7:30–9:00 AM", "MDCE class"],
    ["9:00–10:00 AM", "Breakfast and travel"],
    ["11:00 AM–8:00 PM", "Work"],
    ["8:00 PM", "Dinner and rest"],
    ["10:00 PM", "Sleep"]
  ],
  Friday: [
    ["6:30 AM", "Wake up"],
    ["7:00 AM", "English practice"],
    ["8:00 AM", "Web development"],
    ["9:00 AM", "Japanese N5"],
    ["10:00 AM", "Get ready for work"],
    ["11:00 AM–8:00 PM", "Work"],
    ["8:00 PM", "Dinner and rest"],
    ["10:00 PM", "Sleep"]
  ],
  Saturday: [
    ["6:30 AM", "Wake up and prepare"],
    ["7:30–9:00 AM", "MDCE class"],
    ["9:00–10:00 AM", "Breakfast and travel"],
    ["11:00 AM–8:00 PM", "Work"],
    ["8:00 PM", "Dinner and rest"],
    ["10:00 PM", "Sleep"]
  ],
  Sunday: [
    ["7:00 AM", "Wake up"],
    ["8:00 AM", "Weekly revision"],
    ["10:00 AM", "Anime and hobbies"],
    ["1:00 PM", "Lunch and rest"],
    ["3:00 PM", "Personal project"],
    ["5:00 PM", "Fitness and walk"],
    ["7:00 PM", "Plan next week"],
    ["10:00 PM", "Sleep"]
  ]
};

const days = Object.keys(schedule);
const dayTabs = document.getElementById("days");
const tasks = document.getElementById("tasks");
const dayTitle = document.getElementById("dayTitle");
const planTitle = document.getElementById("planTitle");
const progress = document.getElementById("progress");
const bar = document.getElementById("bar");

let selectedDay = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

function render() {
  dayTabs.innerHTML = "";

  days.forEach(day => {
    const button = document.createElement("button");
    button.textContent = day.slice(0, 3);
    button.className = day === selectedDay ? "active" : "";
    button.addEventListener("click", () => {
      selectedDay = day;
      render();
    });
    dayTabs.appendChild(button);
  });

  dayTitle.textContent = selectedDay;
  planTitle.textContent = selectedDay + " Schedule";
  tasks.innerHTML = "";

  const saved = JSON.parse(localStorage.getItem("lifeos-" + selectedDay) || "[]");

  schedule[selectedDay].forEach((item, index) => {
    const label = document.createElement("label");
    label.className = "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = saved.includes(index);

    const text = document.createElement("span");
    text.textContent = item[0] + " — " + item[1];

    checkbox.addEventListener("change", () => {
      const updated = JSON.parse(localStorage.getItem("lifeos-" + selectedDay) || "[]");

      if (checkbox.checked && !updated.includes(index)) {
        updated.push(index);
      } else if (!checkbox.checked) {
        const position = updated.indexOf(index);
        if (position !== -1) updated.splice(position, 1);
      }

      localStorage.setItem("lifeos-" + selectedDay, JSON.stringify(updated));
      updateProgress();
    });

    label.append(checkbox, text);
    tasks.appendChild(label);
  });

  updateProgress();
}

function updateProgress() {
  const saved = JSON.parse(localStorage.getItem("lifeos-" + selectedDay) || "[]");
  const total = schedule[selectedDay].length;
  const percent = Math.round(saved.length / total * 100);

  progress.textContent = percent + "% Complete";
  bar.style.width = percent + "%";
}

render();
