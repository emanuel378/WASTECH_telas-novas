import React, { useState } from "react";
import { Link } from "react-router-dom";

const API_KEY = "80131bb7e89396928dfc0e1f97f65471";

function EtoCalc() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocalização não suportada neste dispositivo.");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await fetchWeather(latitude, longitude);
      },
      (error) => {
        setError("Erro ao obter localização: " + error.message);
        setLoading(false);
      }
    );
  };

  const fetchWeather = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`
      );

      if (!response.ok) {
        throw new Error("Erro ao acessar a API do clima");
      }

      const json = await response.json();
      const hoje = new Date().getDate();
      const registrosHoje = json.list.filter(
        (item) => new Date(item.dt * 1000).getDate() === hoje
      );

      if (registrosHoje.length === 0) {
        setError("A API não enviou dados para hoje.");
        return;
      }

      // Cálculos
      const temps = registrosHoje.map((x) => x.main.temp);
      const tempMax = Math.max(...temps);
      const tempMin = Math.min(...temps);

      const umidadeMedia = registrosHoje.reduce((s, x) => s + x.main.humidity, 0) / registrosHoje.length;
      const ventoMedio = registrosHoje.reduce((s, x) => s + x.wind.speed, 0) / registrosHoje.length;
      const nublados = registrosHoje.reduce((s, x) => s + x.clouds.all, 0) / registrosHoje.length;

      const climaMedio = {
        tempMax,
        tempMin,
        umidade: Math.round(umidadeMedia),
        vento: Number(ventoMedio.toFixed(1)),
        nuvens: Math.round(nublados),
      };

      const eto = calcularETo(climaMedio);

      setData({
        lat,
        lon,
        ...climaMedio,
        eto,
      });
    } catch (err) {
      setError("Erro ao obter dados climáticos: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const calcularETo = (d) => {
    const Tmean = (d.tempMax + d.tempMin) / 2;
    const RH = d.umidade;
    const u2 = d.vento;
    const nublado = d.nuvens;

    const Rs = (1 - nublado / 100) * 25;
    const delta = (4098 * (0.6108 * Math.exp((17.27 * Tmean) / (Tmean + 237.3)))) / Math.pow(Tmean + 237.3, 2);
    const gamma = 0.665e-3 * 101.3;
    const es = 0.6108 * Math.exp((17.27 * Tmean) / (Tmean + 237.3));
    const ea = es * (RH / 100);

    const ETo = (0.408 * delta * Rs + gamma * (900 / (Tmean + 273)) * u2 * (es - ea)) / (delta + gamma * (1 + 0.34 * u2));

    return Math.max(0, Math.min(ETo, 15)).toFixed(2);
  };

  // Estilos
  const containerStyle = {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    background: "#f1f8f1",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const cardStyle = {
    background: "white",
    width: "100%",
    maxWidth: "420px",
    borderRadius: "15px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
    padding: "25px",
    marginTop: "20px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px", textAlign: "center" }}>
        Cálculo Diário de ETo
      </h1>

      <button
        onClick={handleLocation}
        disabled={loading}
        style={{
          backgroundColor: loading ? "#94a3b8" : "#22c55e",
          color: "white",
          border: "none",
          borderRadius: "10px",
          padding: "14px 24px",
          fontSize: "18px",
          cursor: loading ? "not-allowed" : "pointer",
          width: "100%",
          maxWidth: "300px",
        }}
      >
        {loading ? "📍 Obtendo dados..." : "📍 Usar minha localização"}
      </button>

      {error && (
        <div style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#fef2f2",
          border: "1px solid #fecaca",
          borderRadius: "10px",
          color: "#dc2626",
          maxWidth: "400px",
          textAlign: "center"
        }}>
          ❌ {error}
        </div>
      )}

      {data && (
        <div style={cardStyle}>
          <h2 style={{ textAlign: "center", marginBottom: "10px" }}>📍 Coordenadas</h2>
          <p><strong>Latitude:</strong> {data.lat.toFixed(3)}</p>
          <p><strong>Longitude:</strong> {data.lon.toFixed(3)}</p>

          <h3 style={{ textAlign: "center", marginTop: "15px" }}>🌦️ Médias do Dia</h3>

          <p>🌡️ <strong>Máxima:</strong> {data.tempMax.toFixed(1)} °C</p>
          <p>🌡️ <strong>Mínima:</strong> {data.tempMin.toFixed(1)} °C</p>
          <p>💧 <strong>Umidade média:</strong> {data.umidade}%</p>
          <p>💨 <strong>Vento médio:</strong> {data.vento} m/s</p>
          <p>☁️ <strong>Nuvens médias:</strong> {data.nuvens}%</p>

          <h2 style={{ textAlign: "center", marginTop: "20px", fontSize: "22px" }}>
            📊 ETo estimada de hoje:{" "}
            <span style={{ color: "#16a34a" }}>{data.eto} mm/dia</span>
          </h2>

          <p style={{ marginTop: "15px", textAlign: "center", fontSize: "18px", fontWeight: "bold", color: "#0e7c27" }}>
            💧 Recomendação: aplicar {data.eto} litros por m².
          </p>
        </div>
      )}

      <Link to="/kc">
        <button style={{
          marginTop: "20px",
          padding: "12px 24px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "16px",
          cursor: "pointer"
        }}>
          📊 Ver Tabela de Coeficientes (Kc)
        </button>
      </Link>

      <Link to="/etc">
        <button style={{
          marginTop: "20px",
          padding: "12px 24px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontSize: "16px",
          cursor: "pointer"
        }}>
          📊 Ver o calculo de ETC (Kc)
        </button>
      </Link>





    </div>
  );
}

export default EtoCalc;