
describe('Verify login to zing.ai', ()=> {

   

    beforeEach(()=> {
       cy.visit('https://qa.ziing.ai');
    })

    //Tell me how to use cy.origin
    
    it('verify login wtih valid credentials', ()=> {
             cy.origin('https://qaziingb2c.b2clogin.com/', () => {
                 const email = 'test@example.com';
                 const password = 'password123';
                  cy.get('input[id="signInName"]').should('be.visible').type(email);
                   cy.get('input[id="password"]').should('be.visible').type(password);
                   cy.get('button[id="next"]').should('be.visible').click();
             }) 
    })
})