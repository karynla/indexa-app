import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import { patientsAPI, recordsAPI } from "../services/api";
import "./RecordDetail.css";

export default function RecordDetail() {
  const { id, patientId } = useParams();
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [patient, setPatient] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, [id, patientId]);

  const loadData = async () => {
    try {
      setLoading(true);

      if (id !== "new" && patientId) {
        const recordData = await recordsAPI.getById(parseInt(id));
        setRecord(recordData);
        setFormData(recordData);
      } else if (patientId) {
        const patientData = await patientsAPI.getById(parseInt(patientId));
        setPatient(patientData);
        setFormData({
          pacienteId: parseInt(patientId),
          data: new Date().toLocaleDateString("pt-BR"),
          medico: localStorage.getItem("user")
            ? JSON.parse(localStorage.getItem("user")).nome
            : "Dr. Roberto Almeida",
          subjetivo: "",
          objetivo: "",
          avaliacao: "",
          plano: "",
          status: "Completo",
        });
      }

      if (patientId && !patient) {
        const patientData = await patientsAPI.getById(parseInt(patientId));
        setPatient(patientData);
      }
    } catch (err) {
      setError("Erro ao carregar prontuário");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      if (record && record.id) {
        await recordsAPI.update(record.id, formData);
      } else {
        await recordsAPI.create(formData);
      }
      navigate(`/paciente/${formData.pacienteId}`);
    } catch (err) {
      setError("Erro ao salvar prontuário");
      console.error(err);
    }
  };

  if (loading) {
    return <div className="loading-screen">Carregando prontuário...</div>;
  }

  return (
    <div className="record-detail-container">
      <Header />

      <button
        className="back-button"
        onClick={() =>
          navigate(`/paciente/${patientId || formData.pacienteId}`)
        }
      >
        ← Voltar
      </button>

      <div className="record-detail-content">
        <div className="record-header">
          <div>
            <h1 className="record-title">Prontuário SOAP</h1>
            {patient && <p className="record-patient">{patient.nome}</p>}
          </div>
          <div className="record-actions">
            {isEditing ? (
              <>
                <button className="btn-save" onClick={handleSave}>
                  Salvar
                </button>
                <button
                  className="btn-cancel"
                  onClick={() => setIsEditing(false)}
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <button className="btn-edit" onClick={() => setIsEditing(true)}>
                  Editar
                </button>
                <button className="btn-print" onClick={() => window.print()}>
                  Imprimir
                </button>
              </>
            )}
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="record-form">
          {/* S - Subjetivo */}
          <section className="form-section">
            <div className="section-icon">S</div>
            <div className="section-content">
              <h2 className="section-label">
                Subjetivo - Sintomas relatados pelo paciente
              </h2>
              {isEditing ? (
                <textarea
                  name="subjetivo"
                  value={formData.subjetivo || ""}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Descreva os sintomas e queixa principal do paciente..."
                  rows="4"
                />
              ) : (
                <p className="section-text">
                  {formData.subjetivo || "Sem informações"}
                </p>
              )}
            </div>
          </section>

          {/* O - Objetivo */}
          <section className="form-section">
            <div className="section-icon objective">O</div>
            <div className="section-content">
              <h2 className="section-label">
                Objetivo - Achados do exame físico
              </h2>
              {isEditing ? (
                <textarea
                  name="objetivo"
                  value={formData.objetivo || ""}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="PA, FC, Temp, achados do exame físico..."
                  rows="4"
                />
              ) : (
                <p className="section-text">
                  {formData.objetivo || "Sem informações"}
                </p>
              )}
            </div>
          </section>

          {/* A - Avaliação */}
          <section className="form-section">
            <div className="section-icon assessment">A</div>
            <div className="section-content">
              <h2 className="section-label">
                Avaliação - Diagnóstico e impressão clínica
              </h2>
              {isEditing ? (
                <textarea
                  name="avaliacao"
                  value={formData.avaliacao || ""}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Diagnóstico clínico e impressões..."
                  rows="4"
                />
              ) : (
                <p className="section-text">
                  {formData.avaliacao || "Sem informações"}
                </p>
              )}
            </div>
          </section>

          {/* P - Plano */}
          <section className="form-section">
            <div className="section-icon plan">P</div>
            <div className="section-content">
              <h2 className="section-label">
                Plano - Conduta terapêutica e orientações
              </h2>
              {isEditing ? (
                <textarea
                  name="plano"
                  value={formData.plano || ""}
                  onChange={handleInputChange}
                  className="form-textarea"
                  placeholder="Prescrições, recomendações e instruções..."
                  rows="4"
                />
              ) : (
                <p className="section-text">
                  {formData.plano || "Sem informações"}
                </p>
              )}
            </div>
          </section>

          {/* Metadata */}
          <div className="record-metadata">
            <h3>Informações do Registro</h3>
            <div className="metadata-grid">
              <div className="metadata-item">
                <span className="metadata-label">ID do Prontuário:</span>
                <span className="metadata-value">
                  {record?.id || "#000001"}
                </span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Data de Criação:</span>
                <span className="metadata-value">{formData.data}</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Profissional:</span>
                <span className="metadata-value">{formData.medico}</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Método:</span>
                <span className="metadata-value">SOAP (Padronizado)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
