import React, { useEffect, useState } from 'react'
import { getEcv } from './api'
import { Link } from 'react-router-dom'
import './index.css'
import logo from './assets/logo.jpeg'

const App = () => {
  const [ecv, setEcv] = useState([])
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    getEcv()
      .then(data => {
        setEcv(data)
      })
      .catch(error => {
        setErrorMsg('Данные не получены. Попробуйте позже.')
      })
  }, [])

  return (
    <div>
      <div className='logoTable'>
      <Link to="/add">Добавить насос</Link>
      <img src={logo} alt="" className='logo'/>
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
            <td>Имя: {item.name}</td>
            <td>Цена: {item.price}</td>
            <td>Кол-во: {item.count}</td>
            <td>Сумма: {item.price * item.count}</td>
          </tr>
        ))}
        </tbody>
        </table>
      </div>
    </div>
  )
}

export default App