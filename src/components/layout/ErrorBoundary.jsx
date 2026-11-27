import { Component } from "react";
import { Container } from "react-bootstrap";
import Button from "@/components/UI/Button/Button";

/**
 * Catches render-time errors (and failed lazy-route chunk loads) below it so a
 * single bad API payload shows a friendly message instead of a blank page.
 *
 * Pass `resetKey` (e.g. the current pathname) to clear the error automatically
 * when the user navigates to another route.
 */
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error, info?.componentStack);
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section className="section-spacing" role="alert">
        <Container className="text-center">
          <h1 className="primary-heading">Something went wrong</h1>
          <p className="primary-description mt-3 mb-4">
            This page couldn’t be displayed. Please try again, or head back to the
            home page.
          </p>
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <Button onClick={() => window.location.reload()}>Reload page</Button>
            <Button to="/" variant="outline">
              Back To Home Page
            </Button>
          </div>
        </Container>
      </section>
    );
  }
}

export default ErrorBoundary;
