const{test,expect}=require('@playwright/test')

test("verify Application tittle",async({page})=> {

    await page.goto("https://google.com")
    const url = await page.url()
    const tittle = await page.title()
    await expect(page).toHaveTitle("Google")

})