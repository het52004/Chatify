import { google } from "googleapis";
import { GOOGLE_OAUTH2_BASEURL } from "../utils/constants.js";
import { v4 as uuidv4 } from 'uuid';
import quertstring from "querystring";

const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_SECRET,
);

export const googleLogin = async (req, res) => {
    const scopes = [
        "https://www.googleapis.com/auth/userinfo.profile",
        "https://www.googleapis.com/auth/userinfo.email",
    ]

    const params = {
        'client_id': process.env.GOOGLE_CLIENT_ID,
        'redirect_uri': process.env.GOOGLE_REDIRECT_URI,
        'response_type': 'code',
        'scope': scopes.join(' '),
        'access_type': 'offline',
        'prompt': 'consent',
        'include_granted_scopes': 'true',
        'state': uuidv4().toString(),
    }

    const url = `${GOOGLE_OAUTH2_BASEURL}?${quertstring.stringify(params)}`;
    const authToken = params.state
    const option = { httpOnly: true, secure: process.env.NODE_ENV === "development", expires: new Date(Date.now() + (1000 * 60 * 2)) }
    res.cookie("auth_token", authToken, option)
    res.status(200).redirect(url)
}

export const googleCallback = async (req, res) => {
    const code = req.query.code;

    try {
        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);

        const oauth2 = google.oauth2({ version: "v2", auth: oauth2Client });
        const { data } = await oauth2.userinfo.get();

        const payload = {
            email: data.email,
            name: data.name,
            picture: data.picture,
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.cookie("token", token, { httpOnly: true, secure: false });

        res.json({ message: "Login successful", token, user: payload });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Authentication failed" });
    }
}
