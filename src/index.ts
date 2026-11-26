import * as core from "@actions/core";
import * as fs from "fs";
import * as path from "path";

async function generateDashboard() {
    const summary = core.summary
        .addHeading("QA Automation Dashboard")
        .addTable([
            [
                { data: "Metric", header: true },
                { data: "Value", header: true }
            ],
            ["Passed", "120"],
            ["Failed", "5"],
            ["Skipped", "3"]
        ]);

    const markdown = summary.stringify();

    const workspace = process.cwd();
    const filePath = path.join(workspace, "dashboard.md");

    fs.writeFileSync(filePath, markdown);

    console.log(`Dashboard created: ${filePath}`);

   
}

generateDashboard();