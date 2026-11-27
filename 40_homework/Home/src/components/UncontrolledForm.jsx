import { useRef, useState } from 'react';

function UncontrolledForm() {
  const nameRef = useRef(null);
  const messageRef = useRef(null);

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const data = {
      name: nameRef.current.value,
      message: messageRef.current.value,
    };

    setSubmittedData(data);
    event.target.reset();
  };

  return (
    <section className="form-card">
      <h2>Uncontrolled Form</h2>
      <p>Керування полями через useRef</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="uncontrolled-name">Ім'я</label>
        <input
          id="uncontrolled-name"
          type="text"
          placeholder="Введіть ім'я"
          ref={nameRef}
          required
        />

        <label htmlFor="uncontrolled-message">Повідомлення</label>
        <textarea
          id="uncontrolled-message"
          placeholder="Введіть повідомлення"
          ref={messageRef}
          required
        />

        <button type="submit">Надіслати</button>
      </form>

      {submittedData && (
        <div className="result">
          <h3>Отримані дані:</h3>
          <p>Ім'я: {submittedData.name}</p>
          <p>Повідомлення: {submittedData.message}</p>
        </div>
      )}
    </section>
  );
}

export default UncontrolledForm;