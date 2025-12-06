import jwt from 'jsonwebtoken';
export function verfiyToken(req) {
    const cookieHeader = req.headers.cookie;
    if (!cookieHeader) {
        return null;
    }
    else{
        const cookies= cookieHeader.split(';').map(cookie => cookie.trim());
        try{
            const tokenCookie = cookies.find(cookie => cookie.startsWith('token='));
            if (!tokenCookie) {
                return null;
            }
            else{
                try {
                    const token = tokenCookie.split('=')[1];
                    const decoded = jwt.verify(token, process.env.JWT_SECRET);
                    return decoded;
                }
                catch {
                return null;
                }
            }
           
        }
        catch{
            return null;
        }
    }
};