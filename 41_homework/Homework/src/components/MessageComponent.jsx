import { use } from 'react';

function MessageComponent({ messagePromise }) {
  // Отримуємо результат Promise за допомогою use()
  const message = use(messagePromise);

  return (
    <section className="message-card">
      <div className="success-icon">✓</div>

      <h2>{message.title}</h2>

      <p>{message.content}</p>

      <div className="message-info">
        <p>
          <strong>Джерело:</strong> {message.source}
        </p>

        <p>
          <strong>Час отримання:</strong> {message.loadedAt}
        </p>
      </div>
    </section>
  );
}

export default MessageComponent;