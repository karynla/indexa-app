import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { patientsAPI } from "../services/api";
import "./PatientsList.css";

export default function PatientsList() {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoading(true);
      const data = await patientsAPI.getAll();
      setPatients(data);
      setFilteredPatients(data);
    } catch (err) {
      setError("Erro ao carregar pacientes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value) => {
    setSearchTerm(value);
    if (value.trim()) {
      const results = await patientsAPI.search(value);
      setFilteredPatients(results);
    } else {
      setFilteredPatients(patients);
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getTodayCount = () => {
    const today = new Date().toLocaleDateString("pt-BR");
    return patients.filter((p) => p.ultimaVisita === today).length;
  };

  return (
    <div className="patients-container">
      <Header />

      <div className="patients-content">
        <h1 className="patients-title">Pacientes</h1>

        <div className="search-container">
          <input
            type="text"
            placeholder="Buscar paciente..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-label">Total de Pacientes</div>
            <div className="stat-value">{patients.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Atendidos Hoje</div>
            <div className="stat-value">{getTodayCount()}</div>
          </div>
        </div>

        <div className="patients-section">
          <h2 className="patients-section-title">Lista de Pacientes</h2>

          {loading ? (
            <div className="loading">Carregando pacientes...</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : filteredPatients.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum paciente encontrado</p>
            </div>
          ) : (
            <div className="patients-list">
              {filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="patient-item"
                  onClick={() => navigate(`/paciente/${patient.id}`)}
                >
                  <div className="patient-avatar">
                    {getInitials(patient.nome)}
                  </div>
                  <div className="patient-info">
                    <div className="patient-name">{patient.nome}</div>
                    <div className="patient-meta">
                      <span className="patient-age">{patient.idade} anos</span>
                      <span className="separator">•</span>
                      <span className="patient-phone">{patient.telefone}</span>
                      <span className="separator">•</span>
                      <span className="patient-last-visit">
                        Última visita: {patient.ultimaVisita}
                      </span>
                    </div>
                  </div>
                  <div className="patient-records">
                    {patient.totalProntuarios}
                  </div>
                  <span className="patient-records-label">prontuários</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <button className="fab">+</button>
    </div>
  );
}
