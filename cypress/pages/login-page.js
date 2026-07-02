class LoginPage {
    email = '[data-test="username"]'
    password = '[data-test="password"]'
    submitButton = '[data-test="login-button"]'
    loginErrorMessage = '[data-test="error"]'

    fillEmail(email) {
        cy.get(this.email).should("be.visible").type(email);
    }

    fillPassword(password) {
        cy.get(this.password).should("be.visible").type(password);
    }

    submit() {
        cy.get(this.submitButton).should("be.visible").click();
    }  
    
    assertLoginSuccess() {
        cy.url().should("contain", "/inventory.html");
        cy.get('.app_logo').should("be.visible");
    }

    assertLoginFailure() {
        cy.get(this.loginErrorMessage).should("be.visible").and("contain", "Epic sadface: Username and password do not match any user in this service");
    }
}
export default new LoginPage();


  