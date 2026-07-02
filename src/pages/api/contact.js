import connectToDatabase from '../../../lib/mongodb';
import Message from '../../../models/Message';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const connection = await connectToDatabase();

    if (connection) {
      const newMessage = await Message.create({ name, email, message });
      return res.status(201).json({ success: true, message: 'Message saved', data: newMessage });
    }

    return res.status(201).json({ success: true, message: 'Message received. Add MONGODB_URI to persist it.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Unable to save message' });
  }
}
