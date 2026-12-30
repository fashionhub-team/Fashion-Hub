// EMPLOYEE FRONTEND
// Backend API URL
const API_URL = "https://YOUR-RENDER-BACKEND.onrender.com";

// Employee dashboard initialization
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const token =
      localStorage.getItem("access_token") ||
      JSON.parse(localStorage.getItem("session") || "{}").access_token;

    if (!token) {
      window.location.href = "index.html";
      return;
    }

    const response = await fetch(`${API_URL}/api/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Employee authentication error:", result.error);
      alert(result.error || "Employee login failed.");
      return;
    }

    if (result.profile.role !== "employee") {
      alert("Employee access required.");
      return;
    }

    if (!result.employee) {
      alert("Employee record not found.");
      return;
    }

    console.log("Employee dashboard authenticated:", result);

    // Employee dashboard load logic goes here.

  } catch (error) {
    console.error("Employee dashboard error:", error);
  }
});
