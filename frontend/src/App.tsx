import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyPosts from "./pages/MyPosts";
import Feed from "./pages/Feed";

export default function App() {
  const { token, user, logout } = useAuth();

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            Mural
          </Link>

          <nav>
            {token ? (
              <>
                <Link to="/meus-posts" className="nav-link">
                  Meus posts
                </Link>
                {user && (
                  <div className="user-info">
                    <span>{user.name}</span>
                    <small>{user.email}</small>
                  </div>
                )}
                <button className="danger-outline" onClick={logout}>
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">
                  Entrar
                </Link>
                <Link to="/register" className="nav-cta">
                  Cadastrar
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/meus-posts"
            element={token ? <MyPosts /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>
    </>
  );
}