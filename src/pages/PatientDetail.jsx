import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import { patientsAPI, recordsAPI } from "../services/api";
import "./PatientDetail.css";

export default function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPatientData();
  }, [id]);

  const loadPatientData = async () => {
    try {
      setLoading(true);
      const patientData = await patientsAPI.getById(parseInt(id));
      setPatient(patientData);

      const recordsData = await recordsAPI.getByPatientId(parseInt(id));
      setRecords(recordsData);
    } catch (err) {
      setError("Erro ao carregar dados do paciente");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-screen">Carregando paciente...</div>;
  }

  if (error || !patient) {
    return (
      <div className="error-screen">
        <p>{error || "Paciente não encontrado"}</p>
        <button onClick={() => navigate("/pacientes")}>
          Voltar para Pacientes
        </button>
      </div>
    );
  }

  return (
    <div className="patient-detail-container">
      <Header />

      <button className="back-button" onClick={() => navigate("/pacientes")}>
        ← Voltar
      </button>

      <div className="patient-detail-content">
        <div className="patient-header">
          <div className="patient-avatar-large">
            {patient.nome
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </div>
          <div className="patient-header-info">
            <h1 className="patient-title">{patient.nome}</h1>
            <div className="patient-details-grid">
              <div className="detail-item">
                <span className="detail-label">Idade</span>
                <span className="detail-value">{patient.idade} anos</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Gênero</span>
                <span className="detail-value">{patient.genero}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Telefone</span>
                <span className="detail-value">{patient.telefone}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Ano de Início</span>
                <span className="detail-value">{patient.anoInicio}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Prontuários</span>
                <span className="detail-value detail-highlight">
                  {patient.totalProntuarios}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Última Visita</span>
                <span className="detail-value">{patient.ultimaVisita}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="records-section">
          <div className="section-header">
            <h2 className="section-title">Histórico de Prontuários</h2>
            <button
              className="btn-new-record"
              onClick={() => navigate(`/record/new/${id}`)}
            >
              + Novo Prontuário
            </button>
          </div>

          {records.length === 0 ? (
            <div className="empty-records">
              <p>Nenhum prontuário registrado para este paciente</p>
            </div>
          ) : (
            <div className="records-list">
              {records.map((record) => (
                <div
                  key={record.id}
                  className="record-card"
                  onClick={() => navigate(`/record/${record.id}`)}
                >
                  <div className="record-header-row">
                    <div className="record-date">{record.data}</div>
                    <div className="record-doctor">
                      Dr. {record.medico.split(" ").pop()}
                    </div>
                    <div
                      className={`record-status ${record.status.toLowerCase()}`}
                    >
                      {record.status}
                    </div>
                  </div>
                  <div className="record-subject">
                    <strong>Subjetivo:</strong> {record.subjetivo}
                  </div>
                  <div className="record-preview">
                    <strong>Avaliação:</strong> {record.avaliacao}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
