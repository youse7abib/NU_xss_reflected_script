const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

const flag = process.env.FLAG;

const commonStyle = `
<style>
    body { background: #0f172a; color: #f8fafc; font-family: sans-serif; margin: 0; padding: 0; display: flex; flex-direction: column; min-height: 100vh; }
    .content { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px; }
    .container { background: #1e293b; padding: 30px; border-radius: 12px; box-shadow: 0px 4px 15px rgba(0,0,0,0.4); width: 500px; text-align: center; }
    h1 { color: #38bdf8; margin-top: 0; font-size: 24px; }
    form { display: flex; gap: 10px; margin-top: 20px; }
    input[type="text"] { flex: 1; padding: 12px; border: none; border-radius: 8px; background: #334155; color: #fff; outline: none; font-size: 14px; }
    input[type="submit"] { background: #38bdf8; color: #0f172a; font-weight: bold; padding: 12px 20px; border: none; border-radius: 8px; cursor: pointer; }
    input[type="submit"]:hover { background: #0ea5e9; }
    .result { margin-top: 20px; padding: 15px; background: #0f172a; border-radius: 8px; border-left: 4px solid #38bdf8; text-align: left; word-break: break-all; }
</style>
`;

app.get("/", (req, res) => {
    const query = req.query.query || "";
    
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>Legacy Search System</title>
        ${commonStyle}
    </head>
    <body>
        <div class="content">
            <div class="container">
                <h1>Legacy Search Engine</h1>
                <form method="GET" action="/">
                    <input type="text" name="query" placeholder="Type your search query..." value="${query.replace(/"/g, '&quot;')}">
                    <input type="submit" value="Search">
                </form>
                
                ${query ? `<div class="result">Search results for: <span id="search-term"></span></div>` : ''}
            </div>
        </div>

        <script>

            const _alert = window.alert;
            window.alert = function(msg) {
                _alert("XSS Success! Flag: " + "${flag}");
            };

         
            const rawQuery = ${JSON.stringify(query)};
            if (rawQuery) {
                document.getElementById('search-term').innerText = rawQuery;
                

                if (rawQuery.includes('<script>') && rawQuery.includes('</script>')) {
                    const cleanCode = rawQuery.replace('<script>', '').replace('</script>', '');
                    try {
                        eval(cleanCode); 
                    } catch(e) {}
                }
            }
        </script>
    </body>
    </html>
    `);
});

app.listen(port, () => {
    console.log(`Reflected XSS V2 running on port ${port}`);
});
