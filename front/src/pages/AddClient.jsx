import React, { useEffect, useState } from 'react'
import { checkLogin, postClients, postEcv } from '../api'
import { Link } from 'react-router-dom'

const AddClient = () => {
    const [alarm, setAlarm] = useState(null)
    const [name, setName] = useState('')
    const [surname, setSurname] = useState('')
    const [company, setCompany] = useState('')
    const [phone, setPhone] = useState('')
    const [INN, setINN] = useState('')
    const [KPP, setKPP] = useState('')
    const [address, setAddress] = useState('')
    const [bankDetail, setBankDetail] = useState('')
    const [bank, setBank] = useState('')

    useEffect(() => {
        const init = async () => {
            if (!(await checkLogin())) {
                window.location.href = '/login';
            }
        }
        init();
    }, [])
    const sendClientInfo = async () => {
        if (!name.trim() || !surname.trim() || !company.trim() || !phone.trim() || !INN.trim() || !KPP.trim() || !address.trim() || !bankDetail.trim() || !bank.trim()) {
            setAlarm('empty');
            return;
        }
        const data = {
            name: name,
            surname: surname,
            company: company,
            phone: phone,
            INN: INN,
            KPP: KPP,
            address: address,
            bankDetail: bankDetail,
            bank: bank
        }
        try {
            await postClients(data);
            setAlarm(true);
        } catch (error) {
            setAlarm(false);
        }
    }

    return (
        <div className='boxAdd'>
            <h1>Добавить клиента</h1>
            <Link to="/clients">Назад</Link>
            <input type="text" value={name} placeholder='Имя' onChange={(e) => setName(e.target.value)} />
            <input type="text" value={surname} placeholder='Фамилия' onChange={(e) => setSurname(e.target.value)} />
            <input type="text" value={company} placeholder='Компания' onChange={(e) => setCompany(e.target.value)} />
            <input type="text" value={phone} placeholder='Телефон' onChange={(e) => setPhone(e.target.value)} />
            <input type="text" value={INN} placeholder='ИНН' onChange={(e) => setINN(e.target.value)} />
            <input type="text" value={KPP} placeholder='КПП' onChange={(e) => setKPP(e.target.value)} />
            <input type="text" value={address} placeholder='Адрес' onChange={(e) => setAddress(e.target.value)} />
            <input type="text" value={bankDetail} placeholder='Реквизиты' onChange={(e) => setBankDetail(e.target.value)} />
            <input type="text" value={bank} placeholder='Банк' onChange={(e) => setBank(e.target.value)} />
            <button onClick={sendClientInfo}>Добавить</button>
            {alarm === true && <p style={{ color: 'green' }}>Данные успешно отправлены!</p>}
            {alarm === false && <p style={{ color: 'red' }}>Ошибка при отправке данных. Попробуйте позже.</p>}
            {alarm === 'empty' && <p style={{ color: 'red' }}>Пожалуйста, заполните все поля.</p>}
        </div>
    )
}

export default AddClient