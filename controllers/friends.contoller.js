import { friends as friendsModel } from '../models/friends.model.js';

function newFriend(req, res) {
	if (!req.body.name) {
		return res.status(400).json({
			error: 'friend name is missing',
		});
	}
	const newFriend = {
		id: friendsModel.length,
		name: req.body.name,
	};
	friendsModel.push(newFriend);
	res.json(newFriend);
}

function getFriends(req, res) {
	res.json(friendsModel);
}

function getOneFriend(req, res) {
	const friendId = +req.params.friendId;
	const friend = friendsModel[friendId];
	if (friend) {
		res.send(friend);
		console.log(friend);
	} else {
		res.status(404).json({
			error: 'friend not found',
		});
	}
}

export { newFriend, getFriends, getOneFriend };
