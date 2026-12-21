import assert from "node:assert/strict"
import { test } from "node:test"
import { createServer } from "vite"
import { createIdentity } from "@onamea/crdt"
import { generateKeyPair, publicKeyToPrimaryKey, toNameKey } from "@onamea/types"

test("keeps a local identity available when the API cannot provide it", async t => {
  const keyPair = await generateKeyPair("Ed25519")
  const primaryKey = publicKeyToPrimaryKey("Ed25519", keyPair.publicKey)
  const id = toNameKey(primaryKey.slice(0, 4), primaryKey)
  const identity = { ...(await createIdentity(id)), messages: [], keyPair }
  const values = new Map([["MY_IDENTITY_DATA", JSON.stringify(identity)]])
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key)
    }
  })

  const originalFetch = globalThis.fetch
  let respond
  globalThis.fetch = () => new Promise(resolve => (respond = resolve))
  const server = await createServer({
    configFile: false,
    publicDir: false,
    server: { middlewareMode: true }
  })
  t.after(async () => {
    await server.close()
    globalThis.fetch = originalFetch
    delete globalThis.localStorage
  })

  const state = await server.ssrLoadModule("/lib/myIdentity.ts")
  const storedIdentity = values.get("MY_IDENTITY_DATA")
  const localIdentity = state.myIdentity.value
  assert.equal(state.isFetching.value, true)
  respond(new Response(null, { status: 404 }))
  while (state.isFetching.value) await new Promise(resolve => setImmediate(resolve))

  assert.strictEqual(state.myIdentity.value, localIdentity)
  assert.equal(values.get("MY_IDENTITY_DATA"), storedIdentity)
  assert.equal(state.isSyncedToAPI.value, false)
  assert.match(state.fetchingMyIdentityError.value, /not found.*local identity/i)

  const log = t.mock.method(console, "error", () => {})
  globalThis.fetch = async () => new Response(null, { status: 500 })
  await state.fetchMyIdentity(id, keyPair)
  assert.strictEqual(state.myIdentity.value, localIdentity)
  assert.equal(values.get("MY_IDENTITY_DATA"), storedIdentity)
  assert.match(state.fetchingMyIdentityError.value, /HTTP 500/)
  assert.equal(log.mock.callCount(), 1)

  globalThis.fetch = async () => {
    throw new Error("Network unavailable")
  }
  await state.fetchMyIdentity(id, keyPair)
  assert.strictEqual(state.myIdentity.value, localIdentity)
  assert.equal(values.get("MY_IDENTITY_DATA"), storedIdentity)
  assert.equal(state.fetchingMyIdentityError.value, "Network unavailable")

  globalThis.fetch = async () => new Response(JSON.stringify(identity), { status: 200 })
  await state.fetchMyIdentity(id, keyPair)
  assert.equal(state.myIdentity.value.id, id)
  assert.equal(state.isSyncedToAPI.value, true)
  assert.equal(state.fetchingMyIdentityError.value, undefined)
  assert.equal(state.isFetching.value, false)

  globalThis.fetch = async () => new Response(null, { status: 404 })
  await state.fetchMyIdentity(id, keyPair)
  globalThis.fetch = async (_url, options) =>
    new Response(JSON.stringify([{ ...identity, messages: JSON.parse(options.body) }]))
  assert.equal(await state.publishMyIdentity(), true)
  assert.equal(state.isSyncedToAPI.value, true)
  assert.equal(state.fetchingMyIdentityError.value, undefined)

  globalThis.fetch = () => new Promise(resolve => (respond = resolve))
  const pendingFetch = state.fetchMyIdentity(id, keyPair)
  globalThis.fetch = async (_url, options) =>
    new Response(JSON.stringify([{ ...identity, messages: JSON.parse(options.body) }]))
  assert.equal(await state.publishMyIdentity(), true)
  respond(new Response(null, { status: 404 }))
  await pendingFetch
  assert.equal(state.isSyncedToAPI.value, true)
  assert.equal(state.fetchingMyIdentityError.value, undefined)
})
