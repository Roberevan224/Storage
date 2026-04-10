// This is your Node.js Backend (server.js)
const express = require('express');
const crypto = require('crypto');
const app = express();
app.use(express.json());

// Your private key for recovery (Keep this SECRET!)
const ADMIN_PRIVATE_KEY = `-----BEGIN RSA PRIVATE KEY-----
...Your Secret Key Here...
-----END RSA PRIVATE KEY-----`;

app.post('/api/recover', (req, res) => {
    const { clientId, encryptedData } = req.body;
    
    try {
        // Use Node's crypto library to decrypt the client's storage key
        const decryptedKey = crypto.privateDecrypt(
            { key: ADMIN_PRIVATE_KEY, oaepHash: 'sha256' },
            Buffer.from(encryptedData, 'base64')
        );
        
        // Send the raw key back so the app can reset the passcode
        res.json({ success: true, storageKey: decryptedKey.toString('base64') });
    } catch (error) {
        res.status(500).json({ success: false, message: "Decryption failed." });
    }
});

app.listen(3000, () => console.log('Admin Recovery Server running on port 3000'));
