import React, { useState } from 'react';
import service from './service';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await service.register(username, password);
            alert("נרשמת בהצלחה! עכשיו אפשר להתחבר.");
        } catch (error) {
            alert("שגיאה בהרשמה: " + (error.response?.data || "נסה שוב"));
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ padding: "20px", borderTop: "1px solid #ccc", marginTop: "20px" }}>
            <h3>משתמש חדש? הירשם כאן</h3>
            <input type="text" placeholder="שם משתמש" value={username} onChange={e => setUsername(e.target.value)} /><br/>
            <input type="password" placeholder="סיסמה" value={password} onChange={e => setPassword(e.target.value)} /><br/>
            <button type="submit">הירשם</button>
        </form>
    );
}

export default Register;