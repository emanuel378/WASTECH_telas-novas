
import { Link } from "react-router-dom";
function KC() {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Tabela de Coeficientes de Cultura (Kc)</h1>
            
            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.tableHeader}>
                            <th style={styles.th}>Cultura</th>
                            <th style={styles.th}>Duração Total do Ciclo (dias)</th>
                            <th style={styles.th}>Percentual das 4 Fases (1-2-3-4)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {culturas.map((cultura, index) => (
                            <tr key={index} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
                                <td style={styles.td}>{cultura.nome}</td>
                                <td style={styles.td}>{cultura.duracao}</td>
                                <td style={styles.td}>{cultura.fases}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={styles.infoBox}>
                <h3 style={styles.infoTitle}>🌱 O que é o KC (Coeficiente de Cultura)?</h3>
                <p style={styles.paragraph}>
                    <strong>KC</strong> é um número que indica <strong>quanta água uma planta precisa</strong> em comparação com a grama (padrão de referência).
                </p>
                
                <h4 style={styles.subtitle}>🔢 Como funciona:</h4>
                <ul style={styles.list}>
                    <li style={styles.listItem}><strong>KC = 1.0</strong> → Planta precisa da MESMA água que a grama</li>
                    <li style={styles.listItem}><strong>KC &lt; 1.0</strong> → Planta precisa de MENOS água</li>
                    <li style={styles.listItem}><strong>KC &gt; 1.0</strong> → Planta precisa de MAIS água</li>
                </ul>

                <h4 style={styles.subtitle}>📈 Variação nas 4 fases:</h4>
                <ol style={styles.orderedList}>
                    <li style={styles.listItem}><strong>Fase 1 (Inicial):</strong> KC baixo (0.3-0.5) - Planta pequena</li>
                    <li style={styles.listItem}><strong>Fase 2 (Desenvolvimento):</strong> KC aumentando (0.5→1.0)</li>
                    <li style={styles.listItem}><strong>Fase 3 (Meio):</strong> KC máximo (1.0-1.3) - Planta adulta</li>
                    <li style={styles.listItem}><strong>Fase 4 (Final):</strong> KC diminuindo (0.8-0.3) - Amadurecimento</li>
                </ol>

                <p style={styles.paragraph}><strong>Fórmula:</strong> ETc = ETo × KC</p>
                <p style={styles.paragraph}><em>Onde ETc é a água REAL que sua cultura precisa, e ETo é a água de referência da grama.</em></p>
              
                
           
            </div>
              <Link to="/etc">
                    <button style={styles.buttonSecondary}>
                        📋 Tela de ETC
                    </button>
                </Link>

            
        
        
        
        </div>
    );
}

// Dados das culturas
const culturas = [
    { nome: "Alface", duracao: "75 a 140", fases: "(27-37-26-10)" },
    { nome: "Algodão", duracao: "180 a 195", fases: "(16-27-31-26)" },
    { nome: "Amendoim", duracao: "130 a 140", fases: "(22-26-34-18)" },
    { nome: "Batata", duracao: "105 a 145", fases: "(21-25-33-21)" },
    { nome: "Berinjela", duracao: "130 a 140", fases: "(22-32-30-16)" },
    { nome: "Beterraba", duracao: "70 a 90", fases: "(25-35-28-12)" },
    { nome: "Cebola (seca)", duracao: "150 a 210", fases: "(10-17-49-24)" },
    { nome: "Cenoura", duracao: "100 a 150", fases: "(19-27-39-15)" },
    { nome: "Crucíferas", duracao: "80 a 95", fases: "(26-37-25-12)" },
    { nome: "Feijão vagem", duracao: "75 a 90", fases: "(21-34-33-12)" },
    { nome: "Feijão seco", duracao: "95 a 110", fases: "(16-25-40-19)" },
    { nome: "Girassol", duracao: "125 a 130", fases: "(17-27-36-20)" },
    { nome: "Melão", duracao: "120 a 160", fases: "(20-28-37-15)" },
    { nome: "Milho-doce", duracao: "80 a 110", fases: "(23-29-37-11)" },
    { nome: "Milho grãos", duracao: "125 a 180", fases: "(17-28-33-22)" },
    { nome: "Pepino", duracao: "105 a 130", fases: "(19-28-38-15)" },
    { nome: "Rabanete", duracao: "35 a 40", fases: "(20-27-40-13)" },
    { nome: "Tomate", duracao: "135 a 180", fases: "(21-28-33-18)" },
    { nome: "Trigo", duracao: "120 a 150", fases: "(13-20-43-24)" }
];

// Estilos
const styles = {
    container: {
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        background: "#f1f8f1",
        minHeight: "100vh"
    },
    title: {
        fontSize: "28px",
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: "20px",
        color: "#1a3c1a"
    },
    tableContainer: {
        overflowX: "auto",
        marginBottom: "30px"
    },
    table: {
        borderCollapse: "collapse",
        width: "100%",
        textAlign: "center",
        backgroundColor: "white",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)"
    },
    tableHeader: {
        backgroundColor: "#22c55e"
    },
    th: {
        padding: "12px 8px",
        border: "1px solid #ddd",
        fontWeight: "bold",
        color: "white",
        fontSize: "16px"
    },
    td: {
        padding: "10px 8px",
        border: "1px solid #ddd",
        fontSize: "14px"
    },
    trEven: {
        backgroundColor: "#f8f9fa"
    },
    trOdd: {
        backgroundColor: "white"
    },
    infoBox: {
        marginTop: "20px",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        border: "1px solid #ddd",
        borderRadius: "10px"
    },
    infoTitle: {
        color: "#16a34a",
        marginBottom: "15px",
        fontSize: "20px"
    },
    subtitle: {
        color: "#15803d",
        marginTop: "15px",
        marginBottom: "10px",
        fontSize: "16px"
    },
    paragraph: {
        marginBottom: "10px",
        lineHeight: "1.5",
        fontSize: "15px"
    },
    list: {
        marginLeft: "20px",
        marginBottom: "15px"
    },
    orderedList: {
        marginLeft: "20px",
        marginBottom: "15px"
    },
    listItem: {
        marginBottom: "8px",
        lineHeight: "1.4"
    }
};

export default KC;
export { culturas };