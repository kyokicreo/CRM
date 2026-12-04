import React, { useEffect, useState } from 'react'
import { checkLogin, postEcv } from '../api'
import { Link } from 'react-router-dom'

const AddEcv = () => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [count, setCount] = useState('')
    const [alarm, setAlarm] = useState(null)


    useEffect(() => {
        const init = async () => {
            if (!(await checkLogin())) {
                window.location.href = '/login';
            }
        }
        init();
    }, [])
    const sendEcvInfo = async () => {
        if (!name.trim() || !price || !count) {
            setAlarm('empty');
            return;
        }
        const data = {
            name: name,
            price: price,
            count: count
        }
        try {
            await postEcv(data);
            setAlarm(true);
            setName('')
            setPrice('')
            setCount('')
        } catch (error) {
            setAlarm(false);
        }
    }

    return (
        <div className='boxAdd'>
            <h1>Добавить насос</h1>
            <Link to="/">Назад</Link>
            <input type="text" value={name} placeholder='Имя' onChange={(e) => setName(e.target.value)} />
            <input type="number" value={price} placeholder='Цена' onChange={(e) => setPrice(e.target.value)} />
            <input type="number" value={count} placeholder='Количество' onChange={(e) => setCount(e.target.value)} />
            <button onClick={sendEcvInfo}>Добавить</button>
            {alarm === true && <p style={{ color: 'green' }}>Данные успешно отправлены!</p>}
            {alarm === false && <p style={{ color: 'red' }}>Ошибка при отправке данных. Попробуйте позже.</p>}
            {alarm === 'empty' && <p style={{ color: 'red' }}>Пожалуйста, заполните все поля.</p>}
        </div>
    )
}

export default AddEcv