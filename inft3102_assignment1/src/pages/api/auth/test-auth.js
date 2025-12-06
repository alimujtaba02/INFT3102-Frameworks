import { verifyToken } from '../../../lib/auth';

export default function handler(req, res) {
    const user = verifyToken(req);
    return res.status(200).json({ user });
}