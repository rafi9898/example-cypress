describe('Test API', () => {
  it('Sprawdza tytuł w JSONPlaceholder', () => {
    cy.request('https://jsonplaceholder.typicode.com/todos/1')
      .then((resp) => {
        expect(resp.status).to.eq(200);
        expect(resp.body.title).to.eq('delectus aut autem');
      });
  });
});