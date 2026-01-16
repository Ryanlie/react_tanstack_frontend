import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProductTable from "./ProductTable";

function App() {
    const queryClient = new QueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <ProductTable />
        </QueryClientProvider>
    );
}

export default App;
