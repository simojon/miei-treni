module.exports = async function handler(req, res) {
    const endpoint = req.query.endpoint;
    const mode = req.query.mode || 'mobile';

    if (!endpoint) {
        return res.status(400).json({ error: 'Endpoint mancante' });
    }

    const dominio = "http://" + "www." + "viaggiatreno.it";
    const percorso = mode === 'web'
        ? "/infomobilita/resteasy/viaggiatreno"
        : "/infomobilitamobile/resteasy/viaggiatreno";

    const targetUrl = dominio + percorso + endpoint;

    try {
        const response = await fetch(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept': 'application/json, text/plain, */*'
            }
        });
        
        const text = await response.text();
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).send(text);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

