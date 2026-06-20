import {test, expect} from '@playwright/test'
 test ('DialogTesting', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")


    page.on ('dialog', dialog=>{
      expect(dialog.type()).toEqual('alert')
      expect(dialog.message()).toEqual("I am a JS Alert")
      dialog.accept()
    

    })
    await page.getByRole('button', { name: 'Click for JS Alert' }).click()
    console.log("Successfull")

 })
