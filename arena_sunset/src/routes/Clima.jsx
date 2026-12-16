import { useState, useEffect } from "react";
import { climaFetch } from "../axios/config";
import "./Clima.css";

function Clima() {
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function buscarClima() {
      try {
        setCarregando(true);
        setErro("");

        const resposta = await climaFetch.get(
          "/forecast?latitude=-5.1456&longitude=-38.0981&current=temperature_2m,wind_speed_10m"
        );

        setClima(resposta.data.current);
      } catch (error) {
        setErro("Não foi possível carregar as condições climáticas no momento.");
      } finally {
        setCarregando(false);
      }
    }

    buscarClima();
  }, []);

  function gerarRecomendacao(temperatura, vento) {
    if (vento > 25) {
      return {
        status: "Atenção ao vento forte!",
        mensagem:
          "Os ventos estão acima de 25 km/h. Recomendamos o uso das quadras cobertas.",
        tipo: "alerta",
      };
    }

    if (temperatura > 33) {
      return {
        status: "Calor intenso na areia!",
        mensagem:
          "Temperatura elevada. Use protetor solar e mantenha a hidratação em dia.",
        tipo: "alerta",
      };
    }

    return {
      status: "Condições ideais para jogo!",
      mensagem:
        "Temperatura agradável e vento controlado. Ótimo momento para jogar ao ar livre!",
      tipo: "ideal",
    };
  }

  const recomendacao = clima
    ? gerarRecomendacao(clima.temperature_2m, clima.wind_speed_10m)
    : null;

  return (
    <section className="clima">
      <div className="clima-conteudo">
        <div className="clima-cabecalho">
          <h2>Condições Climáticas da Arena</h2>
          <p>Confira em tempo real o clima nas nossas quadras.</p>
        </div>

        {carregando && (
          <p className="clima-status">Carregando previsão em tempo real...</p>
        )}

        {erro && <p className="clima-erro">⚠️ {erro}</p>}

        {!carregando && !erro && clima && (
          <>
            <div className="clima-cards">
              <div className="clima-card">
                <span className="clima-icone">☀️</span>
                <h3>Temperatura Atual</h3>
                <p className="clima-valor">{clima.temperature_2m} °C</p>
              </div>

              <div className="clima-card">
                <span className="clima-icone">💨</span>
                <h3>Velocidade do Vento</h3>
                <p className="clima-valor">{clima.wind_speed_10m} km/h</p>
              </div>
            </div>

            <div className={`clima-recomendacao ${recomendacao.tipo}`}>
              <h3>{recomendacao.status}</h3>
              <p>{recomendacao.mensagem}</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Clima;