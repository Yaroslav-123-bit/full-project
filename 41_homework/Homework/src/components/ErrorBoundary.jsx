import { Component } from 'react';

class ErrorBoundary extends Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, info) {
    console.error('Помилка в компоненті:', error);
    console.error('Деталі помилки:', info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-card">
          <h2>Сталася помилка!</h2>

          <p>
            Не вдалося отримати повідомлення. Перевірте з'єднання
            або спробуйте ще раз.
          </p>

          <button onClick={() => window.location.reload()}>
            Спробувати знову
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;