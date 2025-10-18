function showWorkout(muscle) {
  const container = document.getElementById("video-container");
  const name = document.getElementById("muscle-name");

  name.textContent = `Workouts for: ${muscle.toUpperCase()}`;
  container.innerHTML = ""; // Clear old videos

  const videoMap = {
    chest: ["Chest_Pushup.mp4","Chest_Cable_Fly.mp4", "Chest_Flat_Press.mp4","Chest_Incline_Press.mp4","Chest_Pecdeck_Fly.mp4"],
    back: ["Back_PullUps.mp4","Back_Deadlift.mp4", "Back_Bar_Rowing.mp4", "Back_Barbell.mp4","Back_Cable.mp4","Back_Dumbells.mp4", "Back_T_Bar.mp4"],
    shoulders: ["Shoulder_Dumbells.mp4", "Shoulder_Front_Delts.mp4", "Shoulder_Cable_Side_Delts.mp4", "Shoulder_Side_Delts.mp4", "Shoulder_Rear_Delts.mp4", "Shoulder_Smith_Machine.mp4"],
    arms: ["arm_bicep.mp4", "arm_tricep.mp4", "arm_forearm.mp4"],
    legs: ["legs_1.mp4", "legs_2.mp4","legs_3.mp4", "legs_4.mp4"],
    core: ["core_abs.mp4", "core_side_abs.mp4", "core_up_mid_low.mp4"]
  };

  const files = videoMap[muscle];
  if (files && files.length > 0) {
    files.forEach(file => {
      const video = document.createElement("video");
      video.controls = true;
      video.innerHTML = `<source src="/static/images/${file}" type="video/mp4">Your browser does not support video.`;
      container.appendChild(video);
    });
  } else {
    container.innerHTML = "<p>No workout videos found.</p>";
  }
}

// Handle clicks and highlights
document.querySelectorAll("area").forEach(area => {
  const muscle = area.dataset.muscle;

  // Click event
  area.addEventListener("click", () => showWorkout(muscle));

  // Hover highlight
  area.addEventListener("mouseenter", (e) => {
    const rect = e.target.coords.split(",").map(Number);
    const [x1, y1, x2, y2] = rect;

    const wrapper = e.target.closest(".muscle-img-wrapper");

    const highlight = document.createElement("div");
    highlight.classList.add("muscle-highlight");
    highlight.style.left = x1 + "px";
    highlight.style.top = y1 + "px";
    highlight.style.width = (x2 - x1) + "px";
    highlight.style.height = (y2 - y1) + "px";

    wrapper.appendChild(highlight);
  });

  // Remove highlight on leave
  area.addEventListener("mouseleave", (e) => {
    const wrapper = e.target.closest(".muscle-img-wrapper");
    const highlight = wrapper.querySelector(".muscle-highlight");
    if (highlight) highlight.remove();
  });
});
