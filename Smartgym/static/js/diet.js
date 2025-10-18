const goals = {
  bulking: ["Clean Bulking", "Dirty Bulking", "Main Gain / Recomp Bulking", "Aggressive Bulking"],
  cutting: ["Standard Cutting", "Aggressive Cutting", "Mini Cut", "Slow Cutting / Reverse Diet"]
};

let selectedSubGoal = '';

function showSubGoals(goalType) {
  const section = document.getElementById('subGoalsSection');
  section.classList.remove('hidden');
  document.getElementById('goalTitle').innerText = goalType.toUpperCase() + ' TYPES';
  const container = document.getElementById('subGoalButtons');
  container.innerHTML = '';
  goals[goalType].forEach(type => {
    const btn = document.createElement('button');
    btn.innerText = type;
    btn.onclick = () => selectGoal(type);
    container.appendChild(btn);
  });
}

function selectGoal(goal) {
  selectedSubGoal = goal;
  document.getElementById('filters').classList.remove('hidden');

  const calSelect = document.getElementById('calories');
  calSelect.innerHTML = '';
  for (let i = 1800; i <= 3500; i += 250) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.text = `${i} kcal`;
    calSelect.appendChild(opt);
  }
}

function generatePlan() {
  const weight = parseFloat(document.getElementById('bodyweight').value);
  const proteinRate = parseFloat(document.getElementById('proteinTarget').value);
  const cals = parseInt(document.getElementById('calories').value);

  if (isNaN(weight) || weight <= 0) return alert("Enter valid bodyweight");

  const protein = weight * proteinRate;
  const carbs = ((cals - protein*4) * 0.55) / 4;
  const fats = ((cals - protein*4) * 0.25) / 9;

  document.getElementById('result').classList.remove('hidden');

  const tableHTML = `
    <table>
      <thead>
        <tr>
          <th>Meal #</th><th>Time</th><th>Food Options</th>
          <th>Quantity</th><th>Calories</th><th>Protein (g)</th>
          <th>Carbs (g)</th><th>Fat (g)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>1</td><td>7:00 AM</td><td>Oats + Almond Milk</td><td>1 cup</td><td>250</td><td>10</td><td>45</td><td>5</td></tr>
        <tr><td>2</td><td>10:00 AM</td><td>Protein Shake</td><td>1 scoop</td><td>120</td><td>24</td><td>3</td><td>2</td></tr>
        <tr><td>3</td><td>1:00 PM</td><td>Grilled Chicken + Rice</td><td>150g + 1 cup</td><td>400</td><td>35</td><td>50</td><td>5</td></tr>
        <tr><td>4</td><td>4:00 PM</td><td>Nuts + Fruits</td><td>50g + 1 apple</td><td>200</td><td>5</td><td>25</td><td>10</td></tr>
        <tr><td>5</td><td>7:00 PM</td><td>Salmon + Veggies</td><td>150g + 1 cup</td><td>350</td><td>30</td><td>20</td><td>15</td></tr>
        <tr><td><b>Total</b></td><td></td><td></td><td></td><td>${cals}</td><td>${protein.toFixed(1)}</td><td>${carbs.toFixed(1)}</td><td>${fats.toFixed(1)}</td></tr>
      </tbody>
    </table>
    <p><b>Goal:</b> ${selectedSubGoal}</p>
  `;

  document.getElementById('planOutput').innerHTML = tableHTML;
}

function downloadCSV() {
  const table = document.querySelector("#planOutput table");
  if (!table) return alert("Generate the plan first!");
  const username = "{{name}}";
  const csvHeader = `Diet Plan for ${username} - ${selectedSubGoal}\n\n`;

  let csvContent = csvHeader;
  table.querySelectorAll("tr").forEach(row => {
    const cols = row.querySelectorAll("th, td");
    csvContent += Array.from(cols).map(cell => cell.innerText).join(",") + "\n";
  });

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "diet_plan.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function printPlan() {
  const table = document.querySelector("#planOutput table");
  if (!table) return alert("Generate the plan first!");
  const username = "{{name}}";

  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html>
      <head>
        <title>Diet Plan </title>
        <style>
          body { font-family: 'Poppins', sans-serif; padding: 20px; color: #001f3f; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th, td { border: 1px solid #001f3f; padding: 8px; text-align: center; }
          th { background-color: #0074D9; color: white; }
          tr:nth-child(even) { background-color: rgba(0, 116, 217, 0.2); }
        </style>
      </head>
      <body>
        <h2>Diet Plan</h2>
        <h3>${selectedSubGoal} Diet Plan</h3>
        ${table.outerHTML}
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}
