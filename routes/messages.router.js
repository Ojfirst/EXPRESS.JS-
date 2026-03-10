import express from 'express';

import * as messageContrller from '../controllers/messages.contoller.js';

const messageRouter = express.Router();

messageRouter.use((req, res, next) => {
	console.log('IP address', req.ip);
	next();
});

messageRouter.post('/', messageContrller.postMessages);
messageRouter.get('/', messageContrller.getMessages);

export { messageRouter };
