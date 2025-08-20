///<reference types = "cypress"/> 
describe("Login Suits",()=>{
    it("Check and verify login functionality",()=>{
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.title().should("eq","OrangeHRM")
        cy.url().should("include","/login")
        cy.get("input[name='username']").type("Admin")
         cy.get("input[name='password']").type("admin123")
         cy.get("button[type='submit']").click()
         cy.url().should("eq","https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
         cy.contains("My Info")
         cy.wait(4000);
         cy.get("ul[class='oxd-main-menu']").find("li").as('ListItems').should("have.length",12)
         cy.get('@ListItems').each(($ele)=>{
            let ListText = $ele.text()
            //cy.log(ListText)
            if(ListText== "My Info")
            {
                cy.wrap($ele).click()
            }
         })
         //new comment added for employee
         cy.url().should("include","/empNumber")
         cy.get("button[class='oxd-button oxd-button--medium oxd-button--text']").should("have.text"," Add ").click()
         cy.get("div[class='oxd-file-button']").should("contain","Browse").click()
         //browse button locator
         cy.get("input[type='file']")
         .selectFile('cypress/fixtures/PlaywrightInstallation.doc',{force: true})
         cy.contains("PlaywrightInstallation.doc")
         cy.get("button[type='submit']:nth-child(3)").click()
         cy.get(".oxd-toast").should("be.visible").and("contain.text","Success")
         cy.get("div[class='oxd-table-cell-actions']>button:nth-child(3)").click()
         cy.readFile("cypress/downloads/PlaywrightInstallation.doc").should('exist')



    })
})