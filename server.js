import express from 'express';
import * as messageContrller from './controllers/messages.contoller.js';
import * as friendContrller from './controllers/friends.contoller.js';

const app = express();

const PORT = 8080;

app.use((req, res, next) => {
	const startTime = Date.now();
	next();
	const diff = Date.now() - startTime;
	console.log(
		`method: ${req.method}/n  URL: ${req.url} Time-difference ${+diff}ms`
	);
});

app.use(express.json());

app.post('/friends', friendContrller.newFriend);
app.get('/friends', friendContrller.getFriends);
app.get('/friends/:friendId', friendContrller.getOneFriend);

app.post('/message', messageContrller.postMessages);

app.listen(PORT, () => {
	console.log(`Server is running on port:${PORT}...`);
});
