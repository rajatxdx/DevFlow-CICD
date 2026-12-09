
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(
    path.join(__dirname, "index.html"), "utf8"
);

const css = fs.readFileSync(
    path.join(__dirname, "style.css"), "utf8"
);

const js = fs.readFileSync(
    path.join(__dirname, "script.js"), "utf8"
);

test("HTML file should contain dashboard title", () => {
    assert.match(html, /CI\/CD Dashboard/);
});

test("HTML should connect CSS and JavaScript", () => {
    assert.match(html, /href="style.css"/);
    assert.match(html, /src="script.js"/);
});

test("Dashboard should contain all pipeline stages", () => {
    assert.match(html, /Source/);
    assert.match(html, /Build/);
    assert.match(html, /Test/);
    assert.match(html, /Deploy/);
});

test("Dashboard should contain monitoring sections", () => {
    assert.match(html, /Total Builds/);
    assert.match(html, /Successful Builds/);
    assert.match(html, /Failed Builds/);
    assert.match(html, /Success Rate/);
});

test("CSS should contain responsive design", () => {
    assert.match(css, /@media/);
});

test("JavaScript should contain pipeline execution", () => {
    assert.match(js, /runPipeline/);
    assert.match(js, /updateStats/);
    assert.match(js, /addLog/);
});

test("JavaScript should contain theme functionality", () => {
    assert.match(js, /themeBtn/);
    assert.match(js, /classList\.toggle/);
});
