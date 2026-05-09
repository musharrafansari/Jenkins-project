
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.json({
        message: 'Jenkins CI/CD Working'
    });
});

const PORT = 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on ${PORT}`);
    });
}

module.exports = app;