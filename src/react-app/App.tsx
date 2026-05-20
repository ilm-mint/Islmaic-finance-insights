import { BrowserRouter as Router, Routes, Route } from "react-router";
import { ThemeProvider } from "@/react-app/hooks/useTheme";
import { GlobalGradientBackground } from "@/react-app/components/ui/gradient-backgrounds";
import { BackgroundSnippets } from "@/react-app/components/ui/background-snippets";
import HomePage from "@/react-app/pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen">
        <GlobalGradientBackground />
        <div className="hidden dark:block">
          <BackgroundSnippets />
        </div>
        <div className="relative z-10">
          <Router>
            <Routes>
              <Route path="/" element={<HomePage />} />
            </Routes>
          </Router>
        </div>
      </div>
    </ThemeProvider>
  );
}
