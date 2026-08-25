const url = require('url')
const path = require('path');

/* We parse a request to have a method and url and 
we parse the body of a url to have info on url */

/* parseBody recupere les infos les donnees envoyer avec PUT et Post qui on un corps, 
parseRequest recupere la methode et url */

function SendJSON(res, status, payload) {
    res.writeHead(status, { "Content-Type": "application/json" })
    res.end(JSON.stringify(payload))
}

function parseRequest(req) {
    const reqUrl = req.url; // on recupere l'url de la requete
    const parseUrl = url.parse(reqUrl, true) // on force le parsing de l'url

    const obj = {
        method: req.method,
        pathname: parseUrl.pathname,
        query: parseUrl.query,
        params: {}
    }
    return obj
}

function ParseBody(req) {
    return new Promise((resolve, reject) => {
        let data = "";
        req.on("data", chunk => data += chunk);
        req.on("end", () => {
            try {
                resolve(data ? JSON.parse(data) : {});
            }
            catch (error) {
                reject(error);
            }
        })
        req.on("error", reject)
    })
}


function matchRoute(pathname, pattern) {
    const pathnameSeg = pathname.split('/').filter(Boolean)
    const patternSeg = pattern.split('/').filter(Boolean)

    if (pathnameSeg.length !== patternSeg.length) return null
    const params = {}
    for (let i = 0; i < patternSeg.length; i++) {
        if (patternSeg[i].startsWith(":")) {
            params[patternSeg[i].slice(1)] = pathnameSeg[i]
        } else if (patternSeg[i] !== pathnameSeg[i]) {
            return null
        }
    }
    return params;

}

module.exports = { parseRequest, ParseBody, matchRoute , SendJSON }