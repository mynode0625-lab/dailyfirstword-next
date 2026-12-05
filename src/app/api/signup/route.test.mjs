import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "./route.ts";

const post = (body) =>
  POST(new Request("http://x/api/signup", { method: "POST", body: JSON.stringify(body) }));

test("잘못된 입력은 400", async () => {
  assert.equal((await post({ email: "abc", agree: true })).status, 400);
  assert.equal((await post({ email: "a@b.co", agree: false })).status, 400);
  assert.equal((await POST(new Request("http://x", { method: "POST", body: "{" }))).status, 400);
});

test("키가 없으면 메일을 보내지 않고 500", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await post({ email: "a@b.co", agree: true })).status, 500);
});

test("올바른 신청은 Resend로 전송", async () => {
  process.env.RESEND_API_KEY = "test";
  process.env.EMAIL_TO = "owner@example.com";
  let sent;
  globalThis.fetch = async (url, init) => {
    sent = { url, body: JSON.parse(init.body) };
    return Response.json({ id: "1" });
  };
  assert.equal((await post({ email: " a@b.co ", device: "iphone", agree: true })).status, 200);
  assert.equal(sent.url, "https://api.resend.com/emails");
  assert.deepEqual(sent.body.to, ["owner@example.com"]);
  assert.equal(sent.body.reply_to, "a@b.co");
});

test("Resend 연결이 끊겨도 502로 응답", async () => {
  globalThis.fetch = async () => {
    throw new Error("network");
  };
  assert.equal((await post({ email: "a@b.co", agree: true })).status, 502);
});
