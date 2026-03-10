import express from 'express';

import * as friendContrller from '../controllers/friends.contoller.js';

const friendsRouter = express.Router();

friendsRouter.post('/', friendContrller.newFriend);
friendsRouter.get('/', friendContrller.getFriends);
friendsRouter.get('/:friendId', friendContrller.getOneFriend);

export { friendsRouter };
