import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inputs } from './inputs.mjs'
import { eur, fill } from './figures.mjs'

test('the price input is 15 euros a month', () => {
  assert.equal(inputs.price, 15)
})

test('eur formats euros with the sign and thousands commas', () => {
  assert.equal(eur(15), '€15')
  assert.equal(eur(1576606), '€1,576,606')
})

test('fill replaces each placeholder with its figure', () => {
  assert.equal(fill('at {{price_eur}}/month, {{price_euros}} a month'), 'at €15/month, 15 euros a month')
})

test('fill rejects an unknown placeholder and names it', () => {
  assert.throws(() => fill('at {{prcie_eur}}/month'), /prcie_eur/)
})

test('the yearly price is twelve months of the price', () => {
  assert.equal(fill('{{price_year_eur}}/year, {{price_year}} a year'), '€180/year, 180 a year')
})

test('fill leaves a spaced Vue mustache alone', () => {
  assert.equal(fill('{{ $page }} {{ total }}'), '{{ $page }} {{ total }}')
})
