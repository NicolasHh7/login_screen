'use client'
import { FaUser, FaLock } from 'react-icons/fa'
import { useState } from "react"

export const Login = () => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = (event: any) => {
        event.preventDefault();
        alert("Enviando os dados: " + username + " | " + password)
    }

    return (
        <div className="w-[450px] bg-white/15 backdrop-blur-md p-10 rounded-sm border border-white/20 text-white">
            <form onSubmit={handleSubmit}>
                <h1 className="text-center text-3xl font-semibold mb-6">LOGIN</h1>

                {/* EMAIL */}
                <div className="relative w-full h-12 my-6">
                    <input 
                        type="email"
                        placeholder="site@gmail.com"
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className="w-full h-full bg-transparent outline-none border-2 border-white/20 rounded-full px-5 pr-12 placeholder-white/70"
                    />
                    <FaUser className="absolute right-5 top-1/2 -translate-y-1/2 text-white text-lg"/>
                </div>                                     

                {/* SENHA */}
                <div className="relative w-full h-12 my-6">
                    <input 
                        type="password"
                        placeholder="Sua senha"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full h-full bg-transparent outline-none border-2 border-white/20 rounded-full px-5 pr-12 placeholder-white/70"
                    />
                    <FaLock className="absolute right-5 top-1/2 -translate-y-1/2 text-white text-lg"/>
                </div>

                <div className="flex justify-between text-sm my-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="accent-white" />
                        Lembre de mim
                    </label>
                    <a href="#" className="hover:underline">Esqueceu a senha?</a>
                </div>

                <button 
                    type='submit'
                    className="w-full h-12 bg-white text-black text-base font-semibold rounded-full shadow-md hover:bg-gray-200 transition"
                >
                    Enviar
                </button>

                <div className="text-sm text-center mt-5">
                    <p>Não tem conta? <a href="#" className="font-semibold hover:underline">Registrar</a></p>
                </div>
            </form>
        </div>
    )
}
