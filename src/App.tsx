import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context";
import Layout from "./components/Layout";
import HomeScreen from "./pages/HomeScreen";
import SuggestionsScreen from "./pages/SuggestionsScreen";
import DetailScreen from "./pages/DetailScreen";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/suggestions" element={<SuggestionsScreen />} />
            <Route path="/detail" element={<DetailScreen />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

