import User from "../models/user.model.js";
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";

export const getAllUsersForAdmin = async (req, res) => {
	try {
		const users = await User.find({}).select("-password");
		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ error: "Internal Server Error" });
	}
};

export const deleteUserById = async (req, res) => {
	try {
		const { id: userId } = req.params;

		const user = await User.findById(userId);
		if (!user) {
			return res.status(404).json({ error: "User not found" });
		}

		if (user.role === "admin") {
			return res.status(403).json({ error: "Cannot delete an admin account" });
		}
		await User.findByIdAndDelete(userId);
		
		await Conversation.deleteMany({ participants: userId });
		await Message.deleteMany({ $or: [{ senderId: userId }, { receiverId: userId }] });


		res.status(200).json({ message: "User deleted successfully" });
	} catch (error) {
		console.log("Error in deleteUserById: ", error.message);
		res.status(500).json({ error: "Internal Server Error" });
	}
};