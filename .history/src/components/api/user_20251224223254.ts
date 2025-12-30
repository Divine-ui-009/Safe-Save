import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'users.json');

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return res.status(200).json(users);
  }

  if (req.method === 'POST') {
    const newUser = req.body;

    if (!newUser.email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const users = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    // check for duplicate email
    const emailExists = users.some((user: any) => user.email === newUser.email);
    if (emailExists) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    users.push(newUser);
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    return res.status(201).json(newUser);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
