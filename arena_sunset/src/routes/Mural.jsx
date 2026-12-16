import { useState, useEffect } from "react";
import { postsFetch } from "../axios/config";
import "./Mural.css";

function Mural() {
  const [posts, setPosts] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function buscarComunicados() {
      try {
        setCarregando(true);
        setErro("");

        const resposta = await postsFetch.get("/posts?_limit=6");
        setPosts(resposta.data);
      } catch (error) {
        setErro("Não foi possível carregar os comunicados no momento.");
      } finally {
        setCarregando(false);
      }
    }

    buscarComunicados();
  }, []);

  return (
    <section className="mural">
      <div className="mural-conteudo">
        <div className="mural-cabecalho">
          <h2>Mural de Comunicados e Torneios</h2>
          <p>Fique por dentro dos avisos e novidades da Arena Sunset.</p>
        </div>

        {carregando && (
          <p className="mural-status">Carregando comunicados...</p>
        )}

        {erro && <p className="mural-erro">⚠️ {erro}</p>}

        {!carregando && !erro && (
          <div className="mural-grid">
            {posts.map((post) => (
              <article key={post.id} className="mural-card">
                <span className="mural-tag">Comunicado #{post.id}</span>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Mural;