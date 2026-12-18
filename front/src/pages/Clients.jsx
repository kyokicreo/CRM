import React, { useEffect, useState } from 'react'
import { checkLogin, deleteClient, getClients, putClient } from '../api'
import { Link } from 'react-router-dom'

const Clients = () => {
    const [clients, setClients] = useState([])
    const [errorMsg, setErrorMsg] = useState('')

    const changeField = (id, field, value) => {
        setClients(clients.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
    }
    const deleteBtn = async (id, data) => {
        try {
            await deleteClient(id);
            setClients(clients.filter((item) => item.id !== id));
        } catch (error) {
            setErrorMsg('Ошибка при удалении данных. Попробуйте позже.');
        }
}
const saveBtn = async (id, data) => {
    try {
        await putClient(id, {
            name: data.name,
            surname: data.surname,
            company: data.company,
            phone: data.phone,
            INN: data.INN,
            KPP: data.KPP,
            address: data.address,
            bankDetail: data.bankDetail,
            bank: data.bank
        })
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
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {errorMsg ? errorMsg : clients.map((item) => (
                        <tr key={item.id}>
                            <td><input className='correct' value={item.name} onChange={(e) => changeField(item.id, 'name', e.target.value)} /></td>
                            <td><input className='correct' value={item.surname} onChange={(e) => changeField(item.id, 'surname', e.target.value)} /></td>
                            <td><input className='correct' value={item.company} onChange={(e) => changeField(item.id, 'company', e.target.value)} /></td>
                            <td><input className='correct' value={item.phone} onChange={(e) => changeField(item.id, 'phone', e.target.value)} /></td>
                            <td><input className='correct' value={item.INN} onChange={(e) => changeField(item.id, 'INN', e.target.value)} /></td>
                            <td><input className='correct' value={item.KPP} onChange={(e) => changeField(item.id, 'KPP', e.target.value)} /></td>
                            <td><input className='correct' value={item.address} onChange={(e) => changeField(item.id, 'address', e.target.value)} /></td>
                            <td><input className='correct' value={item.bankDetail} onChange={(e) => changeField(item.id, 'bankDetail', e.target.value)} /></td>
                            <td><input className='correct' value={item.bank} onChange={(e) => changeField(item.id, 'bank', e.target.value)} /></td>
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
  )
}

export default Clients