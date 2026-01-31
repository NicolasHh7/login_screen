'use client'
import Image from "next/image";
import {Login} from "./components/login/login"
function App() {
  return(
    <div className="App ">
      <Image
        src="/bg.jpg"
        alt="Background"
        layout="fill"
        objectFit="cover"
        quality={100}
      />
      <Login/>
    </div>
  )
}
export default App;