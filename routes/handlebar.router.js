import express from 'express';

const hbsRouter = express.Router();

hbsRouter.get('/', (req, res) => {
	res.render('index', {
		title: 'handlebars example',
		caption: 'The Hate You Gave',
		imgSrc: 'img/th.jpg',
		message: 'Hello, Handlebars is working perfectly!',
	});
});

export { hbsRouter };
