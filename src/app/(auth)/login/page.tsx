'use client';
import Logo from "@/Ui/Logo/Logo";
import Input from "@/Ui/Input/Input";

import { useState } from "react";

export default function Page() {

    return <div className="page-center">
        <Logo showText={true} />
        <Input type="email" span="Email" placeholder="Ввидете ваш email" />
    </div>
}