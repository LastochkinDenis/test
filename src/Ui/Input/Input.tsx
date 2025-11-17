import React, { useEffect, useRef, useState } from "react";

import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

interface IProps extends React.InputHTMLAttributes<HTMLInputElement> {
    span?: string
    error?: string
    childens?: React.ReactNode | React.ReactNode[]
}

export default function Input(props: IProps): React.JSX.Element {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const refInput = useRef<HTMLInputElement>(null);
    const [typeInput, setTypeInput] = useState<string>(props.type ?? '');

    useEffect(() => {
        console.log(typeInput, showPassword);
    }, [showPassword, typeInput])

    return <div className="input-wrapper">
        {props.span && <span className="input-span">{props.span}</span>}
        <div className={`input-holder ${props.error ? "error" : ""}`}>
            <input className="input"
                ref={refInput}
                type={typeInput}
                { ...props }
            />
            {
                props.type == 'password' &&
                <button className="input__btn-password" onClick={() => {
                    setTypeInput(prev => {return prev == 'text' ? 'password' : 'text'});
                    setShowPassword(prev => !prev)
                }}>
                    { showPassword && <FaEye /> }
                    { !showPassword && <FaEyeSlash /> }
                </button>
            }
        </div>
        { props.error && <div className="input-error-message">{props.error}</div> }
        { props.childens }
    </div>
}