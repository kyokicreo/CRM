import React, { useEffect, useState } from 'react'
import { checkLogin, getEcv } from './api'
import { Link } from 'react-router-dom'
import './index.css'
import logo from './assets/logo.jpeg'

const App = () => {
  const [ecv, setEcv] = useState([])
  const [errorMsg, setErrorMsg] = useState('')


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
            </tr>
          </thead>
          <tbody>
            {errorMsg ? errorMsg : ecv.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.count}</td>
                <td>{item.price * item.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App