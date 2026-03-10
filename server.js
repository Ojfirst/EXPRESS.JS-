import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

import { friendsRouter } from './routes/friends.router.js';
import { messageRouter } from './routes/messages.router.js';

//find file path
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

// set view engine, views directory and handlebars configuration
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// The exposes the public directory to the client
app.use(express.static(path.join(__dirname, 'public')));

const PORT = 8080;

app.get('/hbs', (req, res) => {
	res.render('index', {
		title: 'handlebars example',
		caption: 'The Hate You Gave',
		imgSrc: 'img/th.jpg',
		message: 'Hello, Handlebars is working perfectly!',
	});
});

// middleware
app.use((req, res, next) => {
	const startTime = Date.now();
	next();
	const diff = Date.now() - startTime;
	console.log(
		`method: ${req.method} ${req.baseUrl}${req.url} Time-difference ${+diff}ms`
	);
});

app.use('/site', express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.use('/friends', friendsRouter);
app.use('/message', messageRouter);

app.listen(PORT, () => {
	console.log(`Server is running on port:${PORT}...`);
});
