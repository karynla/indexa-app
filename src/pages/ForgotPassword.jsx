import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";
import "./ForgotPassword.css";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState("email"); // email, code, password
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Calcular força da senha
  const calculatePasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 6) strength++;
    if (pass.length >= 10) strength++;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[!@#$%^&*]/.test(pass)) strength++;
    return strength;
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordStrength(calculatePasswordStrength(value));
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Por favor, insira seu email");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await authAPI.requestPasswordReset({ email });
      setSuccess("Código enviado para seu email!");
      setTimeout(() => {
        setSuccess("");
        setStep("code");
      }, 2000);
    } catch (err) {
      setError(err.message || "Erro ao enviar código. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleCodeSubmit = async (e) => {
    e.preventDefault();
    if (!code || code.length !== 6) {
      setError("Insira um código válido de 6 dígitos");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await authAPI.verifyResetCode({ email, code });
      setSuccess("Código verificado! Agora crie sua nova senha.");
      setTimeout(() => {
        setSuccess("");
        setStep("password");
      }, 2000);
    } catch (err) {
      setError(err.message || "Código inválido ou expirado.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    if (!password || password.length < 6) {
      setError("Senha deve ter no mínimo 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não correspondem");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await authAPI.resetPassword({ email, code, newPassword: password });
      setSuccess("Senha redefinida com sucesso! Redirecionando...");
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.message || "Erro ao redefinir senha. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      setLoading(true);
      setError("");
      await authAPI.requestPasswordReset({ email });
      setSuccess("Código reenviado para seu email!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError("Erro ao reenviar código. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthLabel = () => {
    if (passwordStrength <= 1) return "Fraco";
    if (passwordStrength <= 2) return "Fraco";
    if (passwordStrength === 3) return "Médio";
    if (passwordStrength === 4) return "Forte";
    return "Muito Forte";
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return "#e74c3c";
    if (passwordStrength <= 2) return "#e74c3c";
    if (passwordStrength === 3) return "#f39c12";
    if (passwordStrength === 4) return "#27ae60";
    return "#27ae60";
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        {/* Progress Indicator */}
        <div className="progress-steps">
          <div
            className={`step ${step === "email" ? "active" : step !== "email" ? "completed" : ""}`}
          >
            <span className="step-number">1</span>
            <p className="step-label">Email</p>
          </div>
          <div className="step-connector" />
          <div
            className={`step ${step === "code" ? "active" : step === "password" ? "completed" : ""}`}
          >
            <span className="step-number">2</span>
            <p className="step-label">Código</p>
          </div>
          <div className="step-connector" />
          <div className={`step ${step === "password" ? "active" : ""}`}>
            <span className="step-number">3</span>
            <p className="step-label">Senha</p>
          </div>
        </div>

        {/* Title */}
        <h1 className="forgot-password-title">Recuperar Senha</h1>
        <p className="forgot-password-subtitle">
          {step === "email" &&
            "Insira seu email para receber um código de recuperação"}
          {step === "code" && "Verifique seu email e insira o código recebido"}
          {step === "password" && "Crie uma nova senha segura"}
        </p>

        {/* Messages */}
        {error && <div className="message error">{error}</div>}
        {success && <div className="message success">{success}</div>}

        {/* Email Step */}
        {step === "email" && (
          <form onSubmit={handleEmailSubmit} className="forgot-password-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu.email@example.com"
                required
                disabled={loading}
              />
            </div>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Enviando..." : "Enviar Código"}
            </button>
          </form>
        )}

        {/* Code Step */}
        {step === "code" && (
          <form onSubmit={handleCodeSubmit} className="forgot-password-form">
            <div className="form-group">
              <label htmlFor="code">Código de Verificação</label>
              <input
                id="code"
                type="text"
                value={code.toUpperCase()}
                onChange={(e) =>
                  setCode(
                    e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6),
                  )
                }
                placeholder="000000"
                maxLength="6"
                disabled={loading}
                className="code-input"
              />
              <p className="code-hint">
                Digite o código de 6 caracteres enviado para seu email
              </p>
            </div>

            <div className="button-group">
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? "Verificando..." : "Verificar Código"}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleResendCode}
                disabled={loading}
              >
                Reenviar Código
              </button>
            </div>

            <button
              type="button"
              className="btn-back"
              onClick={() => {
                setStep("email");
                setCode("");
                setError("");
              }}
            >
              ← Voltar
            </button>
          </form>
        )}

        {/* Password Step */}
        {step === "password" && (
          <form
            onSubmit={handlePasswordSubmit}
            className="forgot-password-form"
          >
            <div className="form-group">
              <label htmlFor="password">Nova Senha</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Mínimo 6 caracteres"
                required
                disabled={loading}
              />
              {password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div
                      className="strength-fill"
                      style={{
                        width: `${(passwordStrength / 5) * 100}%`,
                        backgroundColor: getPasswordStrengthColor(),
                      }}
                    />
                  </div>
                  <p
                    className="strength-label"
                    style={{ color: getPasswordStrengthColor() }}
                  >
                    Força: {getPasswordStrengthLabel()}
                  </p>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmar Senha</label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a senha"
                required
                disabled={loading}
              />
              {confirmPassword && password !== confirmPassword && (
                <p className="password-mismatch">As senhas não correspondem</p>
              )}
            </div>

            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Redefinindo..." : "Redefinir Senha"}
            </button>

            <button
              type="button"
              className="btn-back"
              onClick={() => {
                setStep("code");
                setPassword("");
                setConfirmPassword("");
                setError("");
              }}
            >
              ← Voltar
            </button>
          </form>
        )}

        {/* Login Link */}
        <p className="login-link">
          Lembrou sua senha?{" "}
          <button
            type="button"
            className="link-button"
            onClick={() => navigate("/")}
          >
            Faça login aqui
          </button>
        </p>
      </div>
    </div>
  );
}
