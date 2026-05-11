"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api";

type FieldName = "email" | "password";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    email: false,
    password: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = useMemo(
    () => ({
      email: email.trim() ? "" : "E-mail é obrigatório",
      password: password.trim() ? "" : "Senha é obrigatória"
    }),
    [email, password]
  );

  const isValid = !errors.email && !errors.password;

  function shouldShowError(field: FieldName) {
    return submitted || touched[field];
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setError("");

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);

    try {
      await login(email, password);
      router.push("/home");
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Credenciais inválidas");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page">
      <section className="login-panel" aria-labelledby="login-title">
        <p className="eyebrow">Testes E2E</p>
        <h1 id="login-title">Entrar</h1>
        <p className="description">Acesse com as credenciais cadastradas no banco de dados.</p>

        {error ? (
          <p className="feedback error" data-cy="login-error" role="alert">
            {error}
          </p>
        ) : null}

        <form data-cy="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              aria-describedby="email-error"
              aria-invalid={Boolean(shouldShowError("email") && errors.email)}
              aria-required="true"
              data-cy="email-input"
              id="email"
              name="email"
              onBlur={() => setTouched((current) => ({ ...current, email: true }))}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              value={email}
            />
            <span className="error" data-cy="email-required" id="email-error">
              {shouldShowError("email") ? errors.email : ""}
            </span>
          </div>

          <div className="field">
            <label htmlFor="password">Senha</label>
            <input
              aria-describedby="password-error"
              aria-invalid={Boolean(shouldShowError("password") && errors.password)}
              aria-required="true"
              data-cy="password-input"
              id="password"
              name="password"
              onBlur={() => setTouched((current) => ({ ...current, password: true }))}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              value={password}
            />
            <span className="error" data-cy="password-required" id="password-error">
              {shouldShowError("password") ? errors.password : ""}
            </span>
          </div>

          <button
            className="submit-button"
            data-cy="login-button"
            disabled={!isValid || isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </section>
    </main>
  );
}
