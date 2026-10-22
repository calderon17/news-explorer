import "./ModalWithForm.css";
import { useEffect } from "react";
import close from "../../images/close.svg";

function ModalWithForm({
  title,
  onClose,
  isOpen,
  onSubmit,
  children,
  buttonText,
  switchButton,
  modalType,
  isDisabled = false,
}) {

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
      };

      document.addEventListener("keydown", handleEscape);
      return () =>  document.removeEventListener("keydown", handleEscape);
      }, [isOpen, onClose]);

      const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) onClose();
      };



  return (
    <div className={`modal ${isOpen ? "modal__opened" : ""}`}
    onClick={handleOverlayClick}
    >
      <div className={`modal__content modal__content_type_${modalType}`}>
        <h2 className="modal__title">{title}</h2>
        <button onClick={onClose} type="button" className="modal__close">
          <img src={close} alt="close" className="modal__close-img"></img>
        </button>
        <form onSubmit={onSubmit} className="modal__form">
          {children}
          <div className="modal__button-container">
            <button type="submit" className={`modal__submit`} disabled={isDisabled}>
              {buttonText}
            </button>
            {switchButton}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ModalWithForm;
