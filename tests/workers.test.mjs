import assert from "node:assert/strict"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { pathToFileURL } from "node:url"
import { build } from "vite"

test("the browser bundle starts workers without a Node process global", async t => {
  const directory = await mkdtemp(join(tmpdir(), "onamea-workers-test-"))
  t.after(() => rm(directory, { recursive: true, force: true }))

  const result = await build({
    logLevel: "silent",
    build: {
      write: false,
      minify: false,
      lib: { entry: "lib/mining.ts", formats: ["es"] }
    }
  })
  const outputs = Array.isArray(result) ? result : [result]
  const bundle = outputs.flatMap(output => output.output).find(output => output.type === "chunk" && output.isEntry)
  assert.ok(bundle)
  const file = join(directory, "mining.mjs")
  await writeFile(file, bundle.code)

  const originalProcess = globalThis.process
  const originalLocation = globalThis.location
  const originalWorker = globalThis.Worker
  const ponyfill = Symbol.for("import-meta-ponyfill-esmodule")
  const originalPonyfill = Object.getOwnPropertyDescriptor(globalThis, ponyfill)
  const workers = []
  t.after(() => {
    globalThis.process = originalProcess
    globalThis.location = originalLocation
    globalThis.Worker = originalWorker
    if (originalPonyfill) Object.defineProperty(globalThis, ponyfill, originalPonyfill)
    else Reflect.deleteProperty(globalThis, ponyfill)
  })

  Reflect.deleteProperty(globalThis, ponyfill)
  globalThis.process = undefined
  globalThis.location = new URL("https://example.test/")
  globalThis.Worker = class {
    constructor(url, options) {
      this.url = url
      this.options = options
      workers.push(this)
    }
    postMessage(message) {
      this.message = message
    }
    terminate() {
      this.terminated = true
    }
  }
  t.mock.method(console, "log", () => {})

  const mining = await import(pathToFileURL(file).href)
  const pending = mining.startMining("Ed25519", "AAAA")
  assert.equal(workers.length, 8)
  assert.equal(workers[0].url, "https://example.test/workers/worker.js")
  assert.equal(workers[0].options.type, "module")
  assert.equal(workers[0].message.name, "AAAA")
  mining.stopMining()
  await pending
  assert.ok(workers.every(worker => worker.terminated))
})
