import './Input.scss';
import Input from "./Input"
import InputPassword from "./InputPassword"
import React from 'react';

interface IProps extends React.InputHTMLAttributes<HTMLInputElement> {
    type: 'tel' | 'number' | 'text' | 'date' | 'email' | 'datetime' | 'datetime-local' | 'time' | 'password'
    span?: string
    error?: string
    description?: string
    children?: React.ReactNode
}

export default function InputWrapper({type, span, error, children, description, ...inputAttribute}: IProps): React.JSX.Element {
    return <div className="input-wrapper">
        {span && <p className="input-span p1">{span}</p>}
        {type == 'password'  && <InputPassword error={Boolean(error)} {...inputAttribute} />}
        {type != 'password' && <Input type={type} error={Boolean(error)} {...inputAttribute} />}
        { description && <p className='input-description p3'>{description}</p> }
        { error && <div className="input-error-message">{error}</div> }
        { children }
    </div>
}