import { useLocation } from "react-router-dom";
import AppRouter from "./Router/AppRouter";
import PageWrapper from "./components/layout/PageWrapper";
import ErrorBoundary from "./components/layout/ErrorBoundary";


function App() {
  const { pathname } = useLocation();

  return (
    <>
  <PageWrapper>
    {/* Navbar/Footer stay visible if a page crashes; error clears on navigation */}
    <ErrorBoundary resetKey={pathname}>
      <AppRouter/>
    </ErrorBoundary>
  </PageWrapper>

    </>
  )
}

export default App;
