'use client';
import '@/app/(auth)/page.scss';

import Logo from "@/Ui/Logo/Logo";
import InputWrapper from '@/Ui/Input/InputWrapper';

import { FormEvent, useState } from "react";

export default function Page() {

    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<string>()
    // const [error, setError] = useState()

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();
    }

    return <div className="page-center">
        <div className="auth-card">
            <Logo showText={true} />
            <h1 className="auth-title h2">Вход</h1>
            <p className="auth-subtitle p2">Используйте email и пароль, чтобы войти в панель управления.</p>
            <form className="form" onSubmit={onSubmit}>
                <InputWrapper type="email" 
                span="Email" 
                placeholder="Ввидете ваш email" 
                defaultValue={email} 
                onChange={(e) => setEmail(e.target.value)} required />
                <InputWrapper 
                type='password'
                span="Пароль" 
                description="Минимум 8 символов, одна цифра, один спецсимвол."
                defaultValue={password}
                placeholder="Введите пароль"
                onChange={(e) => setPassword(e.target.value)} required />
                <button className="btn" type="submit">Войти</button>
            </form>
            <div className="auth-card__bottom p2">
                Нет аккаунта? <a href='/register'>Зарегистрироваться</a>
            </div>
        </div>
    </div>
}