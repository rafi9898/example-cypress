class ProductPage {
    get productItem() {
        return cy.get("ul.products li").first();
    }

    clickOnFirstItem() {
        this.productItem.click();
    }
}

export default new ProductPage();