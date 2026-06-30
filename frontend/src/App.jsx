import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

import Dashboard from "./pages/Dashboard";
import TutorChat from "./pages/TutorChat";
import JEE from "./pages/JEE";
import NEET from "./pages/NEET";
import Boards from "./pages/Boards";
import Engineering from "./pages/Engineering";
import NotesSummarizer from "./pages/NotesSummarizer";
import Quiz from "./pages/Quiz";

import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/MainLayout";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES (wrapped inside MainLayout) */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tutor"
          element={
            <ProtectedRoute>
              <MainLayout>
                <TutorChat />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/jee"
          element={
            <ProtectedRoute>
              <MainLayout>
                <JEE />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/neet"
          element={
            <ProtectedRoute>
              <MainLayout>
                <NEET />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/boards"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Boards />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/engineering"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Engineering />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/summarizer"
          element={
            <ProtectedRoute>
              <MainLayout>
                <NotesSummarizer />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Quiz />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </div>
  );
};

export default App;
