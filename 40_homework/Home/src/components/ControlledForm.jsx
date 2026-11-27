import { useState } from 'react';

function ControlledForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <section className="form-card">
      <h2>Controlled Form</h2>
      <p>Керування формою через useState</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="controlled-name">Ім'я</label>
        <input
          id="controlled-name"
          name="name"
          type="text"
          placeholder="Введіть ім'я"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="controlled-email">Email</label>
        <input
          id="controlled-email"
          name="email"
          type="email"
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit">Надіслати</button>
      </form>

      {submittedData && (
        <div className="result">
          <h3>Введені дані:</h3>
          <p>Ім'я: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
        </div>
      )}
    </section>
  );
}

export default ControlledForm;