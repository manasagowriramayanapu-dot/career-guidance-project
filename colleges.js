document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("userData"));
  const container = document.getElementById("collegeContainer");

  const collegeMap = {
    tech: [
      { name: "IIIT Hyderabad", rating: "★★★★★", fee: "₹3L/year", location: "Hyderabad, Telangana", courses: ["B.Tech CS", "M.Tech AI"], highlight: "Top coding-focused institute in India" },
      { name: "JNTU Hyderabad", rating: "★★★★☆", fee: "₹80K/year", location: "Hyderabad, Telangana", courses: ["B.Tech IT", "M.Tech CS"], highlight: "Affordable engineering programs" },
      { name: "CBIT", rating: "★★★★☆", fee: "₹1.5L/year", location: "Hyderabad, Telangana", courses: ["B.Tech CS", "B.Tech ECE"], highlight: "Strong placement records in tech" },
       { name: "MGIT", rating: "★★★★☆", fee: "₹1.6L/year", location: "Hyderabad, Telangana", courses: ["B.Tech CS", "B.Tech ECE"], highlight: "Strong placement records in tech" }
    ],
    design: [
      { name: "NIFT Hyderabad", rating: "★★★★★", fee: "₹2L/year", location: "Hyderabad, Telangana", courses: ["Fashion Design", "Graphic Design"], highlight: "Premier design institute" }
    ],
    medical: [
      { name: "Osmania Medical College", rating: "★★★★★", fee: "₹50K/year", location: "Hyderabad, Telangana", courses: ["MBBS", "Nursing"], highlight: "Renowned medical college in Telangana" }
    ],
    business: [
      { name: "ICFAI Business School", rating: "★★★★☆", fee: "₹3L/year", location: "Hyderabad, Telangana", courses: ["MBA Finance", "MBA Marketing"], highlight: "Strong industry connections" }
    ]
  };

  let favorites = JSON.parse(localStorage.getItem("favColleges")) || [];

  const colleges = collegeMap[data.result];

  container.innerHTML = colleges.map(col => `
    <div class="college-card">
      <div class="heart ${favorites.includes(col.name) ? "active" : ""}" data-name="${col.name}">❤️</div>
      <h2>${col.name}</h2>
      <p>⭐ Rating: ${col.rating}</p>
      <p>💰 Fee: ${col.fee}</p>
      <p>📍 Location: ${col.location}</p>
      <p>📚 Courses:</p>
      <ul class="courses">
        ${col.courses.map(course => `<li>${course}</li>`).join("")}
      </ul>
      <p class="highlight">✨ ${col.highlight}</p>
    </div>
  `).join("");

  document.querySelectorAll(".heart").forEach(btn => {
    btn.onclick = () => {
      const name = btn.dataset.name;

      if (favorites.includes(name)) {
        favorites = favorites.filter(f => f !== name);
        btn.classList.remove("active");
      } else {
        favorites.push(name);
        btn.classList.add("active");
      }

      localStorage.setItem("favColleges", JSON.stringify(favorites));
    };
  });
});