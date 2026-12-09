
// ==========================================
// DEVFLOW - CI/CD DASHBOARD
// Interactive Pipeline Controller
// ==========================================

let totalBuilds = 128;
let successBuilds = 116;
let failedBuilds = 12;
let isRunning = false;

const runBtn = document.getElementById("runBtn");
const themeBtn = document.getElementById("themeBtn");
const clearLogs = document.getElementById("clearLogs");

const stages = [
    "stage1",
    "stage2",
    "stage3",
    "stage4"
];

// Update dashboard statistics
function updateStats() {
    document.getElementById("totalBuilds").innerText = totalBuilds;
    document.getElementById("successBuilds").innerText = successBuilds;
    document.getElementById("failedBuilds").innerText = failedBuilds;

    let rate = totalBuilds > 0
        ? (successBuilds / totalBuilds) * 100
        : 0;

    document.getElementById("successRate").innerText =
        rate.toFixed(1) + "%";
}

// Add activity logs
function addLog(message, type = "success") {
    const logs = document.getElementById("logs");

    const log = document.createElement("div");
    log.className = "log-item";

    const dot = document.createElement("span");
    dot.className = "log-dot";

    if (type === "error") {
        dot.style.background = "#ff6c80";
    } else if (type === "info") {
        dot.style.background = "#6285ff";
    }

    const content = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = message;

    const time = document.createElement("small");
    time.textContent = new Date().toLocaleTimeString();

    content.appendChild(title);
    content.appendChild(time);

    log.appendChild(dot);
    log.appendChild(content);

    logs.prepend(log);
}

// Update individual pipeline stages
function updateStage(index, status, message) {
    const stage = document.getElementById(stages[index]);

    stage.classList.remove("running", "success", "failed");
    stage.classList.add(status);

    const stageText = stage.querySelector("span");
    stageText.innerText = message;
}

// Reset pipeline
function resetPipeline() {
    stages.forEach((id) => {
        const stage = document.getElementById(id);

        stage.classList.remove(
            "running",
            "success",
            "failed"
        );

        stage.querySelector("span").innerText = "Waiting";
    });
}

// Pipeline execution
async function runPipeline() {

    if (isRunning) return;

    isRunning = true;
    runBtn.disabled = true;
    runBtn.innerText = "⏳ Pipeline Running...";

    resetPipeline();

    document.getElementById("pipelineStatus").innerText =
        "● Running";

    document.getElementById("pipelineMessage").innerText =
        "Pipeline execution started...";

    addLog("New pipeline execution started", "info");

    const startTime = Date.now();

    // Simulated stages for dashboard demonstration
    const stageNames = [
        "Source code fetched from Git",
        "Build process completed",
        "Automated testing completed",
        "Application deployment completed"
    ];

    let failed = false;

    for (let i = 0; i < stages.length; i++) {

        updateStage(i, "running", "Running...");

        document.getElementById("pipelineMessage").innerText =
            stageNames[i];

        addLog(stageNames[i], "info");

        await new Promise(resolve =>
            setTimeout(resolve, 1300)
        );

        // Simulated test failure: approximately 10%
        if (i === 2 && Math.random() < 0.1) {

            updateStage(i, "failed", "Failed");

            addLog("Automated testing failed", "error");

            failed = true;
            break;
        }

        updateStage(i, "success", "Completed");

        addLog(stageNames[i] + " - SUCCESS");
    }

    totalBuilds++;

    if (failed) {

        failedBuilds++;

        document.getElementById("pipelineStatus").innerText =
            "● Failed";

        document.getElementById("pipelineMessage").innerText =
            "Pipeline failed. Check the activity logs.";

        document.getElementById("deployStatus").innerText =
            "Deployment not completed";

        addLog("Pipeline execution failed", "error");

    } else {

        successBuilds++;

        document.getElementById("pipelineStatus").innerText =
            "● Successful";

        document.getElementById("pipelineMessage").innerText =
            "All pipeline stages completed successfully!";

        document.getElementById("deployStatus").innerText =
            "Deployment successful";

        document.getElementById("deployVersion").innerText =
            "Build #" + totalBuilds;

        addLog("Application deployed successfully");
    }

    const duration = (
        (Date.now() - startTime) / 1000
    ).toFixed(1);

    document.getElementById("buildTimer").innerText =
        "Last build: " + duration + " seconds";

    updateStats();

    runBtn.disabled = false;
    runBtn.innerText = "▶ Run Pipeline";

    isRunning = false;
}

// Run pipeline button
runBtn.addEventListener("click", runPipeline);

// Dark / Light theme
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const lightMode =
        document.body.classList.contains("light");

    themeBtn.innerText = lightMode ? "☀" : "☾";

    addLog(
        lightMode
            ? "Light mode activated"
            : "Dark mode activated",
        "info"
    );
});

// Clear activity logs
clearLogs.addEventListener("click", () => {

    document.getElementById("logs").innerHTML = "";

    addLog("Activity logs cleared", "info");
});

// Initial dashboard setup
updateStats();

addLog("DevFlow dashboard initialized");
addLog("System health check completed");
addLog("Waiting for pipeline execution", "info");

console.log("DevFlow CI/CD Dashboard Loaded Successfully");
