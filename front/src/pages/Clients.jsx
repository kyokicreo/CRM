import React, { useEffect, useState } from 'react'
import { checkLogin, getClients } from '../api'
import { Link } from 'react-router-dom'

const Clients = () => {
    const [clients, setClients] = useState([])
    const [errorMsg, setErrorMsg] = useState('')

    useEffect(() => {
        const init = async () => {
            if (!(await checkLogin())) {
                window.location.href = '/login';
                return
            }

            getClients()
            .then(data => {
                setClients(data)
            }) 
            .catch(error => {
                setErrorMsg('Данные не получены. Попробуйте позже.')
            })
        }
        init();
        }, [])
  return (
    <div>
        <div className="logoTable">
            <Link to="/">Назад</Link>
            <Link to="/add-client">Добавить клиента</Link>
        </div>
            <table>
                <caption>Клиенты</caption>
                <thead>
                    <tr>
                        <th>Имя</th>
                        <th>Фамилия</th>
                        <th>Компания</th>
                        <th>Телефон</th>
                        <th>ИНН</th>
                        <th>КПП</th>
                        <th>Адрес</th>
                        <th>Реквизиты</th>
                        <th>Банк</th>
                    </tr>
                </thead>
                <tbody>
                    {errorMsg ? errorMsg : clients.map((item) => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.surname}</td>
                            <td>{item.company}</td>
                            <td>{item.phone}</td>
                            <td>{item.INN}</td>
                            <td>{item.KPP}</td>
                            <td>{item.address}</td>
                            <td>{item.bankDetail}</td>
                            <td>{item.bank}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        
    </div>
  )
}

export default Clients