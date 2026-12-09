const { test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const app = require("./app");

test("Application health check", async () => {
    const server = app.listen(0, "127.0.0.1");
    try {
        await once(server, "listening");
        const port = server.address().port;
        const response = await fetch(
            `http://127.0.0.1:${port}/health`
        );
        assert.equal(response.status, 200);
        const data = await response.json();
        assert.equal(data.status, "healthy");
    } finally {
        server.close();
    }
});
