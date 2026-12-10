import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Ім'я повинно містити мінімум 2 символи")
    .required("Ім'я обов'язкове"),

  email: Yup.string()
    .email("Некоректний формат електронної пошти")
    .required("Електронна пошта обов'язкова"),

  password: Yup.string()
    .min(8, "Пароль повинен містити мінімум 8 символів")
    .required("Пароль обов'язковий"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Паролі не збігаються")
    .required("Підтвердіть пароль"),
});

function RegistrationForm() {
  const [submittedData, setSubmittedData] = useState(null);

  const initialValues = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const handleSubmit = (values, { resetForm }) => {
    setSubmittedData({
      name: values.name,
      email: values.email,
    });

    resetForm();
  };

  return (
    <section className="form-container">
      <h2>Реєстрація користувача</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="registration-form">
            <div className="form-group">
              <label htmlFor="name">Ім'я користувача</label>

              <Field
                id="name"
                name="name"
                type="text"
                placeholder="Введіть ваше ім'я"
                aria-describedby="name-error"
              />

              <ErrorMessage
                name="name"
                component="span"
                className="error-message"
                id="name-error"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Електронна пошта</label>

              <Field
                id="email"
                name="email"
                type="email"
                placeholder="example@email.com"
                aria-describedby="email-error"
              />

              <ErrorMessage
                name="email"
                component="span"
                className="error-message"
                id="email-error"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Пароль</label>

              <Field
                id="password"
                name="password"
                type="password"
                placeholder="Мінімум 8 символів"
                aria-describedby="password-error"
              />

              <ErrorMessage
                name="password"
                component="span"
                className="error-message"
                id="password-error"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Підтвердження пароля</label>

              <Field
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Повторіть пароль"
                aria-describedby="confirmPassword-error"
              />

              <ErrorMessage
                name="confirmPassword"
                component="span"
                className="error-message"
                id="confirmPassword-error"
              />
            </div>

            <button type="submit" disabled={isSubmitting}>
              Зареєструватися
            </button>
          </Form>
        )}
      </Formik>

      {submittedData && (
        <div className="success-message" role="status">
          <h3>Реєстрацію успішно завершено!</h3>
          <p>Ім'я: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
        </div>
      )}
    </section>
  );
}

export default RegistrationForm;
