import { Router, type Request, type Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UsersRepository } from '../users/users.repository.js';
import { JWT_SECRET } from '../../config.js';

const router = Router();
const usersRepository = new UsersRepository();

router.post('/register', async (req: Request, res: Response) => {
    try {
        const { name, email, password, role } = req.body
        if (!name || !email || !password || !role) return res.status(400).json({ 'message': "User invalido" })

        const exist = await usersRepository.getByEmail(email)
        if (exist) return res.status(409).json({ 'message': "Email já registado" })

        const hash = await bcrypt.hash(password, 10)
        await usersRepository.create({
            name: name,
            email: email,
            passwordHash: hash,
            role: role
        })

        return res.status(201).json({ 'message': "Criado com sucesso" })
    } catch (error) {
        return res.status(500).json({ message: "Erro interno do servidor" });
    }
})

router.post('/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body

        const exist = await usersRepository.getByEmail(email)

        if (!exist) {
            return res.status(401).json({ 'message': `Não existe utilizador associado ao email: ${email}` })
        }

        const isMatch = await bcrypt.compare(password, exist.passwordHash)
        if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });
        const payload = { id: exist.id, email: exist.email, role: exist.role };
        const token = await jwt.sign(payload, JWT_SECRET, { expiresIn: "15m" })
        return res.status(200).json({
            token,
            user: {
                id: exist.id,
                name: exist.name,
                email: exist.email,
                role: exist.role,
            },
        });
    } catch (error) {
        return res.status(500).json({ message: "Erro interno do servior" });
    }
})

export default router;