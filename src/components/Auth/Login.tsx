'use client';
import './Auth.scss';
import Logo from "@/Ui/Logo/Logo";
import InputWrapper from '@/Ui/Input/InputWrapper';
import { instance  } from '@/lib/axios_settings';
import { LOGIN_USER } from '@/lib/api_endpoint';

import { FormEvent, useState } from "react";
import { Form, Input, ConfigProvider } from "antd";
import { Rule } from 'antd/es/form';
import type { FormProps } from "antd";
import Cookies from 'universal-cookie';


type FieldType = {
    email: string;
    password: string;
};

export default function Login() {
    const cookies = new Cookies(null, {path: '/', })
    
    const onSubmit: FormProps<FieldType>['onFinish'] = (values) => {
        instance.post(LOGIN_USER, {
            'email': values.email,
            'password': values.password
        })
        .then(response => response.data)
        .then(data => {
            console.log(data);
            
        })
    }
    
    return <div className="auth-card">
            <Logo showText={true} />
            <h1 className="auth-title h2">Вход</h1>
            <p className="auth-subtitle p2">Используйте email и пароль, чтобы войти в панель управления.</p>
            <ConfigProvider theme={{
                components: {
                    Form: {
                        itemMarginBottom: 0
                    }
                }
            }}>
                <Form name="login"
                onFinish={onSubmit}
                >
                    <InputWrapper label="Email" id="login_email">
                        <Form.Item<FieldType>
                            name="email"
                            rules={[{ required: true, message: 'Небходимо ввести email' },
                                {type: 'email', message: 'Некоекртный email'}
                            ]}>
                            <Input type="email" id="login_email" placeholder="Email" classNames={{
                                'input': 'input'
                            }} />
                        </Form.Item>
                    </InputWrapper>
                    <InputWrapper label="Пароль" labelId="login_password">
                        <Form.Item<FieldType>
                        name="password"
                        rules={[
                            {required: true, message: 'Небходимо ввести пароль'}
                        ]}>
                            <Input.Password id="login_password" />
                        </Form.Item>
                    </InputWrapper>
                    <Form.Item>
                        <button className="btn" type="submit">Войти</button>
                    </Form.Item>
                </Form>
            </ConfigProvider>
            <div className="auth-card__bottom p2">
                Нет аккаунта? <a href='/register'>Зарегистрироваться</a>
            </div>
        </div>
}