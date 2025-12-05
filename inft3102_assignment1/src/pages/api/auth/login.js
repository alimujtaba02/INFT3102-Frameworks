import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
    if (req.method !== 'POST'){
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }
    const { email, password } = req.body;
    const dummyUser = { email: 'admin@blog.com' , password: 'admin123' };
    if (email !== dummyUser.email || password !== dummyUser.password) {
        return res.status(401).json({ error: 'Email or password is incorrect' });
    } else {
        const token = jwt.sign(
            {email: dummyUser.email, role: 'admin'},
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )
        res.setHeader('Set-Cookie', 
        `token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`); 
        return res.status(200).json({ message: 'Login successful' });
    }  
}