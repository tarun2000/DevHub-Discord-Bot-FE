import { Route, Routes, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import LeaderboardPage from "./pages/LeaderboardPage";
import Events from "./pages/Events";

function App() {
  return (
    <div className="min-h-screen bg-background text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-6 lg:px-8">
        <Sidebar />
        <div className="flex-1 space-y-6">
          <Navbar />
          <main className="space-y-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users" element={<Users />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/events" element={<Events />} />
              <Route path="*" element={<Navigate replace to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
