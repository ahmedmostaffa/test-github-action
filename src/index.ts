import * as core from "@actions/core";

async function generateDashboard() {
    await core.summary
        .addHeading("QA Automation Dashboard")
        .addTable([
            ["Metric", "Value"],
            ["Passed", "120"],
            ["Failed", "5"],
            ["Skipped", "3"]
        ])
        .write();

    console.log("Dashboard generated!");
}

generateDashboard();