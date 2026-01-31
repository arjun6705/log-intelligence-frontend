import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import OverviewPage from "./pages/OverviewPage";
import PatternsPage from "./pages/PatternsPage";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-blue-600 text-white p-4 text-2xl">Log Intelligence Dashboard</header>
        <main>
          <OverviewPage />
          <PatternsPage />
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
