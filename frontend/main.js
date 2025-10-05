// =========================
// 🔹 API Base URLs
// =========================
const API_BASE = "http://127.0.0.1:8000/api/courses/";
const AUTH_BASE = "http://127.0.0.1:8000/api/";

// =========================
// 🔹 Get stored JWT token
// =========================
function getToken() {
  return localStorage.getItem("access");
}

// =========================
// 🔹 Load all courses
// =========================
async function loadCourses() {
  try {
    const res = await fetch(API_BASE);
    const data = await res.json();

    const coursesContainer = document.getElementById("courses");
    const courseDetailsSection = document.getElementById("courseDetails");
    const backBtn = document.getElementById("backToCourses");

    coursesContainer.innerHTML = "";

    // Display each course
    data.forEach((course) => {
      const div = document.createElement("div");
      div.classList.add("course-item");
      div.innerHTML = `<strong>${course.title}</strong> — ${course.description}`;
      div.style.cursor = "pointer";

      // When clicked → show course details
      div.addEventListener("click", () => loadCourseDetails(course.id));

      coursesContainer.appendChild(div);
    });

    // Back button → return to all courses
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        courseDetailsSection.style.display = "none";
        coursesContainer.style.display = "block";
      });
    }
  } catch (error) {
    console.error("Error loading courses:", error);
  }
}

// =========================
// 🔹 Load course details (same page)
// =========================
async function loadCourseDetails(id) {
  try {
    const res = await fetch(`${API_BASE}${id}/`);
    const course = await res.json();

    // Populate details
    document.getElementById("courseTitle").textContent = course.title;
    document.getElementById("courseDescription").textContent =
      course.description;
    document.getElementById("courseInstructor").textContent = course.instructor;
    document.getElementById("courseDuration").textContent = course.duration;

    // Show details & hide list
    document.getElementById("courses").style.display = "none";
    document.getElementById("courseDetails").style.display = "block";

    // 🔹 Mark as Complete Button
    const completeBtn = document.getElementById("completeBtn");
    completeBtn.onclick = async () => {
      const token = getToken();
      if (!token) {
        alert("Please log in first!");
        return;
      }

      const res = await fetch(`${API_BASE}${id}/complete/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      alert(data.message || data.error || "Course status updated!");
    };
  } catch (error) {
    console.error("Error loading course details:", error);
  }
}

// =========================
// 🔹 Handle signup
// =========================
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch(`${AUTH_BASE}register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      if (res.ok) {
        alert("Signup successful! You can now log in.");
        window.location.href = "login.html";
      } else {
        alert("Signup failed!");
      }
    } catch (error) {
      console.error("Error signing up:", error);
    }
  });
}

// =========================
// 🔹 Handle login
// =========================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (data.access) {
        localStorage.setItem("access", data.access);
        alert("Login successful!");
        window.location.href = "index.html";
      } else {
        alert("Login failed!");
      }
    } catch (error) {
      console.error("Error logging in:", error);
    }
  });
}
