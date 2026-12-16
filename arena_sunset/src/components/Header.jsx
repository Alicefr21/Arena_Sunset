import { Link, useNavigate } from "react-router-dom";
import "./Header.css";
import Button from "./Button";

function Header() {
  const navigate = useNavigate();

  return (
    <header>
      <nav>
        <div className="logo">
          <Link to="/">
            <img src="/images/logo.png" alt="Logo da arena" />
          </Link>
        </div>

        <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/clima">Clima na Arena</Link>
        <Link to="/mural">Mural</Link>
        <Link to="/cadastro">Cadastro</Link>
      </div>

       <div className="header-botoes">
          <Button
            id="entrar-btn"
            texto="ENTRAR"
            acao={() => navigate("/login")}
          />

          <Button
            id="cadastrar-btn"
            texto="CADASTRAR-SE"
            acao={() => navigate("/cadastro")}
          />
        </div>
      </nav>
    </header>
  );
}

export default Header;