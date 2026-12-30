
// EMPLOYEE DASHBOARD

document.addEventListener("DOMContentLoaded", async () => {
  const app = document.getElementById("app");

  try {
    // Get login session from Store.js
    const user = await Store.auth.current("employee");

    // If session is missing or invalid
    if (!user) {
      window.location.href = "index.html";
      return;
    }

    // Verify employee record
    if (!user.employee) {
      app.innerHTML = `
        <div class="loading">
          Employee record not found. Contact admin.
        </div>
      `;
      return;
    }

    // Employee dashboard information
    const employee = user.employee;

    // Dashboard UI
    shell({
      brandSub: "Employee Portal",

      nav: [
        {
          id: "home",
          label: "Dashboard",
          icon: "home"
        },
        {
          id: "leads",
          label: "My Leads",
          icon: "users"
        },
        {
          id: "attendance",
          label: "Attendance",
          icon: "clock"
        },
        {
          id: "sales",
          label: "My Sales",
          icon: "rupee"
        }
      ],

      active: "home",

      user: {
        name: user.name || employee.name || "Employee",
        sub: "Employee"
      },

      title: "Employee Dashboard",

      sub: "Welcome back, " + (user.name || "Employee"),

      body: `
        <div class="stats-grid">
          ${stat("Employee Name", esc(user.name || "Employee"))}
          ${stat("Employee Status", pill(employee.status))}
          ${stat("Account", pill("approved"))}
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Welcome to Fashion Hub</h3>
          </div>
          <p>Your employee dashboard is now connected.</p>
        </div>
      `,

      onLogout: async () => {
        try {
          await Store.auth.logout("employee");
        } finally {
          window.location.href = "index.html";
        }
      }
    });

    console.log("Employee dashboard loaded successfully.");

  } catch (error) {
    console.error("Employee dashboard error:", error);

    app.innerHTML = `
      <div class="loading">
        Dashboard Error: ${esc(error.message)}
        <br><br>
        <button onclick="location.reload()">Retry</button>
      </div>
    `;
  }
});
