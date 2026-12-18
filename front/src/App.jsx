import React, { useEffect, useState } from 'react'
import { checkLogin, deleteEcv, getEcv, putEcv } from './api'
import { Link } from 'react-router-dom'
import './index.css'
import logo from './assets/logo.jpeg'

const App = () => {
  const [ecv, setEcv] = useState([])
  const [errorMsg, setErrorMsg] = useState('')
  const [editeName, setEditeName] = useState('')
  const [editePrice, setEditePrice] = useState('')
  const [editeCount, setEditeCount] = useState('')
  const changeField = (id, field, value) => {
  setEcv(ecv.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
}
  const deleteBtn = async (id, data) => {
    try {
         await deleteEcv(id);
    setEcv(ecv.filter((item) => item.id !== id));
    } catch (error) {
      setErrorMsg('Ошибка при удалении данных. Попробуйте позже.');
    }
  }

  const saveBtn = async (id, data) => {
    try {
      await putEcv(id, {
        name: data.name,
        price: Number(data.price),
        count: Number(data.count),
      });
    } catch (error) {
      setErrorMsg('Ошибка при сохранении данных. Попробуйте позже.');
    }
  }

  useEffect(() => {
    const init = async () => {
      if (!(await checkLogin())) {
        window.location.href = '/login';
        return
      }
      getEcv()
        .then(data => {
          setEcv(data)
        })
        .catch(error => {
          setErrorMsg('Данные не получены. Попробуйте позже.')
        })
    }
    init();

  }, [])

  return (
    <div>
      <div className='logoTable'>
        <Link to="/add">Добавить насос</Link>
        <Link to="/clients">Клиенты</Link>
        <button onClick={() => {
          localStorage.removeItem('password');
          window.location.href = '/login';
        }}>
          Выйти
        </button>
        <img src={logo} alt="" className='logo' />
      </div>
      <div>
        <table>
          <caption>НАСОСЫ</caption>
          <thead>
            <tr>
              <th>Имя</th>
              <th>Цена</th>
              <th>Кол-во</th>
              <th>Сумма</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {errorMsg ? errorMsg : ecv.map((item) => (
              <tr key={item.id}>
                <td><input className='correct' value={item.name} onChange={(e) => changeField(item.id, 'name', e.target.value)} /></td>
                <td><input className='correct' value={item.price} onChange={(e) => changeField(item.id, 'price', e.target.value)} /></td>
                <td><input className='correct' value={item.count} onChange={(e) => changeField(item.id, 'count', e.target.value)} /></td>
                <td>{item.price * item.count}</td>
                <td>
                  <div className='actions'>
                  <button className='saveBtn' onClick={() => saveBtn(item.id, item)}>Сохранить</button>
                  <button className='deleteBtn' onClick={() => deleteBtn(item.id, item)}>Удалить</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App