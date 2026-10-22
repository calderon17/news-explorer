import "./RegisterModal.css";
import { useState , useEffect} from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";


export default function RegisterModal({
  onClose,
  isOpen,
  onRegister,
  onSwitchModal,
  isLoading = false
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [touched, setTouched] = useState({});

  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!email.includes("@")) {
    errors.email = "Invalid email address";
  }

  if (!password.trim()) {
    errors.password = "Password is required";
  } else if (password.trim().length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  if (!username.trim()) {
    errors.username = "Username is required";
  }

  const isFormValid = Object.keys(errors).length === 0;

  const handleBlur = (field) =>
    setTouched((prev) => ({ ...prev, [field]: true }));



  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setPassword("");
      setUsername("");
      setErrorMessage("");
      setTouched({});
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    try {
      await onRegister({ email, password, username });
    } catch (err) {
      setErrorMessage(err.message || "Registration failed. Please try again.");
    }
  };

  return (
    <ModalWithForm
      title="Sign up"
      buttonText={isLoading ? "Signing up..." : "Sign up"}
      modalType="signup"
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
          or <span className="highlight">log in</span>
        </button>
      }
    >
      {errorMessage && (
        <div className="modal__error-message">{errorMessage}</div>
      )}

      <label htmlFor="register-email" className="modal__label">
        Email{" "}
        <input
          type="email"
          name="email"
          className={`modal__input ${touched.email && errors.email ? "modal__input_type_error" : ""}`}
          id="register-email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur("email")}
          required
        />
        {touched.email && errors.email && (
          <span className="modal__error">{errors.email}</span>
        )}
      </label>
      <label htmlFor="register-password" className="modal__label">
        Password{" "}
        <input
          type="password"
          name="password"
          className={`modal__input ${touched.password && errors.password ? "modal__input_type_error" : ""}`}
          id="register-password"
          placeholder="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => handleBlur("password")}
          required
        />
        {touched.password && errors.password && (
          <span className="modal__error">{errors.password}</span>
        )}
      </label>
      <label htmlFor="register-name" className="modal__label">
        Username{" "}
        <input
          type="text"
          name="name"
          className={`modal__input ${touched.username && errors.username ? "modal__input_type_error" : ""}`}
          id="register-name"
          placeholder="Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onBlur={() => handleBlur("username")}
          required
        />
        {touched.username && errors.username && (
          <span className="modal__error">{errors.username}</span>
        )}
      </label>
    </ModalWithForm>
  );
}
