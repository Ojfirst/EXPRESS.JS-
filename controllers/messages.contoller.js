import path from 'node:path';

function postMessages(req, res) {
	if (req.url === '/message' && req.method === 'POST') {
		req.on('data', (data) => {
			if (!data) {
				return res.status(400).json({
					error: 'No data found',
				});
			}
			const stringData = data.toString();
			// const parseData = JSON.parse(stringData);
			console.log(`This is post ${stringData}`);
		});
	}
	req.pipe(res);
}

function getMessages(req, res) {
	// Sending files
	res.sendFile(path.join(process.cwd(), 'public', 'img', 'th.jpg'));
}

export { postMessages, getMessages };
