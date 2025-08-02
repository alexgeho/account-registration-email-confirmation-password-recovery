import { Router, Request, Response } from 'express'
import { authService } from '../services/auth-service'

export const authRouter = Router({})

authRouter.post('/registration',
    async (req: Request, res: Response) => {
        const user = await authService.createUser(
            req.body.login,
            req.body.email,
            req.body.password
        )

        if (user) {
            res.status(201).send()
        } else {
            res.status(400).send({ message: "Please try again" })
        }


    }
)

authRouter.post('/login',
    async (req: Request, res: Response) => {
        const user = await authService.checkCredentials(req.body.loginOrEmail, req.body.password)
if (user) {
    const token = await jwtService.createJWT(user)
    res.status(201).send( token )
} else {
    res.status(401)
}

    }
)

authRouter.post('/confirm-email',
    async (req: Request, res: Response) => {
        const result = await authService.confirmEmail(req.body.code)

        if (result) {
            res.status(200).send()
        } else {
            res.status(400)
        }

    }
)

// authRouter.post('/resend-registration-code',
//     async (req: Request, res: Response) => {
//         const result = await authService.confirmEmail(req.body.email)
//         if (result) {
//             res.status(201).send()
//         } else {
//             res.status(400)
//         }
//     }
// )
