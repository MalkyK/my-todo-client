import React, { useState } from 'react';
import service from './service';

function Auth({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true); // מחליף בין מצב התחברות להרשמה
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await service.login(username, password);
                alert("ברוך הבא!");
                onLogin();
            } else {
                await service.register(username, password);
                alert("נרשמת בהצלחה! עכשיו אפשר להתחבר.");
                setIsLogin(true); // מעביר אותו למסך התחברות אחרי הרשמה
            }
        } catch (error) {
            alert(isLogin ? "שם משתמש או סיסמה שגויים" : "שגיאה בהרשמה: המשתמש כנראה כבר קיים");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>{isLogin ? 'התחברות' : 'הרשמה למערכת'}</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input 
                        style={styles.input} 
                        type="text" 
                        placeholder="שם משתמש" 
                        value={username}
                        onChange={e => setUsername(e.target.value)} 
                        required 
                    />
                    <input 
                        style={styles.input} 
                        type="password" 
                        placeholder="סיסמה" 
                        value={password}
                        onChange={e => setPassword(e.target.value)} 
                        required 
                    />
                    <button type="submit" style={styles.button}>
                        {isLogin ? 'התחבר' : 'צור חשבון'}
                    </button>
                </form>
                <p style={styles.toggleText}>
                    {isLogin ? 'אין לך חשבון?' : 'כבר רשום?'} 
                    <span style={styles.link} onClick={() => setIsLogin(!isLogin)}>
                        {isLogin ? ' הירשם כאן' : ' התחבר כאן'}
                    </span>
                </p>
            </div>
        </div>
    );
}

// עיצוב "נורמלי" ונקי
const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        backgroundColor: '#f5f5f5'
    },
    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        width: '350px',
        textAlign: 'center'
    },
    title: {
        marginBottom: '20px',
        color: '#333',
        fontFamily: 'Arial, sans-serif'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
    },
    input: {
        padding: '12px',
        borderRadius: '4px',
        border: '1px solid #ddd',
        fontSize: '16px'
    },
    button: {
        padding: '12px',
        borderRadius: '4px',
        border: 'none',
        backgroundColor: '#4a90e2',
        color: 'white',
        fontSize: '16px',
        cursor: 'pointer',
        fontWeight: 'bold'
    },
    toggleText: {
        marginTop: '20px',
        fontSize: '14px',
        color: '#666'
    },
    link: {
        color: '#4a90e2',
        cursor: 'pointer',
        fontWeight: 'bold'
    }
};

export default Auth;