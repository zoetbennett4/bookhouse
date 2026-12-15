import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = fs.readFileSync(new URL("../widget/Bookhouse.js", import.meta.url), "utf8");
const sessionKey = "zoes-bookhouse-widget-session-v1";
const accessToken = "fixture-access-token";
const refreshedToken = "fixture-refreshed-token";
const userID = "fixture-reader";
const book = {
  id: "00000000-0000-4000-8000-000000000001",
  title: "A Book for Testing",
  collection: "owned",
  status: "reading",
  pages: 200,
  current_page: 50,
};

function tokenResponse(token = accessToken) {
  return {
    access_token: token,
    refresh_token: "fixture-refresh-" + token,
    expires_in: 3600,
    user: { id: userID },
  };
}

function environment(respond) {
  const values = new Map();
  const requests = [];
  class NativeRequest {
    #headers = {};
    constructor(url) { this.url = url; }
    // Native dictionary properties return a bridged copy, not a live JS object.
    get headers() { return { ...this.#headers }; }
    set headers(value) { this.#headers = { ...value }; }
    async loadJSON() {
      const request = {
        url: this.url,
        headers: this.headers,
        body: this.body,
        method: this.method || "GET",
      };
      requests.push(request);
      const { status = 200, data } = await respond(request);
      this.response = { statusCode: status };
      return data;
    }
  }
  const context = vm.createContext({
    Request: NativeRequest,
    Keychain: {
      contains: key => values.has(key),
      get: key => values.get(key),
      set: (key, value) => values.set(key, value),
      remove: key => values.delete(key),
    },
  });
  const functions = source.replace(/await main\(\);\s*Script\.complete\(\);\s*$/, "");
  assert.notEqual(functions, source, "The widget entry point must be excluded from these tests.");
  vm.runInContext(functions + `
    globalThis.widget = { requestJSON, saveSession, loadLibrary, storedValue };
  `, context);
  return { api: context.widget, values, requests };
}

test("the access token survives Scriptable's native header dictionary", async () => {
  const instance = environment(request => ({
    status: request.headers.Authorization === "Bearer " + accessToken ? 200 : 401,
    data: [book],
  }));
  const result = await instance.api.requestJSON("/rest/v1/burrow_books", { token: accessToken });
  assert.equal(result[0].title, book.title);
  assert.equal(instance.requests[0].headers.Authorization, "Bearer " + accessToken);
  assert.match(instance.requests[0].headers.apikey, /^sb_publishable_/);
  assert.equal(instance.requests[0].headers["Content-Type"], "application/json");
});

test("a saved sign-in loads the private shelf without refreshing again", async () => {
  const instance = environment(request => {
    assert.ok(request.url.includes("/rest/v1/burrow_books"));
    return {
      status: request.headers.Authorization === "Bearer " + accessToken ? 200 : 401,
      data: [book],
    };
  });
  const session = instance.api.saveSession(tokenResponse());
  const result = await instance.api.loadLibrary(session);
  assert.ok(result.model, "A valid saved session should show books.");
  assert.equal(result.model.books[0].title, book.title);
  assert.equal(instance.requests.length, 1);
});

test("a refreshed token is attached to the following shelf request", async () => {
  const instance = environment(request => {
    if (request.url.includes("/auth/v1/token")) {
      assert.equal(request.method, "POST");
      assert.ok(JSON.parse(request.body).refresh_token);
      assert.equal(request.headers.Authorization, undefined);
      return { data: tokenResponse(refreshedToken) };
    }
    return {
      status: request.headers.Authorization === "Bearer " + refreshedToken ? 200 : 401,
      data: [book],
    };
  });
  const session = instance.api.saveSession(tokenResponse());
  session.expiresAt = 1;
  instance.values.set(sessionKey, JSON.stringify(session));
  const result = await instance.api.loadLibrary(session);
  assert.ok(result.model, "An expired access token should refresh and load books.");
  assert.equal(instance.requests.length, 2);
  assert.equal(instance.api.storedValue(sessionKey).accessToken, refreshedToken);
});

test("a rejected access token refreshes once and retries with the new token", async () => {
  const instance = environment(request => {
    if (request.url.includes("/auth/v1/token")) return { data: tokenResponse(refreshedToken) };
    return {
      status: request.headers.Authorization === "Bearer " + refreshedToken ? 200 : 401,
      data: [book],
    };
  });
  const session = instance.api.saveSession(tokenResponse());
  const result = await instance.api.loadLibrary(session);
  assert.ok(result.model, "Retrying with the replacement token should load books.");
  assert.equal(instance.requests.length, 3);
  assert.equal(instance.requests.at(-1).headers.Authorization, "Bearer " + refreshedToken);
});
