const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");

let server;

before(async () => {
    server = spawn(process.execPath, ["app.js"], {
        stdio: "ignore"
    });

    for (let i = 0; i < 30; i++) {
        try {
            const response = await fetch("http://127.0.0.1:3000/health");
            if (response.ok) return;
        } catch {}

        await new Promise(resolve => setTimeout(resolve, 500));
    }

    throw new Error("Application failed to start");
});

after(() => {
    if (server) server.kill();
});

test("Homepage returns HTTP status 200", async () => {
    const response = await fetch("http://127.0.0.1:3000");
    assert.equal(response.status, 200);
});

test("Homepage contains Cats vs Dogs title", async () => {
    const response = await fetch("http://127.0.0.1:3000");
    const html = await response.text();
    assert.ok(html.includes("Cats vs Dogs"));
});

test("Cats voting button is available", async () => {
    const response = await fetch("http://127.0.0.1:3000");
    const html = await response.text();
    assert.ok(html.includes("Vote for Cats"));
});

test("Dogs voting button is available", async () => {
    const response = await fetch("http://127.0.0.1:3000");
    const html = await response.text();
    assert.ok(html.includes("Vote for Dogs"));
});

test("Health endpoint returns OK", async () => {
    const response = await fetch("http://127.0.0.1:3000/health");
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "OK");
});
