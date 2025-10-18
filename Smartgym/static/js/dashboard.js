function tab(tab) {
    if (tab == "trainers") {
        document.getElementById(tab).classList.remove("hide");
        document.getElementById("Diet").classList.add("hide");
        document.getElementById("Workouts").classList.add("hide");
    }
    if (tab == "Diet") {
        document.getElementById(tab).classList.remove("hide");
        document.getElementById("trainers").classList.add("hide");
        document.getElementById("Workouts").classList.add("hide");

    }
    if (tab == "Workouts") {
        document.getElementById(tab).classList.remove("hide");
        document.getElementById("trainers").classList.add("hide");
        document.getElementById("Diet").classList.add("hide");
    }

}

document.addEventListener('DOMContentLoaded', function() {
  const name = localStorage.getItem('username');
  if(name) document.getElementById('welcome').textContent = `SmartGym | Welcome ${name}`;
});
