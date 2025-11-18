'use client';
import '@/app/(auth)/page.scss';
import Logo from "@/Ui/Logo/Logo";
import InputWrapper from '@/Ui/Input/InputWrapper';
import Tabs from '@/Ui/tabs/Tabs';

import React, { useState, useMemo } from 'react';


const MIN_PASSWORD_LENGTH = 8;

export default function Page() {
    const [login, setLogin] = useState<string>();
    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<string>();
    const [secondPassword, setSecondPassword] = useState<string>();
    const [typeUser, setTypeUser] = useState<string>('fz');

    const passwordStrength = useMemo(() => {
        if (!password) {
        return 0;
        }
        let score = 0;
        if (password.length >= MIN_PASSWORD_LENGTH) score += 1;
        if (/[0-9]/.test(password)) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[^a-zA-Z0-9]/.test(password)) score += 1;
        return score;
    }, [password]);

    const onSubmit = () => {

    }

    return <div className="page-center">
        <div className="auth-card">
            <Logo showText={true} />
            <h1 className="auth-title h2">Регистрация</h1>
            
            <form className="form" onSubmit={onSubmit}>
                <Tabs name='type-user' tabs={[{key: 'fz', 'text': 'Физическое лицо'}, {key: 'ur', text: 'Юридическое лицо'}]} callBack={setTypeUser}></Tabs>
                <InputWrapper type="email" 
                span={ typeUser == 'fz' ? "Логин" : 'Название компании'} 
                placeholder={typeUser == 'fz' ? "Ввидете ваш логин" : 'ООО «Пример»' }
                defaultValue={login} 
                onChange={(e) => setLogin(e.target.value)} required />
                <InputWrapper type="email" 
                span="Email" 
                placeholder="Ввидете ваш email" 
                defaultValue={email} 
                onChange={(e) => setEmail(e.target.value)} required />
                <InputWrapper 
                type='password'
                span="Пароль" 
                description="Сложность пароля"
                defaultValue={password}
                placeholder="Введите пароль"
                onChange={(e) => setPassword(e.target.value)} required>
                    <div className="password-strength" aria-hidden="true">
                        {[0, 1, 2, 3].map((index) => (
                            <span key={index} className={index < passwordStrength ? 'is-active' : ''} />
                        ))}
                    </div> 
                </InputWrapper>
                <InputWrapper 
                type='password'
                span="Повторите пароль" 
                defaultValue={secondPassword}
                placeholder="Введите пароль"
                onChange={(e) => setSecondPassword(e.target.value)} required />
                <button className="btn" type="submit">Войти</button>
            </form>
            <div className="auth-card__bottom p2">
                Уже есть аккаунт? <a href='/login'>Войти</a>
            </div>
        </div>
    </div>
}