import './Input.scss';

import React from "react";

interface IProps extends React.InputHTMLAttributes<HTMLInputElement> {
    span?: string
    error?: string
    children?: React.ReactNode | React.ReactNode[]
    type: 'tel' | 'number' | 'text' | 'date' | 'email' | 'datetime' | 'datetime-local' | 'time'
}

export default function Input({span, error, type, children, ...inputAttribute}: IProps): React.JSX.Element {
    return <div className="input-wrapper">
        {span && <span className="input-span p1">{span}</span>}
        <div className={`input-holder ${error ? "error" : ""}`}>
            <input className="input"
                {...inputAttribute}
                type={type}
            />
        </div>
        { error && <div className="input-error-message">{error}</div> }
        { children }
    </div>
}