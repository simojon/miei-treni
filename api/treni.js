module.exports = async function handler(req, res) {
    const endpoint = req.query.endpoint;
    if (!endpoint) {
        return res.status(400).json({ error: 'Endpoint mancante' });
    }

    // Usiamo HTTPS e www come fa il sito ufficiale
    const baseUrl = "https://viaggiatreno.it" + "/infomobilita/resteasy/viaggiatreno";
    const targetUrl = baseUrl + endpoint;

    try {
        const response = await fetch(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'application/json, text/plain, */*',
                'Referer': 'http://viaggiatreno.it'
            }
        });
        
        const text = await response.text();
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).send(text);
    } catch (error) {
        res.status(500).json({ error: 'Dettaglio errore: ' + error.message });
    }
};

