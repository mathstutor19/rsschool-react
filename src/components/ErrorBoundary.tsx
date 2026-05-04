import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  // Acceptance Criteria: Error sodir bo'lganda stateni yangilaydi
  static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  // Acceptance Criteria: Xatolikni konsolga chiqarish
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Acceptance Criteria: Fallback UI
      return (
        <div className="error-boundary-fallback">
          <h1>Oops! Something went wrong.</h1>
          <p>The application encountered an unexpected error.</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;