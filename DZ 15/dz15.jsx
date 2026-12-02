import React, { useReducer, useState } from 'react';

// Исходные данные
const initialUsers = [
  { id: 1, name: 'Иван', active: true },
  { id: 2, name: 'Мария', active: false },
  { id: 3, name: 'Алексей', active: true },
];

// Редьюсер для обработки всех действий со списком
function usersReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_NAME':
      return state.map((user) =>
        user.id === action.payload.id
          ? { ...user, name: action.payload.name }
          : user
      );

    case 'TOGGLE_ACTIVE':
      return state.map((user) =>
        user.id === action.payload
          ? { ...user, active: !user.active }
          : user
      );

    case 'DELETE_USER':
      return state.filter((user) => user.id !== action.payload);

    default:
      return state;
  }
}

// Отдельный компонент для строки пользователя, чтобы удобно хранить локальный ввод (input)
function UserItem({ user, dispatch }) {
  const [inputName, setInputName] = useState(user.name);

  const handleSave = () => {
    const trimmedName = inputName.trim();
    if (trimmedName && trimmedName !== user.name) {
      dispatch({
        type: 'UPDATE_NAME',
        payload: { id: user.id, name: trimmedName },
      });
    }
  };

  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '12px',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '6px',
        color: user.active ? 'green' : 'gray',
      }}
    >
      {/* Отображение имени и статуса */}
      <span style={{ minWidth: '150px', fontWeight: 'bold' }}>
        {user.name} ({user.active ? 'Активен' : 'Неактивен'})
      </span>

      {/* Поле для редактирования имени */}
      <input
        type="text"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
        placeholder="Новое имя"
      />

      {/* Кнопка сохранения имени */}
      <button onClick={handleSave}>Сохранить</button>

      {/* Кнопка переключения статуса */}
      <button
        onClick={() => dispatch({ type: 'TOGGLE_ACTIVE', payload: user.id })}
      >
        Переключить статус
      </button>

      {/* Кнопка удаления */}
      <button
        onClick={() => dispatch({ type: 'DELETE_USER', payload: user.id })}
        style={{ color: 'red' }}
      >
        Удалить
      </button>
    </li>
  );
}

// Основной компонент списка
function UserList() {
  const [users, dispatch] = useReducer(usersReducer, initialUsers);

  return (
    <div style={{ maxWidth: '650px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>Список пользователей</h2>
      {users.length === 0 ? (
        <p>Список пользователей пуст.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map((user) => (
            <UserItem key={user.id} user={user} dispatch={dispatch} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default function App() {
  return <UserList />;
}
