import React, { useEffect, useState } from 'react'
import { checkLogin, login } from '../api'

const LoginPage = () => {
  const [password, setPassword] = useState('')
  const [text, setText] = useState('')
  const [color, setColor] = useState('')

  const handleLogin = async () => {
    const result = await login({ password }, setText, setColor);
    if (result) {
      window.location.href = '/';
    }
  }

  useEffect(() => {
    const init = async () => {
      if (await checkLogin()) {
        window.location.href = '/';
      }
    }
    init();
  }, [])

  return (
    <div>
      <h1>Вход</h1>
      <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Войти</button>
      <p style={{ color: color }}>{text}</p>
    </div>
  )
}

export default LoginPage