import {useState} from "react"
import { AuthContext } from "./AuthContext"

export const AuthProvider = ({children}) =>{
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)

    return (
       <AuthContext.provider value={user, setUser, loading, setLoading}>
        {children}
       </AuthContext.provider>
    )
}