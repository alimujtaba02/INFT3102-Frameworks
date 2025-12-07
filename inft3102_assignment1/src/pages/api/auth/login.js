import jwt from 'jsonwebtoken';

const users = [
  { email: 'admin@blog.com', password: 'admin123', role: 'admin' },
  { email: 'author@blog.com', password: 'author123', role: 'author' },
];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  const { email, password } = req.body;
  const match = users.find((u) => u.email === email && u.password === password);

  if (!match) {
    return res.status(401).json({ error: 'Email or password is incorrect' });
  }

  const token = jwt.sign({ email: match.email, role: match.role }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });

  res.setHeader(
    'Set-Cookie',
    `token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=86400`,
  );
  return res.status(200).json({ message: 'Login successful' });
}
