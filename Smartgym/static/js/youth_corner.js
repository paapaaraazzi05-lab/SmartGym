const ycContentDiv = document.getElementById('yc-content');

const ycData = {
  play: {
    title: "Playing Area for Kids",
    description: "A safe and fun environment for kids aged 5–15 to enjoy fitness games, mini obstacle courses, and interactive activities under supervision.",
    schedule: [
      { day: 'Monday', time: '4:00 PM - 6:00 PM', activity: 'Fitness Fun & Games' },
      { day: 'Wednesday', time: '4:00 PM - 6:00 PM', activity: 'Mini Obstacle Course' },
      { day: 'Friday', time: '4:00 PM - 6:00 PM', activity: 'Interactive Play' }
    ]
  },
  workshop: {
    title: "Workshops & Learning Activities",
    description: "Engaging workshops focusing on arts, crafts, and fun fitness challenges for kids.",
    schedule: [
      { day: 'Tuesday', time: '4:00 PM - 6:00 PM', activity: 'Creative Arts Workshop' },
      { day: 'Thursday', time: '4:00 PM - 6:00 PM', activity: 'Fitness & Fun Workshop' },
      { day: 'Saturday', time: '10:00 AM - 12:00 PM', activity: 'Weekend Workshop' }
    ]
  },
  sports: {
    title: "Sports Zone",
    description: "Mini soccer, basketball, and other sports activities to teach kids teamwork and agility.",
    schedule: [
      { day: 'Monday', time: '4:00 PM - 6:00 PM', activity: 'Soccer Basics' },
      { day: 'Wednesday', time: '4:00 PM - 6:00 PM', activity: 'Basketball Drills' },
      { day: 'Friday', time: '4:00 PM - 6:00 PM', activity: 'Fun Games' }
    ]
  },
  creative: {
    title: "Creative Corner",
    description: "A corner for kids to express creativity through drawing, crafts, and educational games.",
    schedule: [
      { day: 'Tuesday', time: '4:00 PM - 6:00 PM', activity: 'Drawing & Painting' },
      { day: 'Thursday', time: '4:00 PM - 6:00 PM', activity: 'Puzzle & Brain Games' },
      { day: 'Saturday', time: '10:00 AM - 12:00 PM', activity: 'Craft Workshop' }
    ]
  }
};

function showYC(section) {
  const data = ycData[section];
  let html = `<h3>${data.title}</h3>`;
  html += `<p>${data.description}</p>`;
  html += `<table class="yc-table"><tr><th>Day</th><th>Time</th><th>Activity</th></tr>`;
  data.schedule.forEach(item => {
    html += `<tr><td>${item.day}</td><td>${item.time}</td><td>${item.activity}</td></tr>`;
  });
  html += `</table>`;
  ycContentDiv.innerHTML = html;
}
