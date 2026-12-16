import { useState } from "react";
import { Link } from "react-router-dom";
import "../components/Cadastro.css";
import Button from "../components/Button";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.includes("@") || !senha.trim()) {
      setMensagem("erro");
      return;
    }

    setMensagem("sucesso");
    setEmail("");
    setSenha("");
  }

  return (
    <section className="cadastro">
      <div className="cadastro-conteudo">
        <div className="cadastro-intro">
          <h2>Bem-vindo de volta à Arena!</h2>

          <p>
            Acesse sua conta para acompanhar seus agendamentos, torneios e
            novidades das nossas quadras.
          </p>

          <p>
            Ainda não tem conta?{" "}
            <Link to="/cadastro" style={{ color: "#FF6F00", fontWeight: "600" }}>
              Cadastre-se aqui
            </Link>
            .
          </p>
        </div>

        <div className="cadastro-formulario">
          <h2>Entrar na Conta</h2>

          <form onSubmit={handleSubmit} noValidate>
            <div className="campo">
              <label htmlFor="login-email">
                E-mail <span>*</span>
              </label>

              <input
                type="email"
                id="login-email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="login-senha">
                Senha <span>*</span>
              </label>

              <input
                type="password"
                id="login-senha"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                required
              />
            </div>

            <Button id="cadastro-btn" texto="ENTRAR" tipo="submit" />

            {mensagem === "sucesso" && (
              <p className="mensagem-sucesso" role="status">
                ✔️ Login realizado com sucesso! Bem-vindo à Arena Sunset.
              </p>
            )}

            {mensagem === "erro" && (
              <p className="mensagem-erro" role="alert">
                ⚠️ Preencha um e-mail válido e sua senha para entrar.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;