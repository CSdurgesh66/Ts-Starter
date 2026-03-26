import express from 'express';

const app = express();

const PORT = 3000;

app.get('/ping', (req,res) => {
    res.send("ping pong")
})

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
})