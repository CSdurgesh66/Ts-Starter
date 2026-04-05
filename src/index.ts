import express from 'express';
import { serverConfig } from './config/serverConfig.js';

import v1ApiRouter from './routes/v1/index.js'
import { attachCorrelationId } from './middlewares/correlation.middleware.js';
// import UserSchema from './validators/index.js';

const app = express();

const PORT = serverConfig.PORT;

app.use(express.json());


app.use(attachCorrelationId);

app.use('/api',v1ApiRouter);


app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
})


// const userData = {
//     username:"durgesh",
//     age:22,
//     email:"durgesh@gmail.com",
    
// }

// const result = UserSchema.safeParse(userData);

// console.log( "this is zod data -> ", result);


// app.get('/ping', (req,res) => {
//     res.send("ping pong")
// })