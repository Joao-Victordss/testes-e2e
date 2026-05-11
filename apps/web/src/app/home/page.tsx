export default function HomePage() {
  return (
    <main className="page">
      <section className="home-panel" aria-labelledby="home-title">
        <p className="eyebrow">Área autenticada</p>
        <h1 id="home-title">Home</h1>
        <p className="feedback success" data-cy="success-message" role="status">
          Login efetuado com sucesso!
        </p>
      </section>
    </main>
  );
}
