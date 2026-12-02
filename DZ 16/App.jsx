import { createContext, useContext, useState } from 'react';

// Создаём общее хранилище (контекст), откуда любой компонент сможет брать данные
const AuthContext = createContext();

// 3-й уровень вложенности (самый глубокий)
function UserProfile() {
  // Достаём имя и функции напрямую из контекста, минуя родителей
  const { user, login, logout } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault(); // чтобы страница не перезагружалась при отправке формы
    const name = e.target.username.value.trim();
    if (name) {
      login(name);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: 15, marginTop: 10 }}>
      <h4>Профиль (3-й уровень)</h4>

      {/* Если имя есть — показываем приветствие, если пусто — форму входа */}
      {user ? (
        <div>
          <p>Привет, {user}!</p>
          <button onClick={logout}>Выйти</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input name="username" placeholder="Твоё имя" />
          <button type="submit">Войти</button>
        </form>
      )}
    </div>
  );
}

// 2-й уровень вложенности
function Dashboard() {
  // Этот компонент просто обёртка. Он вообще не в курсе про авторизацию
  // и не тащит через себя лишние пропсы вниз
  return (
    <div style={{ border: '1px solid #999', padding: 15, marginTop: 10 }}>
      <h3>Панель управления (2-й уровень)</h3>
      <UserProfile />
    </div>
  );
}

// 1-й уровень вложенности
function Layout() {
  // Здесь нам нужно только имя для шапки, поэтому функции login/logout даже не берём
  const { user } = useContext(AuthContext);

  return (
    <div style={{ border: '1px solid #666', padding: 15 }}>
      <h2>Шапка сайта (1-й уровень) — {user ? `Привет, ${user}` : 'Вы не вошли'}</h2>
      <Dashboard />
    </div>
  );
}

export default function App() {
  // Вся логика авторизации живёт здесь, в одном месте
  const [user, setUser] = useState('');

  const login = (name) => setUser(name);
  const logout = () => setUser('');

  return (
    // Оборачиваем приложение в Provider и раздаём всем дочерним компонентам данные
    <AuthContext.Provider value={{ user, login, logout }}>
      <Layout />
    </AuthContext.Provider>
  );
}
