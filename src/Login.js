import React, { useState } from 'react';
import service from './service';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await service.login(username, password);
            alert("מחובר בהצלחה!");
            onLogin(); // פונקציה שתגיד לאפליקציה לרענן את רשימת המשימות
        } catch (error) {
            alert("שם משתמש או סיסמה שגויים");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ padding: "20px", textAlign: "center" }}>
            <h2>התחברות למערכת</h2>
            <input type="text" placeholder="שם משתמש" onChange={e => setUsername(e.target.value)} /><br/>
            <input type="password" placeholder="סיסמה" onChange={e => setPassword(e.target.value)} /><br/>
            <button type="submit">התחבר</button>
        </form>
    );
}

export default Login;