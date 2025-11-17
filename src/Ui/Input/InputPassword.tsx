import './Input.scss';

import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import React, { useState } from "react";

interface IProps extends React.InputHTMLAttributes<HTMLInputElement> {
    span?: string
    error?: string
    children?: React.ReactNode | React.ReactNode[]
}

export default function InputPassword({span, error, children, ...inputAttribute}: IProps): React.JSX.Element {

    const [showPassword, setShowPassword] = useState<boolean>(false);

    return <div className="input-wrapper">
        {span && <span className="input-span">{span}</span>}
        <div className={`input-holder ${error ? "error" : ""}`}>
            <input className="input password"
                {...inputAttribute}
                type={showPassword ? 'text' : 'password'}
            />
            <button className="input__btn-show-password" onClick={() => setShowPassword(prev => !prev)}>
                {showPassword && <FaEye />}
                {!showPassword && <FaEyeSlash />}
            </button>
        </div>
        { error && <div className="input-error-message">{error}</div> }
        { children }
    </div>
}