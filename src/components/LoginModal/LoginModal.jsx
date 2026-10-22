import "./LoginModal.css";
import { useState, useEffect } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";
// import { authenticateUser } from "../../data/users";

export default function LoginModal({
  onClose,
  isOpen,
  onLogin,
  onSwitchModal,
  errorMessage: externalError,
  isLoading = false,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const [touched, setTouched] = useState({});
  // const [errorMessage, setErrorMessage] = useState(""); // past way of using error

  // using parent errowhen provided, else local
  const errorMessage = externalError || localError;

  /// /////////////// Handlers ///////////

  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!email.includes("@")) {
    errors.email = "Invalid email address";
  }

  if (!password.trim()) {
    errors.password = "Password is required";
  }

  const isFormValid = Object.keys(errors).length === 0;

  const handleBlur = (field) =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (localError) setLocalError("");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (localError) setLocalError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");
    try {
      await onLogin({ email, password });
      setEmail("");
      setPassword("");
    } catch {
      setLocalError("Invalid email or password. Please try again.");
    }
  };

  /// ////// useEffect ///////////
  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setPassword("");
      setLocalError("");
      setTouched({});
    }
  }, [isOpen]);

  return (
    <ModalWithForm
      title="Sign in"
      buttonText={isLoading ? "Logging in.." : "Log in"}
      modalType="signin"
      onClose={onClose}
      isOpen={isOpen}
      onSubmit={handleSubmit}
      isDisabled={isLoading || !isFormValid}
      switchButton={
        <button
          type="button"
          className="modal__submit-switch"
          onClick={onSwitchModal}
        >
          or <span className="highlight">Sign up</span>
        </button>
      }
    >
      {errorMessage && (
        <div className="modal__error-message">{errorMessage}</div>
      )}

           <label htmlFor="login-email" className="modal__label modal__label-email">
        Email{" "}
        <input
          type="email"
          name="email"
          className={`modal__input ${
            touched.email && errors.email ? "modal__input_type_error" : ""
          }`}
          id="login-email"
          placeholder="email"
          required
          onChange={handleEmailChange}
          onBlur={() => handleBlur("email")}
          value={email}
        />
        {touched.email && errors.email && (
          <span className="modal__error">{errors.email}</span>
        )}
      </label>

      <label
        htmlFor="login-password"
        className="modal__label modal__label-password"
      >
        Password{" "}
        <input
          type="password"
          name="password"
          className={`modal__input ${
            touched.password && errors.password ? "modal__input_type_error" : ""
          }`}
          id="login-password"
          placeholder="password"
          autoComplete="current-password"
          required
          onChange={handlePasswordChange}
          onBlur={() => handleBlur("password")}
          value={password}
        />
        {touched.password && errors.password && (
          <span className="modal__error">{errors.password}</span>
        )}
      </label>
    </ModalWithForm>
  );
}
