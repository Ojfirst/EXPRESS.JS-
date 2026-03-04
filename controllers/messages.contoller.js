function postMessages(req, res) {
	if (req.url === '/message' && req.method === 'POST') {
		req.on('data', (data) => {
			const stringData = data.toString();
			// const parseData = JSON.parse(stringData);
			console.log(`This is post ${stringData}`);
		});
	}
	req.pipe(res);
}

export { postMessages };
