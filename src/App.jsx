import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import { GuestRoute, ProtectedRoute } from "./components/Layout/ProtectedRoute";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";
import PostDetails from "./pages/PostDetails/PostDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="profile/:id" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="postdetails/:id" element={<ProtectedRoute><PostDetails /></ProtectedRoute>} />
        <Route path="login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
