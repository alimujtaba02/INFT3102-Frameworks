export default async function handler(req, res) {
    if (req.method !== 'POST'){
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }
    res.setHeader('Set-Cookie', 
    `token=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`); 
    return res.status(200).json({ message: 'Logout successful' });
}