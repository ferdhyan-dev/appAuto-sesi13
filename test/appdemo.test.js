import { expect } from 'chai';

describe('API Demos', () => {
  it('coba buka aplikasi nya', async () => {
    // silahkan diisi

    it('tes buka aplikasi', async () => {
      console.log("Aplikasi telah terbuka")
      expect(true).to.equal(true)

      const buttonApp = await $('//android.widget.TextView[@content-desc="App"]')
      await buttonApp.click()
    })
  });
});
