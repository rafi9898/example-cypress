import ProductPage from "../support/pages/ProductPage";
import { login, password } from "../fixtures/example2";
 
describe('Smoke test strony głównej', () => {
    it("Click on product on home page", () => {
        cy.log(login, password)
        cy.visit("/")
        ProductPage.clickOnFirstItem();
        cy.get("h1.product_title").should("contain.text", "Poster V1")
        cy.get(`div.quantity input`).first().clear().type("5", {delay: 700})
        cy.get(`button[name="add-to-cart"]`).first().click();
        cy.get("div.woocommerce-message").should("include.text", `been added to your cart.`)
        cy.get("div.woocommerce-message a").click();
        cy.url().should("include", "/cart")
    })
});