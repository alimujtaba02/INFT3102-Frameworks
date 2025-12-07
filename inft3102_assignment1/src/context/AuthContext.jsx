import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext({
    user: null,
    loading: true,
    login: async () => ({ success: false, error: "Auth not initialized" }),
    logout: async () => {},
});

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch the current user on mount
    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch('/api/auth/me');
                const data = await res.json();
                if (res.ok) setUser(data.user);
                else setUser(null);
            } catch (err) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, []);

    // Login function
    async function login(email, password) {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setUser(null);
                return { success: false, error: data.error };
            }

            // Fetch user after successful login
            const meRes = await fetch('/api/auth/me');
            const meData = await meRes.json();

            if (meRes.ok && meData.user) {
                setUser(meData.user);
                // redirect after login
                if (typeof window !== 'undefined') {
                    window.location.href = '/';
                }
                return { success: true };
            } else {
                setUser(null);
                return { success: false, error: "Failed to load user data" };
            }

        } catch (err) {
            setUser(null);
            return { success: false, error: "Something went wrong" };
        }
    }

    // Logout function
    async function logout() {
        try {
            const res = await fetch('/api/auth/logout', { method: 'POST' });
            if (res.ok) {
                setUser(null);
                if (typeof window !== 'undefined') {
                    window.location.href = '/';
                }
            } else {
                console.error('Failed to logout');
            }
        } catch (err) {
            console.error('Failed to logout', err);
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// Hook to use Auth context
export function UseAuth() {
    return useContext(AuthContext) || {
        user: null,
        loading: true,
        login: async () => ({ success: false, error: "Auth not initialized" }),
        logout: async () => {},
    };
}

export default AuthProvider;
