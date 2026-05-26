const departments = [
  {
    name: "Cardiology",
    revenue: 18.8,
    cost: 11.2,
    patients: 5240,
    wait: 24,
    asset: 91,
    patientSatisfaction: 93,
    doctorSatisfaction: 88,
    doctorUtilization: 86,
    opd: 228,
    ipd: 74,
    emergency: 31,
    admissions: 42,
    discharges: 36,
    todayRevenue: 0.92,
    surgeries: 12,
    bedOccupancy: 82,
    equipmentNeed: "Cath lab nearing peak use. Plan one additional evening slot before buying.",
    alert: "Insurance claim aging crossed 14 days for high-value cardiac cases."
  },
  {
    name: "Radiology",
    revenue: 15.4,
    cost: 8.6,
    patients: 7110,
    wait: 18,
    asset: 94,
    patientSatisfaction: 91,
    doctorSatisfaction: 84,
    doctorUtilization: 89,
    opd: 312,
    ipd: 49,
    emergency: 64,
    admissions: 18,
    discharges: 16,
    todayRevenue: 0.81,
    surgeries: 0,
    bedOccupancy: 0,
    equipmentNeed: "MRI utilization is 94%. Submit second MRI capital request.",
    alert: "MRI demand has exceeded the 90% investment threshold."
  },
  {
    name: "Orthopedics",
    revenue: 12.9,
    cost: 9.8,
    patients: 3120,
    wait: 41,
    asset: 62,
    patientSatisfaction: 82,
    doctorSatisfaction: 79,
    doctorUtilization: 66,
    opd: 164,
    ipd: 58,
    emergency: 22,
    admissions: 31,
    discharges: 28,
    todayRevenue: 0.54,
    surgeries: 9,
    bedOccupancy: 71,
    equipmentNeed: "No new equipment yet. Increase robotic OT utilization first.",
    alert: "Doctor and equipment utilization are below profitability threshold."
  },
  {
    name: "Oncology",
    revenue: 14.1,
    cost: 10.7,
    patients: 2140,
    wait: 32,
    asset: 79,
    patientSatisfaction: 89,
    doctorSatisfaction: 83,
    doctorUtilization: 81,
    opd: 118,
    ipd: 68,
    emergency: 9,
    admissions: 29,
    discharges: 24,
    todayRevenue: 0.67,
    surgeries: 5,
    bedOccupancy: 86,
    equipmentNeed: "Infusion chair demand rising. Add 8-chair day-care bay.",
    alert: "High bed occupancy may delay chemo admissions within 10 days."
  },
  {
    name: "Emergency",
    revenue: 9.8,
    cost: 9.1,
    patients: 9350,
    wait: 53,
    asset: 87,
    patientSatisfaction: 76,
    doctorSatisfaction: 72,
    doctorUtilization: 94,
    opd: 96,
    ipd: 84,
    emergency: 338,
    admissions: 57,
    discharges: 44,
    todayRevenue: 0.49,
    surgeries: 4,
    bedOccupancy: 93,
    equipmentNeed: "Add triage monitors and expand observation beds.",
    alert: "Emergency wait time and bed occupancy are both above CEO thresholds."
  },
  {
    name: "ICU",
    revenue: 11.6,
    cost: 10.4,
    patients: 980,
    wait: 12,
    asset: 88,
    patientSatisfaction: 84,
    doctorSatisfaction: 77,
    doctorUtilization: 91,
    opd: 0,
    ipd: 74,
    emergency: 18,
    admissions: 16,
    discharges: 12,
    todayRevenue: 0.58,
    surgeries: 0,
    bedOccupancy: 96,
    equipmentNeed: "Ventilator buffer below policy. Request 6 additional units.",
    alert: "ICU occupancy is critical at 96%."
  },
  {
    name: "Pediatrics",
    revenue: 7.4,
    cost: 5.8,
    patients: 4380,
    wait: 27,
    asset: 68,
    patientSatisfaction: 90,
    doctorSatisfaction: 86,
    doctorUtilization: 74,
    opd: 246,
    ipd: 38,
    emergency: 21,
    admissions: 22,
    discharges: 20,
    todayRevenue: 0.31,
    surgeries: 2,
    bedOccupancy: 69,
    equipmentNeed: "No immediate equipment buy. Prepare seasonal fever clinic.",
    alert: "Seasonal patient growth expected next month."
  },
  {
    name: "Pharmacy",
    revenue: 10.2,
    cost: 6.9,
    patients: 12400,
    wait: 8,
    asset: 76,
    patientSatisfaction: 87,
    doctorSatisfaction: 81,
    doctorUtilization: 78,
    opd: 520,
    ipd: 168,
    emergency: 92,
    admissions: 0,
    discharges: 0,
    todayRevenue: 0.43,
    surgeries: 0,
    bedOccupancy: 0,
    equipmentNeed: "Automated dispensing can reduce queue time and leakage.",
    alert: "Supplier price increase reduced gross margin by 4.2%."
  },
  {
    name: "Neurology",
    revenue: 13.6,
    cost: 9.9,
    patients: 2860,
    wait: 36,
    asset: 83,
    patientSatisfaction: 88,
    doctorSatisfaction: 82,
    doctorUtilization: 85,
    opd: 142,
    ipd: 54,
    emergency: 19,
    admissions: 27,
    discharges: 23,
    todayRevenue: 0.62,
    surgeries: 3,
    bedOccupancy: 84,
    equipmentNeed: "EEG and neuro-monitoring demand rising. Add shared diagnostics slot capacity.",
    alert: "Stroke pathway turnaround is close to the 30-minute threshold."
  },
  {
    name: "Gynecology",
    revenue: 9.7,
    cost: 6.8,
    patients: 3680,
    wait: 29,
    asset: 73,
    patientSatisfaction: 91,
    doctorSatisfaction: 87,
    doctorUtilization: 79,
    opd: 204,
    ipd: 48,
    emergency: 16,
    admissions: 26,
    discharges: 22,
    todayRevenue: 0.46,
    surgeries: 6,
    bedOccupancy: 78,
    equipmentNeed: "Upgrade fetal monitors before expanding maternity packages.",
    alert: "Evening OPD demand is increasing from working-age patients."
  },
  {
    name: "Gastrointestinal",
    revenue: 8.9,
    cost: 6.6,
    patients: 2940,
    wait: 34,
    asset: 86,
    patientSatisfaction: 85,
    doctorSatisfaction: 80,
    doctorUtilization: 82,
    opd: 176,
    ipd: 42,
    emergency: 12,
    admissions: 21,
    discharges: 19,
    todayRevenue: 0.39,
    surgeries: 4,
    bedOccupancy: 74,
    equipmentNeed: "Endoscopy suite utilization is high. Add weekend scopes before new purchase.",
    alert: "Procedure backlog may reduce next-week revenue capture."
  },
  {
    name: "ENT",
    revenue: 5.8,
    cost: 4.1,
    patients: 3180,
    wait: 22,
    asset: 61,
    patientSatisfaction: 89,
    doctorSatisfaction: 86,
    doctorUtilization: 71,
    opd: 198,
    ipd: 16,
    emergency: 8,
    admissions: 9,
    discharges: 11,
    todayRevenue: 0.24,
    surgeries: 3,
    bedOccupancy: 52,
    equipmentNeed: "No capital buy needed. Improve theater scheduling for minor procedures.",
    alert: "Low OT utilization indicates revenue capacity is unused."
  },
  {
    name: "Ophthalmology",
    revenue: 6.4,
    cost: 4.4,
    patients: 3410,
    wait: 25,
    asset: 69,
    patientSatisfaction: 92,
    doctorSatisfaction: 88,
    doctorUtilization: 76,
    opd: 216,
    ipd: 14,
    emergency: 5,
    admissions: 8,
    discharges: 8,
    todayRevenue: 0.29,
    surgeries: 7,
    bedOccupancy: 47,
    equipmentNeed: "Add cataract campaign before considering new laser equipment.",
    alert: "Competitor cataract pricing pressure detected."
  },
  {
    name: "Pulmonary",
    revenue: 7.8,
    cost: 5.9,
    patients: 2520,
    wait: 31,
    asset: 81,
    patientSatisfaction: 86,
    doctorSatisfaction: 80,
    doctorUtilization: 84,
    opd: 138,
    ipd: 46,
    emergency: 24,
    admissions: 24,
    discharges: 19,
    todayRevenue: 0.35,
    surgeries: 1,
    bedOccupancy: 88,
    equipmentNeed: "Add spirometry stations and reserve oxygen-supported beds for seasonal surge.",
    alert: "Monsoon respiratory load could push beds above 92%."
  },
  {
    name: "Urology",
    revenue: 8.4,
    cost: 5.7,
    patients: 2280,
    wait: 33,
    asset: 78,
    patientSatisfaction: 87,
    doctorSatisfaction: 84,
    doctorUtilization: 80,
    opd: 126,
    ipd: 38,
    emergency: 10,
    admissions: 19,
    discharges: 17,
    todayRevenue: 0.37,
    surgeries: 5,
    bedOccupancy: 72,
    equipmentNeed: "Lithotripsy demand is stable. Improve package conversion first.",
    alert: "Procedure conversion from OPD is below target."
  },
  {
    name: "General Surgery",
    revenue: 11.3,
    cost: 8.1,
    patients: 3740,
    wait: 39,
    asset: 84,
    patientSatisfaction: 84,
    doctorSatisfaction: 78,
    doctorUtilization: 88,
    opd: 168,
    ipd: 76,
    emergency: 34,
    admissions: 41,
    discharges: 35,
    todayRevenue: 0.51,
    surgeries: 14,
    bedOccupancy: 87,
    equipmentNeed: "Add laparoscopic instrument sets to reduce OT turnaround delays.",
    alert: "Doctor satisfaction is low while utilization is high."
  },
  {
    name: "Dermatology",
    revenue: 4.7,
    cost: 2.9,
    patients: 4020,
    wait: 17,
    asset: 58,
    patientSatisfaction: 94,
    doctorSatisfaction: 90,
    doctorUtilization: 69,
    opd: 258,
    ipd: 3,
    emergency: 2,
    admissions: 2,
    discharges: 2,
    todayRevenue: 0.18,
    surgeries: 1,
    bedOccupancy: 12,
    equipmentNeed: "Cosmetic laser program can grow high-margin outpatient revenue.",
    alert: "High satisfaction but low asset utilization suggests marketing upside."
  },
  {
    name: "Physiotherapy",
    revenue: 3.9,
    cost: 2.8,
    patients: 5120,
    wait: 21,
    asset: 64,
    patientSatisfaction: 90,
    doctorSatisfaction: 85,
    doctorUtilization: 73,
    opd: 312,
    ipd: 22,
    emergency: 0,
    admissions: 0,
    discharges: 0,
    todayRevenue: 0.15,
    surgeries: 0,
    bedOccupancy: 0,
    equipmentNeed: "Add post-surgery rehab package bundles before new equipment.",
    alert: "Referral capture from Orthopedics is below target."
  },
  {
    name: "Pathology",
    revenue: 8.2,
    cost: 4.7,
    patients: 10980,
    wait: 14,
    asset: 92,
    patientSatisfaction: 88,
    doctorSatisfaction: 83,
    doctorUtilization: 77,
    opd: 620,
    ipd: 184,
    emergency: 112,
    admissions: 0,
    discharges: 0,
    todayRevenue: 0.36,
    surgeries: 0,
    bedOccupancy: 0,
    equipmentNeed: "Analyzer utilization crossed 90%. Request backup analyzer for uptime protection.",
    alert: "Pathology equipment utilization above 90%, downtime risk is material."
  },
  {
    name: "General Consultation",
    revenue: 6.9,
    cost: 4.2,
    patients: 8920,
    wait: 19,
    asset: 57,
    patientSatisfaction: 91,
    doctorSatisfaction: 86,
    doctorUtilization: 82,
    opd: 548,
    ipd: 18,
    emergency: 26,
    admissions: 12,
    discharges: 10,
    todayRevenue: 0.28,
    surgeries: 0,
    bedOccupancy: 35,
    equipmentNeed: "Add digital queue desks and tele-consult pods before capital equipment.",
    alert: "General Consultation is the largest referral source; protect conversion into specialty departments."
  }
];

const branches = [
  { name: "Central City Hospital", code: "central", multiplier: 1, marginLift: 0, satisfaction: 88, occupancy: 84, wait: 27, risk: "Moderate", market: 34 },
  { name: "North Specialty Center", code: "north", multiplier: 0.58, marginLift: 2.5, satisfaction: 91, occupancy: 76, wait: 21, risk: "Low", market: 22 },
  { name: "South Emergency Campus", code: "south", multiplier: 0.74, marginLift: -1.8, satisfaction: 82, occupancy: 92, wait: 46, risk: "High", market: 27 },
  { name: "West Diagnostics Hub", code: "west", multiplier: 0.42, marginLift: 4.1, satisfaction: 90, occupancy: 61, wait: 16, risk: "Low", market: 17 }
];

let activeBranch = branches[0];

const ambulance = {
  revenue: 2.7,
  tripsToday: 86,
  margin: 31,
  satisfaction: 88
};

const trend = [
  { month: "Jun", revenue: 146, cost: 108 },
  { month: "Jul", revenue: 151, cost: 111 },
  { month: "Aug", revenue: 156, cost: 114 },
  { month: "Sep", revenue: 160, cost: 117 },
  { month: "Oct", revenue: 165, cost: 121 },
  { month: "Nov", revenue: 163, cost: 120 },
  { month: "Dec", revenue: 171, cost: 124 },
  { month: "Jan", revenue: 176, cost: 128 },
  { month: "Feb", revenue: 181, cost: 132 },
  { month: "Mar", revenue: 186, cost: 135 },
  { month: "Apr", revenue: 188, cost: 137 },
  { month: "May", revenue: 191.6, cost: 139.8 }
];

const assets = [
  { name: "MRI Suite A", department: "Radiology", utilization: 94, roi: "4.8x", action: "Approve second MRI capacity plan" },
  { name: "CT Scanner", department: "Emergency", utilization: 89, roi: "3.1x", action: "Reduce downtime contract leakage" },
  { name: "Robotic OT", department: "Orthopedics", utilization: 61, roi: "1.4x", action: "Increase surgeon block utilization" },
  { name: "ICU Ventilators", department: "ICU", utilization: 88, roi: "2.7x", action: "Prepare monsoon demand buffer" }
];

const risks = [
  { type: "Audit", owner: "Quality Office", item: "NABH medication reconciliation audit", due: "Jun 08", level: "Medium" },
  { type: "Litigation", owner: "Legal", item: "Emergency billing dispute review", due: "May 30", level: "High" },
  { type: "Compliance", owner: "Biomedical", item: "Radiology equipment calibration filing", due: "Jun 03", level: "High" },
  { type: "Audit", owner: "Finance", item: "Insurance claim denial sample review", due: "Jun 12", level: "Medium" }
];

const initiatives = [
  { name: "Second MRI business case", owner: "Radiology", progress: 72, status: "Board approval" },
  { name: "Emergency fast-track unit", owner: "Operations", progress: 45, status: "Vendor selection" },
  { name: "Oncology day-care expansion", owner: "Strategy", progress: 61, status: "Civil work" },
  { name: "Digital discharge desk", owner: "Patient Experience", progress: 38, status: "Pilot launch" }
];

const marketShare = [
  { line: "Cardiology", share: 34, competitor: 29 },
  { line: "Radiology", share: 41, competitor: 31 },
  { line: "Orthopedics", share: 22, competitor: 35 },
  { line: "Oncology", share: 28, competitor: 26 },
  { line: "Emergency", share: 37, competitor: 33 }
];

const insights = [
  {
    title: "Radiology is the strongest investment candidate",
    text: "MRI utilization is above 90% and department margin is 44%. A second machine has the clearest revenue expansion case.",
    urgent: false
  },
  {
    title: "Emergency needs conversion discipline",
    text: "Patient volume is high but margin is only 7%. Improve admission conversion, billing capture, and staffing mix.",
    urgent: true
  },
  {
    title: "Orthopedics has hidden capacity",
    text: "Equipment utilization is 62%. Evening surgical blocks could add profit before any new capital spend.",
    urgent: false
  },
  {
    title: "Insurance delays put revenue at risk",
    text: "Claims aging indicates Rs 7.6 Cr exposed this month. Prioritize Cardiology, ICU, and Oncology claim review.",
    urgent: true
  }
];

const formatCr = value => `Rs ${value.toFixed(1)} Cr`;
const formatPercent = value => `${value.toFixed(1)}%`;
const branchScale = value => value * activeBranch.multiplier;

function departmentProfit(dept) {
  return dept.revenue - dept.cost;
}

function departmentMargin(dept) {
  return (departmentProfit(dept) / dept.revenue) * 100;
}

function performanceStatus(dept) {
  const margin = departmentMargin(dept);
  if (margin >= 28 && dept.patientSatisfaction >= 88) return "good";
  if (margin >= 14 && dept.patientSatisfaction >= 82) return "warn";
  return "bad";
}

function summarize() {
  const revenue = branchScale(departments.reduce((sum, dept) => sum + dept.revenue, 0) + ambulance.revenue);
  const rawCost = departments.reduce((sum, dept) => sum + dept.cost, 0) + ambulance.revenue * (1 - ambulance.margin / 100);
  const cost = branchScale(rawCost) * (1 - activeBranch.marginLift / 100);
  const profit = revenue - cost;
  const satisfaction = activeBranch.satisfaction;

  document.getElementById("totalRevenue").textContent = formatCr(revenue);
  document.getElementById("ambulanceRevenue").textContent = formatCr(branchScale(ambulance.revenue));
  document.getElementById("netProfit").textContent = formatCr(profit);
  document.getElementById("hospitalSatisfaction").textContent = formatPercent(satisfaction);
  document.getElementById("riskValue").textContent = "Rs 7.6 Cr";
  document.getElementById("profitDelta").textContent = `${activeBranch.name} margin signal`;

  const nextQuarter = trend.slice(-3).reduce((sum, row) => sum + row.revenue, 0) * 1.09 * activeBranch.multiplier;
  document.getElementById("forecastRevenue").textContent = formatCr(nextQuarter);
  document.getElementById("bestCase").textContent = formatCr(nextQuarter * 1.08);
  document.getElementById("baseCase").textContent = formatCr(nextQuarter);
  document.getElementById("riskCase").textContent = formatCr(nextQuarter * 0.91);
}

function setupBranchSelector() {
  const select = document.getElementById("branchSelect");
  select.innerHTML = branches.map(branch => `
    <option value="${branch.code}">${branch.name}</option>
  `).join("");

  select.addEventListener("change", () => {
    activeBranch = branches.find(branch => branch.code === select.value) || branches[0];
    refreshBranchView();
  });
}

function refreshBranchView() {
  summarize();
  renderBranches();
  renderDepartments();
  renderDepartmentDashboard(departments[0]);
  renderThresholdAlerts();
  drawTrendChart();
}

function renderBranches() {
  const grid = document.getElementById("branchGrid");
  grid.innerHTML = branches.map(branch => {
    const baseRevenue = departments.reduce((sum, dept) => sum + dept.revenue, 0) + ambulance.revenue;
    const baseCost = departments.reduce((sum, dept) => sum + dept.cost, 0) + ambulance.revenue * (1 - ambulance.margin / 100);
    const revenue = baseRevenue * branch.multiplier;
    const cost = baseCost * branch.multiplier * (1 - branch.marginLift / 100);
    const profit = revenue - cost;
    const active = branch.code === activeBranch.code ? "active" : "";

    return `
      <button class="branch-card ${active}" type="button" data-branch="${branch.code}" aria-label="View ${branch.name} performance">
        <header>
          <div>
            <p class="eyebrow">${branch.risk} risk</p>
            <h4>${branch.name}</h4>
          </div>
          <span>${formatPercent(branch.market)}</span>
        </header>
        <strong>${formatCr(profit)}</strong>
        <div class="dept-metrics">
          <span><b>Revenue</b><em>${formatCr(revenue)}</em></span>
          <span><b>Satisfaction</b><em>${formatPercent(branch.satisfaction)}</em></span>
          <span><b>Occupancy</b><em>${formatPercent(branch.occupancy)}</em></span>
          <span><b>ER wait</b><em>${branch.wait} min</em></span>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".branch-card").forEach(button => {
    button.addEventListener("click", () => {
      activeBranch = branches.find(branch => branch.code === button.dataset.branch) || branches[0];
      document.getElementById("branchSelect").value = activeBranch.code;
      refreshBranchView();
      document.getElementById("overview").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderDepartments() {
  const grid = document.getElementById("departmentGrid");
  grid.innerHTML = departments.map((dept, index) => {
    const profit = branchScale(departmentProfit(dept));
    const margin = departmentMargin(dept);
    const status = performanceStatus(dept);

    return `
      <button class="department" type="button" data-index="${index}" aria-label="Open ${dept.name} department dashboard">
        <header>
          <h4>${dept.name}</h4>
          <span class="status ${status}" aria-label="${status} performance"></span>
        </header>
        <strong>${formatCr(profit)}</strong>
        <div class="dept-metrics">
          <span><b>Margin</b><em>${formatPercent(margin)}</em></span>
          <span><b>Revenue</b><em>${formatCr(branchScale(dept.revenue))}</em></span>
          <span><b>Patients</b><em>${Math.round(branchScale(dept.patients)).toLocaleString("en-IN")}</em></span>
          <span><b>Satisfaction</b><em>${formatPercent(dept.patientSatisfaction)}</em></span>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".department").forEach(button => {
    button.addEventListener("click", () => {
      renderDepartmentDashboard(departments[Number(button.dataset.index)]);
      document.getElementById("departmentDetail").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderDepartmentDashboard(dept) {
  const status = performanceStatus(dept);
  document.getElementById("detailTitle").textContent = `${dept.name} CEO Dashboard`;
  document.getElementById("detailStatus").textContent = status === "good" ? "Invest" : status === "warn" ? "Monitor" : "Intervene";

  const bedText = dept.bedOccupancy > 0 ? formatPercent(dept.bedOccupancy) : "N/A";
  document.getElementById("departmentDashboard").className = "detail-dashboard";
  document.getElementById("departmentDashboard").innerHTML = `
    <section class="detail-kpis" aria-label="${dept.name} today at a glance">
      ${metricCard("Admissions", Math.round(branchScale(dept.admissions)))}
      ${metricCard("Discharges", Math.round(branchScale(dept.discharges)))}
      ${metricCard("Today revenue", formatCr(branchScale(dept.todayRevenue)))}
      ${metricCard("Surgeries", Math.round(branchScale(dept.surgeries)))}
      ${metricCard("Bed occupation", bedText)}
    </section>

    <section class="detail-columns">
      <article class="detail-block">
        <p class="eyebrow">People & Patients</p>
        <h4>Experience and utilization</h4>
        ${progressRow("Patient satisfaction", dept.patientSatisfaction, "good")}
        ${progressRow("Doctor satisfaction", dept.doctorSatisfaction, "cyan")}
        ${progressRow("Avg doctor utilization", dept.doctorUtilization, "warn")}
      </article>

      <article class="detail-block">
        <p class="eyebrow">Patient Flow</p>
        <h4>OPD, IPD, emergency</h4>
        <div class="flow-grid">
          ${metricCard("OPD", Math.round(branchScale(dept.opd)))}
          ${metricCard("IPD", Math.round(branchScale(dept.ipd)))}
          ${metricCard("Emergency", Math.round(branchScale(dept.emergency)))}
        </div>
      </article>

      <article class="detail-block">
        <p class="eyebrow">Equipment</p>
        <h4>Utilization and request</h4>
        ${progressRow("Equipment utilization", dept.asset, dept.asset > 88 ? "bad" : "good")}
        <p class="equipment-note">${dept.equipmentNeed}</p>
      </article>
    </section>

    <section class="department-alert ${status === "bad" ? "urgent" : ""}">
      <span>CEO alert</span>
      <b>${dept.alert}</b>
    </section>
  `;
}

function metricCard(label, value) {
  return `
    <div class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `;
}

function progressRow(label, value, tone) {
  return `
    <div class="progress-row">
      <div>
        <span>${label}</span>
        <b>${formatPercent(value)}</b>
      </div>
      <div class="bar ${tone}"><i style="width:${value}%"></i></div>
    </div>
  `;
}

function renderAssets() {
  const list = document.getElementById("assetList");
  list.innerHTML = assets.map(asset => `
    <article class="asset">
      <div class="asset-top">
        <div>
          <b>${asset.name}</b>
          <span>${asset.department}</span>
        </div>
        <strong>${asset.roi}</strong>
      </div>
      <div class="bar"><i style="width:${asset.utilization}%"></i></div>
      <p>${asset.utilization}% utilization - ${asset.action}</p>
    </article>
  `).join("");
}

function renderInsights() {
  const box = document.getElementById("insights");
  box.innerHTML = insights.map(item => `
    <article class="insight ${item.urgent ? "urgent" : ""}">
      <span>${item.urgent ? "Priority alert" : "Growth opportunity"}</span>
      <b>${item.title}</b>
      <p>${item.text}</p>
    </article>
  `).join("");
}

function renderRisks() {
  const list = document.getElementById("riskList");
  list.innerHTML = risks.map(risk => `
    <article class="risk-row ${risk.level.toLowerCase()}">
      <div>
        <span>${risk.type} - ${risk.owner}</span>
        <b>${risk.item}</b>
      </div>
      <strong>${risk.due}</strong>
    </article>
  `).join("");
}

function renderInitiatives() {
  const list = document.getElementById("initiativeList");
  list.innerHTML = initiatives.map(item => `
    <article class="initiative">
      <div class="asset-top">
        <div>
          <b>${item.name}</b>
          <span>${item.owner} - ${item.status}</span>
        </div>
        <strong>${item.progress}%</strong>
      </div>
      <div class="bar"><i style="width:${item.progress}%"></i></div>
    </article>
  `).join("");
}

function renderMarketShare() {
  const list = document.getElementById("marketList");
  list.innerHTML = marketShare.map(item => `
    <article class="market-row">
      <div class="market-head">
        <b>${item.line}</b>
        <span>Us ${item.share}% / competitor ${item.competitor}%</span>
      </div>
      <div class="market-bars">
        <div class="bar"><i style="width:${item.share}%"></i></div>
        <div class="bar competitor"><i style="width:${item.competitor}%"></i></div>
      </div>
    </article>
  `).join("");
}

function renderThresholdAlerts() {
  const generated = departments.flatMap(dept => {
    const alerts = [];
    if (departmentMargin(dept) < 12) alerts.push(`${dept.name}: profit margin below 12%.`);
    if (dept.patientSatisfaction < 80) alerts.push(`${dept.name}: patient satisfaction below 80%.`);
    if (dept.wait > 45) alerts.push(`${dept.name}: wait time above 45 minutes.`);
    if (dept.bedOccupancy > 92) alerts.push(`${dept.name}: bed occupancy above 92%.`);
    if (dept.asset > 90) alerts.push(`${dept.name}: equipment utilization above 90%, capital review required.`);
    return alerts;
  });

  document.getElementById("thresholdAlerts").innerHTML = generated.map(alert => `
    <article class="alert-row">
      <span>Threshold breach</span>
      <b>${alert}</b>
    </article>
  `).join("");
}

function setupNavigation() {
  const links = document.querySelectorAll(".top-nav a");

  links.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      links.forEach(item => item.classList.remove("active"));
      document.querySelectorAll(`[href="${link.getAttribute("href")}"]`).forEach(item => item.classList.add("active"));
    });
  });
}

function drawTrendChart() {
  const canvas = document.getElementById("trendChart");
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * ratio;
  canvas.height = 260 * ratio;
  ctx.scale(ratio, ratio);

  const width = rect.width;
  const height = 260;
  const pad = 34;
  const values = trend.flatMap(row => [row.revenue, row.cost, row.revenue - row.cost + 110]);
  const max = Math.ceil(Math.max(...values) / 10) * 10;
  const min = Math.floor(Math.min(...values) / 10) * 10 - 10;

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(177, 226, 221, 0.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i += 1) {
    const y = pad + i * ((height - pad * 2) / 4);
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(width - pad, y);
    ctx.stroke();
  }

  const point = (row, key, index) => {
    const x = pad + index * ((width - pad * 2) / (trend.length - 1));
    const y = height - pad - ((row[key] - min) / (max - min)) * (height - pad * 2);
    return { x, y };
  };

  const drawLine = (key, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    trend.forEach((row, index) => {
      const p = point(row, key, index);
      if (index === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
  };

  drawLine("revenue", "#6ce5e8");
  drawLine("cost", "#f5b85b");

  ctx.strokeStyle = "#3ddc97";
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 8]);
  ctx.beginPath();
  trend.forEach((row, index) => {
    const profitRow = { profit: row.revenue - row.cost + 110 };
    const p = point(profitRow, "profit", index);
    if (index === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#8ca4a2";
  ctx.font = "12px Inter, sans-serif";
  trend.forEach((row, index) => {
    if (index % 2 === 0 || index === trend.length - 1) {
      const p = point(row, "cost", index);
      ctx.fillText(row.month, p.x - 10, height - 9);
    }
  });

  const legend = [
    ["Revenue", "#6ce5e8"],
    ["Cost", "#f5b85b"],
    ["Profit", "#3ddc97"]
  ];
  legend.forEach(([label, color], index) => {
    const x = pad + index * 96;
    ctx.fillStyle = color;
    ctx.fillRect(x, 12, 10, 10);
    ctx.fillStyle = "#e8f4f2";
    ctx.fillText(label, x + 16, 21);
  });
}

summarize();
setupBranchSelector();
setupNavigation();
renderBranches();
renderDepartments();
renderDepartmentDashboard(departments[0]);
renderAssets();
renderInsights();
renderRisks();
renderInitiatives();
renderMarketShare();
renderThresholdAlerts();
drawTrendChart();
window.addEventListener("resize", drawTrendChart);
