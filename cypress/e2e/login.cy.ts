describe("Fluxo de autenticação", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("realiza login com sucesso", () => {
    cy.login("aluno@example.com", "123456");

    cy.location("pathname").should("eq", "/home");
    cy.contains("Login efetuado com sucesso!").should("be.visible");
  });

  it("exibe erro quando as credenciais são inválidas", () => {
    cy.login("aluno@example.com", "senha-incorreta");

    cy.location("pathname").should("eq", "/");
    cy.contains("Credenciais inválidas").should("be.visible");
  });

  it("mantém o botão desabilitado até os dois campos serem preenchidos", () => {
    cy.get("[data-cy=login-button]").should("be.disabled");

    cy.get("[data-cy=email-input]").type("aluno@example.com");
    cy.get("[data-cy=login-button]").should("be.disabled");

    cy.get("[data-cy=email-input]").clear();
    cy.get("[data-cy=password-input]").type("123456");
    cy.get("[data-cy=login-button]").should("be.disabled");

    cy.get("[data-cy=email-input]").type("aluno@example.com");
    cy.get("[data-cy=login-button]").should("not.be.disabled");
  });

  it("exibe mensagens de obrigatoriedade dos campos", () => {
    cy.get("[data-cy=email-input]").click();
    cy.get("[data-cy=password-input]").click();
    cy.get("body").click(0, 0);

    cy.contains("E-mail é obrigatório").should("be.visible");
    cy.contains("Senha é obrigatória").should("be.visible");
    cy.get("[data-cy=login-button]").should("be.disabled");
  });
});
