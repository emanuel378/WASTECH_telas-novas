import React, { useState } from "react";
import { Link } from "react-router-dom";
import { culturas } from "../Ko/kc";


function EtcCalculator() {
    const [eto, setEto] = useState("");
    const [culturaSelecionada, setCulturaSelecionada] = useState("");
    const [faseSelecionada, setFaseSelecionada] = useState("");
    const [resultado, setResultado] = useState(null);

    // Valores de Kc por cultura e fase (valores típicos)
    const kcValores = {
        "Alface": { fase1: 0.4, fase2: 0.7, fase3: 1.0, fase4: 0.8 },
        "Algodão": { fase1: 0.4, fase2: 0.7, fase3: 1.2, fase4: 0.7 },
        "Amendoim": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.6 },
        "Batata": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.7 },
        "Berinjela": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.7 },
        "Beterraba": { fase1: 0.4, fase2: 0.8, fase3: 1.1, fase4: 0.8 },
        "Cebola (seca)": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.7 },
        "Cenoura": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.7 },
        "Crucíferas": { fase1: 0.4, fase2: 0.7, fase3: 1.0, fase4: 0.8 },
        "Feijão vagem": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.7 },
        "Feijão seco": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.4 },
        "Girassol": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.4 },
        "Melão": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.7 },
        "Milho-doce": { fase1: 0.4, fase2: 0.7, fase3: 1.1, fase4: 0.9 },
        "Milho grãos": { fase1: 0.4, fase2: 0.7, fase3: 1.2, fase4: 0.5 },
        "Pepino": { fase1: 0.4, fase2: 0.7, fase3: 1.0, fase4: 0.8 },
        "Rabanete": { fase1: 0.4, fase2: 0.7, fase3: 1.0, fase4: 0.8 },
        "Tomate": { fase1: 0.4, fase2: 0.7, fase3: 1.2, fase4: 0.7 },
        "Trigo": { fase1: 0.4, fase2: 0.7, fase3: 1.2, fase4: 0.3 }
    };

    const calcularEtc = () => {
        if (!eto || !culturaSelecionada || !faseSelecionada) {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        const etoNumero = parseFloat(eto);
        if (isNaN(etoNumero) || etoNumero <= 0) {
            alert("Por favor, insira um valor válido para ETo!");
            return;
        }

        const kc = kcValores[culturaSelecionada][faseSelecionada];
        const etc = (etoNumero * kc).toFixed(2);

        setResultado({
            etc,
            kc,
            cultura: culturaSelecionada,
            fase: faseSelecionada,
            eto: etoNumero
        });
    };

    const limparCampos = () => {
        setEto("");
        setCulturaSelecionada("");
        setFaseSelecionada("");
        setResultado(null);
    };

    // Estilos
    const styles = {
        container: {
            fontFamily: "Arial, sans-serif",
            padding: "20px",
            background: "#f1f8f1",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
        },
        title: {
            fontSize: "28px",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "20px",
            color: "#1a3c1a"
        },
        card: {
            background: "white",
            width: "100%",
            maxWidth: "500px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
            padding: "25px",
            marginTop: "20px"
        },
        inputGroup: {
            marginBottom: "15px"
        },
        label: {
            display: "block",
            marginBottom: "5px",
            fontWeight: "bold",
            color: "#374151"
        },
        input: {
            width: "100%",
            padding: "10px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px"
        },
        select: {
            width: "100%",
            padding: "10px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "16px",
            backgroundColor: "white"
        },
        button: {
            backgroundColor: "#22c55e",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginRight: "10px",
            marginTop: "10px"
        },
        buttonSecondary: {
            backgroundColor: "#6b7280",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 20px",
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "10px"
        },
        resultado: {
            marginTop: "20px",
            padding: "15px",
            backgroundColor: "#f0fdf4",
            border: "2px solid #16a34a",
            borderRadius: "10px"
        },
        linkContainer: {
            marginTop: "20px",
            display: "flex",
            gap: "10px"
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Calculadora de ETc</h1>
            
            <div style={styles.card}>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>🌤️ ETo (mm/dia):</label>
                    <input
                        type="number"
                        step="0.1"
                        value={eto}
                        onChange={(e) => setEto(e.target.value)}
                        placeholder="Ex: 4.5"
                        style={styles.input}
                    />
                    <small style={{color: "#6b7280"}}>Use o valor do ETo calculado na página anterior</small>
                </div>

                <div style={styles.inputGroup}>
                    <label style={styles.label}>🌱 Cultura:</label>
                    <select
                        value={culturaSelecionada}
                        onChange={(e) => setCulturaSelecionada(e.target.value)}
                        style={styles.select}
                    >
                        <option value="">Selecione uma cultura</option>
                        {culturas.map((cultura, index) => (
                            <option key={index} value={cultura.nome}>
                                {cultura.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={styles.inputGroup}>
                    <label style={styles.label}>📈 Fase de Crescimento:</label>
                    <select
                        value={faseSelecionada}
                        onChange={(e) => setFaseSelecionada(e.target.value)}
                        style={styles.select}
                    >
                        <option value="">Selecione uma fase</option>
                        <option value="fase1">Fase 1 - Inicial (KC: 0.3-0.5)</option>
                        <option value="fase2">Fase 2 - Desenvolvimento (KC: 0.5-1.0)</option>
                        <option value="fase3">Fase 3 - Meio (KC: 1.0-1.3)</option>
                        <option value="fase4">Fase 4 - Final (KC: 0.8-0.3)</option>
                    </select>
                </div>

                <button onClick={calcularEtc} style={styles.button}>
                    🧮 Calcular ETc
                </button>
                
                <button onClick={limparCampos} style={styles.buttonSecondary}>
                    🗑️ Limpar
                </button>

                {resultado && (
                    <div style={styles.resultado}>
                        <h3 style={{color: "#16a34a", textAlign: "center"}}>📊 Resultado do Cálculo</h3>
                        <p><strong>Cultura:</strong> {resultado.cultura}</p>
                        <p><strong>Fase:</strong> {resultado.fase.replace("fase", "Fase ")}</p>
                        <p><strong>Kc utilizado:</strong> {resultado.kc}</p>
                        <p><strong>ETo informado:</strong> {resultado.eto} mm/dia</p>
                        <h4 style={{color: "#15803d", marginTop: "10px"}}>
                            💧 ETc = {resultado.etc} mm/dia
                        </h4>
                        <p style={{fontWeight: "bold", color: "#0e7490"}}>
                            Recomendação: Aplicar {resultado.etc} litros de água por m² para {resultado.cultura}
                        </p>
                    </div>
                )}
            </div>

            <div style={styles.linkContainer}>
                <Link to="/">
                    <button style={styles.buttonSecondary}>
                        ↩️ Voltar para ETo
                    </button>
                </Link>
                
                <Link to="/kc">
                    <button style={styles.buttonSecondary}>
                        📋 Ver Tabela Kc
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default EtcCalculator;