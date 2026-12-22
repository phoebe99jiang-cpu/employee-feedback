// Run against the actual standalone build, including Chrome's native history.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')
const { resolve } = require('node:path')

async function run() {
  const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' })
  try {
    const p = await browser.newPage()
    const errors = []
    p.on('pageerror', (error) => errors.push(error.message))
    p.setDefaultTimeout(3500)
    await p.goto(pathToFileURL(resolve(process.argv[2] || 'dist/index.html')).href)
    const click = (sel) => p.locator(sel).first().click()
    const home = async () => {
      await p.locator('.hero').waitFor()
      assert.equal(new URL(p.url()).hash, '#/')
      assert.equal(await p.locator('.editor').count(), 0)
    }
    const prompt = async (choice) => {
      await p.locator('.el-message-box').waitFor()
      await p.locator('.el-message-box').getByText(choice, { exact: true }).click()
      await p.locator('.el-message-box').waitFor({ state: 'hidden' })
    }
    for (const method of ['button', 'browser']) {
      const back = () => (method === 'button' ? click('.back') : p.goBack())
      await click('.hero .btn')
      await click('.el-switch')
      await back()
      await home()
      console.log(method, 'empty anonymous form returns home')
      await click('.hero .btn')
      await p.locator('#form-title').fill('Keep this suggestion')
      await click('.el-switch')
      await back()
      await prompt('Cancel')
      await p.waitForURL((url) => url.hash === '#/submit')
      assert.equal(await p.locator('#form-title').inputValue(), 'Keep this suggestion')
      assert.equal(await p.locator('#form-contact').count(), 0)
      await back()
      await prompt('Confirm')
      await home()
      console.log(method, 'cancel keeps input and confirm returns home')
    }
    await click('.tools button')
    await click('.hero .btn')
    await click('.el-switch')
    await click('.back')
    await home()
    console.log('Chinese UI returns home')
    await click('.tools button')
    await click('.hero .btn')
    await click('.el-switch')
    await click('.editor .secondary')
    await click('.back')
    await home()
    await click('.hero .btn')
    assert.equal(await p.locator('#form-contact').count(), 0)
    await click('.el-switch')
    await click('.back')
    await prompt('Cancel')
    await p.locator('#form-contact').waitFor()
    await click('.back')
    await prompt('Confirm')
    await home()
    console.log('saved draft restores anonymity and protects subsequent changes')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
run().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
