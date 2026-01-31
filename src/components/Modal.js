const Modal = ({ show, onClose, children }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-md w-96">
        <button className="float-right text-gray-500" onClick={onClose}>X</button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
