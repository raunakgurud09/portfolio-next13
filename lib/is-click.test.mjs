import { test } from "node:test"
import assert from "node:assert/strict"
import { isClick } from "./is-click.ts"

test("no movement is a click", () => assert.equal(isClick({ x: 10, y: 10 }, { x: 10, y: 10 }), true))
test("4px of movement is a click", () => assert.equal(isClick({ x: 0, y: 0 }, { x: 4, y: 0 }), true))
test("5px of movement is a drag", () => assert.equal(isClick({ x: 0, y: 0 }, { x: 5, y: 0 }), false))
test("diagonal distance is measured, not per-axis", () => assert.equal(isClick({ x: 0, y: 0 }, { x: 4, y: 4 }), false))
test("threshold can be overridden", () => assert.equal(isClick({ x: 0, y: 0 }, { x: 8, y: 0 }, 10), true))
