import React, { useState } from "react";
function Login(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [gender, setGender] = useState("male");
    const [isLogin, setIsLogin] = useState(true);
    
    const handleLogin = () => {
        console.log("Username:", username);
        console.log("Password:", password);
        // Add your login logic here
    };
    
    const handleSignUp = () => {
        console.log("First Name:", firstName);
        console.log("Last Name:", lastName);
        console.log("Gender:", gender);
        // Add your signup logic here
    };
    
    return(
       <div>
        {isLogin ? (
            // LOGIN FORM
            <div>
                <div>
                    <h1>LOGIN PAGE</h1>
                </div>
                <div>
                    <label>Username: </label> <input value={username} 
                    onChange={(n)=> setUsername(n.target.value)} type="text"
                    placeholder="User Name" />
                </div>
                <div>
                    <label>Password: </label> <input value={password}  
                    onChange={(n)=> setPassword(n.target.value)} type="password" 
                    placeholder="Password" />
                </div>
                <div>
                    <button onClick={handleLogin}>Login</button>
                </div>
                <div>
                    <span>Don't have an account? </span>
                    <button onClick={() => setIsLogin(false)}>Sign Up</button> 
                </div>
            </div>
        ) : (
            // SIGNUP FORM
            <div>
                <h1>Create an Account</h1>
                <div>
                    <label>First Name: </label> <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Enter your First Name" />
                </div>
                <div>
                    <label>Last Name: </label> <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Enter your Last Name" />
                </div>
                <div>
                    <label> Gender:</label>
                    <select value={gender} onChange={(e) => setGender(e.target.value)}>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
                <div>
                    <button onClick={handleSignUp}>Sign Up</button>
                </div>
                <div>
                    <span>Already have an account? </span>
                    <button onClick={() => setIsLogin(true)}>Login</button>
                </div>
            </div>
        )}
    </div>
    )
}
export default Login;