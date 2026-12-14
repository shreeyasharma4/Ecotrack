
let activeCharts = [];

function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (email === "admin@ecotrack.com" && password === "admin123") {
        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("mainApp").style.display = "flex";
        showPage("dashboard");
    } else {
        document.getElementById("loginError").textContent =
            "Invalid email or password. Please try the demo credentials.";
    }
}

function logout() {
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("loginScreen").style.display = "flex";
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
        document.querySelectorAll(".nav-link").forEach(item =>
            item.classList.remove("active")
        );

        this.classList.add("active");
        showPage(this.dataset.page);
    });
});

function pageHeading(title, description, action = "") {
    return `
        <div class="page-heading">
            <div>
                <h2>${title}</h2>
                <p>${description}</p>
            </div>
            ${action}
        </div>
    `;
}

function metricCard(title, value, unit, icon, change) {
    return `
        <div class="eco-card">
            <div class="d-flex justify-content-between">
                <div>
                    <div class="metric-label">${title}</div>
                    <div class="metric-value">${value}</div>
                    <div class="metric-label">${unit}</div>
                    <div class="metric-change">${change}</div>
                </div>
                <div class="metric-icon"><i class="bi ${icon}"></i></div>
            </div>
        </div>
    `;
}

function chartCard(title, id) {
    return `
        <div class="eco-card">
            <h6 class="section-title">${title}</h6>
            <div class="chart-box">
                <canvas id="${id}"></canvas>
            </div>
        </div>
    `;
}

function showPage(page) {
    activeCharts.forEach(chart => chart.destroy());
    activeCharts = [];

    const content = document.getElementById("pageContent");

    const pageNames = {
        dashboard: "Dashboard",
        portfolio: "Factory Portfolio",
        energy: "Energy Monitoring",
        water: "Water Monitoring",
        waste: "Waste Management",
        wastewater: "Wastewater Quality",
        analytics: "Analytics & Reports",
        network: "Industry Network",
        settings: "Settings"
    };

    document.getElementById("breadcrumb").textContent =
        "Workspace / " + (pageNames[page] || "Dashboard");

    const pages = {
        dashboard: dashboardPage,
        portfolio: portfolioPage,
        energy: energyPage,
        water: waterPage,
        waste: wastePage,
        wastewater: wastewaterPage,
        analytics: analyticsPage,
        network: networkPage,
        settings: settingsPage
    };

    content.innerHTML = (pages[page] || dashboardPage)();

    if (page === "dashboard") drawDashboardCharts();
    if (page === "energy") drawEnergyChart();
    if (page === "water") drawWaterChart();
    if (page === "waste") drawWasteChart();
    if (page === "analytics") drawAnalyticsChart();
}

// DASHBOARD

function dashboardPage() {
    return `
        ${pageHeading(
            "Sustainability Overview",
            "Monitor your factory's environmental performance."
        )}

        <div class="row g-3 mb-4">
            <div class="col-xl-3 col-md-6">
                ${metricCard("Electricity Consumption", "15,000", "kWh this month",
                    "bi-lightning-charge", "● Monthly sample data")}
            </div>

            <div class="col-xl-3 col-md-6">
                ${metricCard("Water Consumption", "5,00,000", "Litres this month",
                    "bi-droplet", "● Monthly sample data")}
            </div>

            <div class="col-xl-3 col-md-6">
                ${metricCard("Carbon Emissions", "10.5", "Tonnes CO₂e",
                    "bi-cloud", "● Electricity estimate only")}
            </div>

            <div class="col-xl-3 col-md-6">
                ${metricCard("Waste Recycling", "62.5", "% recycling rate",
                    "bi-recycle", "● 500 kg recycled")}
            </div>
        </div>

        <div class="row g-3 mb-4">
            <div class="col-lg-8">
                ${chartCard("Resource Consumption Overview", "overviewChart")}
            </div>
            <div class="col-lg-4">
                ${chartCard("Waste Composition", "dashboardWasteChart")}
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-7">
                <div class="eco-card">
                    <h6 class="section-title">Factory Information</h6>
                    <table class="eco-table">
                        <tr><td>Factory</td><td><b>GreenWeave Industries</b></td></tr>
                        <tr><td>Location</td><td>Maharashtra, India</td></tr>
                        <tr><td>Industry</td><td>Textile Manufacturing</td></tr>
                        <tr><td>Employees</td><td>120</td></tr>
                        <tr><td>Monthly Production</td><td>10,000 kg</td></tr>
                    </table>
                </div>
            </div>

            <div class="col-lg-5">
                <div class="eco-card">
                    <h6 class="section-title">Sustainability Highlights</h6>
                    <div class="d-flex justify-content-between mb-2">
                        <small>Waste Recycling Rate</small>
                        <b>62.5%</b>
                    </div>
                    <div class="progress mb-4">
                        <div class="progress-bar" style="width:62.5%"></div>
                    </div>

                    <div class="d-flex justify-content-between mb-2">
                        <small>Recorded Waste Recycled</small>
                        <b>500 kg</b>
                    </div>
                    <div class="progress mb-4">
                        <div class="progress-bar" style="width:62.5%"></div>
                    </div>

                    <span class="eco-badge">🌿 Water Saver</span>
                    <span class="eco-badge">♻ Waste Champion</span>
                </div>
            </div>
        </div>
    `;
}

// FACTORY PORTFOLIO

function portfolioPage() {
    return `
        ${pageHeading(
            "Factory Portfolio",
            "Showcase your factory's identity and sustainability journey."
        )}

        <div class="eco-card p-0 overflow-hidden mb-4">
            <div class="cover-banner">
                <div>
                    <span class="eco-badge">Verified demo profile</span>
                    <h2 class="text-white mt-2">GreenWeave Industries</h2>
                    <p class="text-white mb-0">
                        Responsible textile manufacturing · Maharashtra, India
                    </p>
                </div>
            </div>

            <div class="factory-avatar">🌿</div>

            <div class="p-4">
                <div class="d-flex justify-content-between flex-wrap gap-3">
                    <div>
                        <h5>GreenWeave Industries</h5>
                        <p class="muted small">
                            Textile Manufacturing · 120 Employees
                        </p>
                        <p class="small">
                            Monitor Resources. Minimise Waste. Maximise Sustainability.
                        </p>
                    </div>

                    <button class="btn btn-outline-eco btn-sm"
                        onclick="editFactory()">
                        <i class="bi bi-pencil"></i> Edit Profile
                    </button>
                </div>
            </div>
        </div>

        <div class="portfolio-tabs">
            <button class="active" onclick="portfolioTab('overview',this)">Overview</button>
            <button onclick="portfolioTab('initiatives',this)">Green Initiatives</button>
            <button onclick="portfolioTab('reports',this)">Reports</button>
            <button onclick="portfolioTab('achievements',this)">Achievements</button>
            <button onclick="portfolioTab('connections',this)">Connections</button>
        </div>

        <div id="portfolioTabContent">
            ${portfolioTabContent("overview")}
        </div>
    `;
}

function portfolioTab(tab, button) {
    document.querySelectorAll(".portfolio-tabs button").forEach(item =>
        item.classList.remove("active")
    );

    button.classList.add("active");

    document.getElementById("portfolioTabContent").innerHTML =
        portfolioTabContent(tab);
}

function portfolioTabContent(tab) {
    const content = {
        overview: `
            <div class="row g-3">
                <div class="col-lg-8">
                    <div class="eco-card">
                        <h6 class="section-title">About the Factory</h6>
                        <p class="small muted">
                            GreenWeave Industries is a sample textile manufacturing
                            company profile demonstrating how industrial facilities
                            can share their sustainability journey.
                        </p>
                        <h6 class="mt-4">Sustainability Goals</h6>
                        <ul class="small muted">
                            <li>Improve water-use efficiency.</li>
                            <li>Increase responsible waste recycling.</li>
                            <li>Monitor electricity-related carbon emissions.</li>
                            <li>Encourage resource-efficient production.</li>
                        </ul>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="eco-card">
                        <h6 class="section-title">Factory Details</h6>
                        <p class="small">Industry: Textile</p>
                        <p class="small">Location: Maharashtra</p>
                        <p class="small">Employees: 120</p>
                        <p class="small">Production: 10,000 kg/month</p>
                    </div>
                </div>
            </div>

            <div class="eco-card mt-3">
                <h6 class="section-title">Latest Activity</h6>
                <p class="small">
                    🌿 Our sample profile highlights a water conservation
                    initiative in textile washing operations.
                </p>
                <small class="muted">Illustrative portfolio update</small>
            </div>
        `,

        initiatives: `
            <div class="eco-card">
                <h6 class="section-title">Green Initiatives</h6>
                <div class="row g-3">
                    <div class="col-md-4">
                        <span class="metric-icon">💧</span>
                        <h6 class="mt-3">Water Reuse</h6>
                        <p class="small muted">Exploring reuse of process water.</p>
                    </div>
                    <div class="col-md-4">
                        <span class="metric-icon">♻</span>
                        <h6 class="mt-3">Waste Recycling</h6>
                        <p class="small muted">Recording recyclable textile waste.</p>
                    </div>
                    <div class="col-md-4">
                        <span class="metric-icon">⚡</span>
                        <h6 class="mt-3">Energy Efficiency</h6>
                        <p class="small muted">Monitoring electricity consumption.</p>
                    </div>
                </div>
            </div>
        `,

        reports: `
            <div class="eco-card">
                <h6 class="section-title">Work Reports</h6>
                <table class="eco-table">
                    <tr><th>Report</th><th>Period</th><th>Type</th><th>Status</th></tr>
                    <tr><td>Resource Summary</td><td>Monthly</td><td>PDF</td><td><span class="eco-badge">Demo</span></td></tr>
                    <tr><td>Waste Report</td><td>Monthly</td><td>PDF</td><td><span class="eco-badge">Demo</span></td></tr>
                    <tr><td>Water Quality Record</td><td>Monthly</td><td>PDF</td><td><span class="eco-badge">Demo</span></td></tr>
                </table>
            </div>
        `,

        achievements: `
            <div class="eco-card">
                <h6 class="section-title">Green Achievement Badges</h6>
                <p class="small muted">
                    Sample badges for demonstrating the portfolio layout.
                    Real badges should require supporting evidence and review.
                </p>
                <div class="d-flex flex-wrap gap-3 mt-4">
                    <span class="eco-badge">💧 Water Saver</span>
                    <span class="eco-badge">♻ Waste Champion</span>
                    <span class="eco-badge">🌱 Green Innovator</span>
                    <span class="eco-badge">⚡ Clean Energy</span>
                </div>
            </div>
        `,

        connections: `
            <div class="eco-card">
                <h6 class="section-title">Industry Connections</h6>
                <p class="small muted">
                    Discover factories and connect with other manufacturers.
                </p>
                <button class="btn btn-eco btn-sm"
                    onclick="showPage('network')">Explore Industry Network</button>
            </div>
        `
    };

    return content[tab] || content.overview;
}

function editFactory() {
    alert("Demo: Factory profile editing can be connected to a backend later.");
}

// ENERGY MONITORING

function energyPage() {
    return `
        ${pageHeading(
            "Energy Monitoring",
            "Track electricity consumption and estimate related emissions."
        )}

        <div class="row g-3 mb-4">
            <div class="col-md-4">
                ${metricCard("Electricity", "15,000", "kWh",
                    "bi-lightning-charge", "Monthly sample")}
            </div>
            <div class="col-md-4">
                ${metricCard("Energy Intensity", "1.5", "kWh per kg fabric",
                    "bi-speedometer2", "Based on 10,000 kg production")}
            </div>
            <div class="col-md-4">
                ${metricCard("Estimated Emissions", "10.5", "Tonnes CO₂e",
                    "bi-cloud", "Electricity only")}
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-8">
                ${chartCard("Monthly Electricity Consumption", "energyChart")}
            </div>
            <div class="col-lg-4">
                <div class="eco-card">
                    <h6 class="section-title">Energy Information</h6>
                    <p class="small muted">
                        Electricity-related emissions are estimated using
                        an illustrative grid factor of 0.70 kg CO₂e/kWh.
                    </p>
                    <h4 class="text-success">10,500 kg CO₂e</h4>
                    <small class="muted">Estimated electricity emissions</small>
                    <hr>
                    <span class="eco-badge">Sample calculation</span>
                </div>
            </div>
        </div>

        <div class="eco-card mt-3">
            <h6 class="section-title">Energy Consumption Record</h6>
            ${recordTable([
                ["Electricity", "15,000", "kWh", "Monthly"],
                ["Fuel", "2,000", "Litres", "Monthly"]
            ])}
        </div>
    `;
}

// WATER MONITORING

function waterPage() {
    return `
        ${pageHeading(
            "Water Monitoring",
            "Monitor freshwater use and recorded wastewater volume."
        )}

        <div class="row g-3 mb-4">
            <div class="col-md-4">
                ${metricCard("Water Consumption", "5,00,000", "Litres",
                    "bi-droplet", "Monthly sample")}
            </div>
            <div class="col-md-4">
                ${metricCard("Water Intensity", "50", "Litres per kg fabric",
                    "bi-water", "Based on monthly production")}
            </div>
            <div class="col-md-4">
                ${metricCard("Wastewater", "3,50,000", "Litres",
                    "bi-moisture", "Recorded monthly volume")}
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-8">
                ${chartCard("Monthly Water Consumption", "waterChart")}
            </div>
            <div class="col-lg-4">
                <div class="eco-card">
                    <h6 class="section-title">Water Management</h6>
                    <p class="small muted">
                        Record water use in washing, dyeing and processing.
                    </p>
                    <span class="eco-badge">Resource Monitoring</span>
                    <p class="small mt-3">
                        Water intensity: <b>50 L/kg fabric</b>
                    </p>
                </div>
            </div>
        </div>

        <div class="eco-card mt-3">
            <h6 class="section-title">Water Records</h6>
            ${recordTable([
                ["Freshwater Consumption", "500,000", "Litres", "Monthly"],
                ["Wastewater Generated", "350,000", "Litres", "Monthly"]
            ])}
        </div>
    `;
}

// WASTE MANAGEMENT

function wastePage() {
    return `
        ${pageHeading(
            "Waste Management",
            "Record industrial waste and monitor recycling performance."
        )}

        <div class="row g-3 mb-4">
            <div class="col-md-4">
                ${metricCard("Total Waste", "800", "kg",
                    "bi-trash", "Monthly sample")}
            </div>
            <div class="col-md-4">
                ${metricCard("Recycled Waste", "500", "kg",
                    "bi-recycle", "Recorded recycled quantity")}
            </div>
            <div class="col-md-4">
                ${metricCard("Recycling Rate", "62.5", "%",
                    "bi-pie-chart", "500 / 800 × 100")}
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-7">
                ${chartCard("Waste Composition", "wasteChart")}
            </div>
            <div class="col-lg-5">
                <div class="eco-card">
                    <h6 class="section-title">Recycling Progress</h6>
                    <div class="metric-value">62.5%</div>
                    <div class="progress mt-3 mb-3">
                        <div class="progress-bar" style="width:62.5%"></div>
                    </div>
                    <p class="small muted">
                        500 kg recycled out of 800 kg total recorded waste.
                    </p>
                    <span class="eco-badge">Waste tracking</span>
                </div>
            </div>
        </div>

        <div class="eco-card mt-3">
            <h6 class="section-title">Waste Category Records</h6>
            ${recordTable(
                ecoData.waste.map(item =>
                    [item.name, item.amount, "kg", "Recorded"]
                )
            )}
        </div>
    `;
}

// WASTEWATER QUALITY

function wastewaterPage() {
    return `
        ${pageHeading(
            "Wastewater Quality",
            "Maintain laboratory readings and review recorded parameters."
        )}

        <div class="eco-card mb-4">
            <div class="d-flex justify-content-between flex-wrap gap-2">
                <div>
                    <h6 class="section-title">Latest Sample Record</h6>
                    <p class="small muted">
                        GreenWeave Industries · Illustrative laboratory data
                    </p>
                </div>
                <span class="eco-badge warning-badge">Review required</span>
            </div>

            <div class="row g-3">
                <div class="col-md-3">
                    <div class="metric-label">pH</div>
                    <div class="metric-value">7.2</div>
                </div>
                <div class="col-md-3">
                    <div class="metric-label">COD</div>
                    <div class="metric-value">180</div>
                    <small class="muted">mg/L</small>
                </div>
                <div class="col-md-3">
                    <div class="metric-label">BOD</div>
                    <div class="metric-value">30</div>
                    <small class="muted">mg/L</small>
                </div>
                <div class="col-md-3">
                    <div class="metric-label">TSS</div>
                    <div class="metric-value">40</div>
                    <small class="muted">mg/L</small>
                </div>
            </div>
        </div>

        <div class="eco-card">
            <h6 class="section-title">Water Quality Parameters</h6>
            <table class="eco-table">
                <tr>
                    <th>Parameter</th>
                    <th>Reading</th>
                    <th>Unit</th>
                    <th>Review Status</th>
                </tr>
                ${ecoData.wastewaterQuality.map(item => `
                    <tr>
                        <td>${item.parameter}</td>
                        <td><b>${item.value}</b></td>
                        <td>${item.unit || "—"}</td>
                        <td>
                            <span class="eco-badge ${
                                item.status === "Normal" ? "" : "warning-badge"
                            }">${item.status}</span>
                        </td>
                    </tr>
                `).join("")}
            </table>
            <p class="small muted mt-3">
                These are illustrative readings, not a compliance assessment.
                Actual readings must come from laboratory testing and be compared
                with the applicable discharge requirements.
            </p>
        </div>
    `;
}

// ANALYTICS & REPORTS

function analyticsPage() {
    return `
        ${pageHeading(
            "Analytics & Reports",
            "Review environmental indicators and generate a demo report.",
            `<button class="btn btn-eco btn-sm" onclick="downloadReport()">
                <i class="bi bi-download"></i> Download CSV
            </button>`
        )}

        <div class="row g-3 mb-4">
            <div class="col-md-4">
                ${metricCard("Electricity Intensity", "1.5", "kWh/kg fabric",
                    "bi-lightning", "Monthly sample")}
            </div>
            <div class="col-md-4">
                ${metricCard("Water Intensity", "50", "L/kg fabric",
                    "bi-droplet", "Monthly sample")}
            </div>
            <div class="col-md-4">
                ${metricCard("Waste Intensity", "80", "g/kg fabric",
                    "bi-recycle", "Monthly sample")}
            </div>
        </div>

        <div class="row g-3">
            <div class="col-lg-8">
                ${chartCard("Resource Performance", "analyticsChart")}
            </div>
            <div class="col-lg-4">
                <div class="eco-card">
                    <h6 class="section-title">Reporting Period</h6>
                    <select class="form-select mb-3" id="reportPeriod">
                        <option>Monthly</option>
                        <option>Quarterly</option>
                        <option>Yearly</option>
                    </select>
                    <button class="btn btn-eco w-100"
                        onclick="downloadReport()">
                        Generate CSV Report
                    </button>
                    <p class="small muted mt-3">
                        Exports the illustrative sample records.
                    </p>
                </div>
            </div>
        </div>
    `;
}

// INDUSTRY NETWORK

function networkPage() {
    return `
        ${pageHeading(
            "Industry Network",
            "Discover factories, exchange sustainability ideas and connect."
        )}

        <div class="eco-card mb-4">
            <h6 class="section-title">Share an Update</h6>
            <textarea id="postInput" class="form-control mb-3" rows="3"
                placeholder="Share a sustainability update with the industry..."></textarea>
            <button class="btn btn-eco btn-sm" onclick="createPost()">
                <i class="bi bi-send"></i> Publish Update
            </button>
        </div>

        <div id="networkPosts">
            <div class="post-card">
                <div class="d-flex gap-3">
                    <div class="avatar">GW</div>
                    <div>
                        <b class="small">GreenWeave Industries</b>
                        <p class="muted small mb-0">Maharashtra · Sample post</p>
                    </div>
                </div>
                <h6 class="mt-3">Our water conservation initiative 💧</h6>
                <p class="small muted">
                    We are exploring a water reuse process in textile washing
                    operations as part of our resource-efficiency journey.
                </p>
                <span class="eco-badge">Water Conservation</span>
                <div class="post-actions">
                    <button onclick="appreciate(this)">
                        <i class="bi bi-hand-thumbs-up"></i> Appreciate
                    </button>
                    <button onclick="commentPost()">
                        <i class="bi bi-chat"></i> Comment
                    </button>
                    <button onclick="sharePost()">
                        <i class="bi bi-share"></i> Share
                    </button>
                </div>
            </div>
        </div>

        <div class="eco-card mt-4">
            <h6 class="section-title">Discover Factories</h6>
            ${ecoData.factories.map((factory, index) => `
                <div class="setting-row">
                    <div>
                        <b class="small">${factory.name}</b>
                        <p class="small muted mb-0">
                            ${factory.industry} · ${factory.location}
                        </p>
                        <small class="muted">${factory.description}</small>
                    </div>
                    <button class="btn btn-outline-eco btn-sm"
                        onclick="connectFactory(${index}, this)">
                        Connect
                    </button>
                </div>
            `).join("")}
        </div>
    `;
}

// SETTINGS

function settingsPage() {
    return `
        ${pageHeading(
            "Settings",
            "Manage your demo profile and application preferences."
        )}

        <div class="eco-card">
            <h6 class="section-title">Factory Information</h6>

            <div class="mb-3">
                <label class="form-label small">Factory Name</label>
                <input class="form-control" id="factoryName"
                    value="GreenWeave Industries">
            </div>

            <div class="mb-3">
                <label class="form-label small">Location</label>
                <input class="form-control" id="factoryLocation"
                    value="Maharashtra, India">
            </div>

            <div class="mb-3">
                <label class="form-label small">Industry</label>
                <input class="form-control" value="Textile Manufacturing">
            </div>

            <button class="btn btn-eco btn-sm" onclick="saveSettings()">
                Save Changes
            </button>
        </div>

        <div class="eco-card mt-3">
            <h6 class="section-title">Application Preferences</h6>

            <div class="setting-row">
                <div>
                    <b class="small">Email Notifications</b>
                    <p class="small muted mb-0">Demo notification preference</p>
                </div>
                <input type="checkbox" checked>
            </div>

            <div class="setting-row">
                <div>
                    <b class="small">Monthly Reports</b>
                    <p class="small muted mb-0">Receive monthly report reminders</p>
                </div>
                <input type="checkbox" checked>
            </div>
        </div>
    `;
}

// TABLE HELPER

function recordTable(rows) {
    return `
        <table class="eco-table">
            <tr>
                <th>Resource</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Period</th>
            </tr>
            ${rows.map(row => `
                <tr>
                    <td>${row[0]}</td>
                    <td><b>${row[1]}</b></td>
                    <td>${row[2]}</td>
                    <td>${row[3]}</td>
                </tr>
            `).join("")}
        </table>
    `;
}

// CHART HELPER

function createChart(id, type, labels, datasets) {
    const canvas = document.getElementById(id);
    if (!canvas) return;

    const chart = new Chart(canvas, {
        type: type,
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        usePointStyle: true,
                        boxWidth: 8,
                        font: { size: 10 }
                    }
                }
            },
            scales: type === "doughnut" ? {} : {
                y: {
                    beginAtZero: true,
                    grid: { color: "#EDF2ED" },
                    ticks: { font: { size: 10 } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 10 } }
                }
            }
        }
    });

    activeCharts.push(chart);
}

// DASHBOARD CHARTS

function drawDashboardCharts() {
    createChart(
        "overviewChart",
        "line",
        ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        [
            {
                label: "Electricity (kWh)",
                data: [12000, 13500, 12800, 14500, 14000, 15000],
                borderColor: "#27834E",
                backgroundColor: "rgba(39,131,78,.10)",
                fill: true,
                tension: .4
            },
            {
                label: "Water (thousand L)",
                data: [420, 450, 440, 470, 480, 500],
                borderColor: "#6DA9D6",
                backgroundColor: "rgba(109,169,214,.10)",
                fill: false,
                tension: .4
            }
        ]
    );

    createChart(
        "dashboardWasteChart",
        "doughnut",
        ecoData.waste.map(item => item.name),
        [{
            data: ecoData.waste.map(item => item.amount),
            backgroundColor: [
                "#27834E", "#A8DDB7", "#E5A23B",
                "#6DA9D6", "#B8A2D5"
            ],
            borderWidth: 0
        }]
    );
}

// ENERGY CHART

function drawEnergyChart() {
    createChart(
        "energyChart",
        "bar",
        ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        [{
            label: "Electricity (kWh)",
            data: [12000, 13500, 12800, 14500, 14000, 15000],
            backgroundColor: "#27834E",
            borderRadius: 6
        }]
    );
}

// WATER CHART

function drawWaterChart() {
    createChart(
        "waterChart",
        "line",
        ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        [{
            label: "Water (Litres)",
            data: [420000, 450000, 440000, 470000, 480000, 500000],
            borderColor: "#6DA9D6",
            backgroundColor: "rgba(109,169,214,.12)",
            fill: true,
            tension: .4
        }]
    );
}

// WASTE CHART

function drawWasteChart() {
    createChart(
        "wasteChart",
        "doughnut",
        ecoData.waste.map(item => item.name),
        [{
            data: ecoData.waste.map(item => item.amount),
            backgroundColor: [
                "#27834E", "#A8DDB7", "#E5A23B",
                "#6DA9D6", "#B8A2D5"
            ],
            borderWidth: 0
        }]
    );
}

// ANALYTICS CHART

function drawAnalyticsChart() {
    createChart(
        "analyticsChart",
        "bar",
        ["Electricity", "Water", "Waste", "Recycled Waste"],
        [{
            label: "Recorded quantity",
            data: [15000, 500000, 800, 500],
            backgroundColor: [
                "#27834E", "#6DA9D6", "#E5A23B", "#A8DDB7"
            ],
            borderRadius: 6
        }]
    );
}

// DEMO INTERACTIONS

function appreciate(button) {
    button.innerHTML = '<i class="bi bi-hand-thumbs-up-fill"></i> Appreciated';
    button.style.color = "#27834E";
}

function commentPost() {
    const comment = prompt("Write your comment:");
    if (comment && comment.trim()) {
        alert("Demo comment added: " + comment);
    }
}

function sharePost() {
    alert("Demo: Post share action selected.");
}

function connectFactory(index, button) {
    button.textContent = "Connected";
    button.disabled = true;
    button.classList.remove("btn-outline-eco");
    button.classList.add("btn-eco");
}

function createPost() {
    const input = document.getElementById("postInput");
    const message = input.value.trim();

    if (!message) {
        alert("Please enter an update first.");
        return;
    }

    const post = document.createElement("div");
    post.className = "post-card";

    const title = document.createElement("h6");
    title.textContent = "GreenWeave Industries";

    const text = document.createElement("p");
    text.className = "small muted mt-3";
    text.textContent = message;

    const note = document.createElement("small");
    note.className = "muted";
    note.textContent = "Demo activity update";

    post.append(title, text, note);

    document.getElementById("networkPosts").prepend(post);
    input.value = "";
}

function saveSettings() {
    const name = document.getElementById("factoryName").value.trim();
    const location = document.getElementById("factoryLocation").value.trim();

    if (!name || !location) {
        alert("Please complete the factory name and location.");
        return;
    }

    alert("Demo settings saved for this page session.");
}

function downloadReport() {
    const rows = [
        ["Indicator", "Value", "Unit"],
        ["Electricity Consumption", 15000, "kWh"],
        ["Water Consumption", 500000, "Litres"],
        ["Fuel Consumption", 2000, "Litres"],
        ["Total Solid Waste", 800, "kg"],
        ["Recycled Waste", 500, "kg"],
        ["Wastewater", 350000, "Litres"],
        ["Electricity Emissions", 10500, "kg CO2e"]
    ];

    const csv = rows.map(row =>
        row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "EcoTrack_Sustainability_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
}
