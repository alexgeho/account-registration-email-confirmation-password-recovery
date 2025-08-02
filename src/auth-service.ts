import { usersRepository } from '../repositories/users-repository'
import { UserAccountDBType } from '../repositories/types'
import { ObjectId } from 'mongodb'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { settings } from '../settings'
import { usersService } from './users-service'
import { v4 as uuidv4 } from 'uuid'
import add from 'date-fns/add'
import { emailsManager } from '../managers/emails-manager'



export const authService = {

    async createUser(login: string, email: string, password: string)
        : Promise<UserAccountDBType | null> {
        const passwordHash = await this._generateHash(password)
        const user: UserAccountDBType = {
        _id: new ObjectId(),
            accountData: {
            userName:
            login,
            email,
                passwordHash,
                createdAt: new Date(),
            },
            emailConfirmation: {
            confirmationCode: uuidv4(),
                expirationDate: add(new Date(), {
                    hours: 1,
                minutes: 3
                }),
                isConfirmed: false,
            }
                }
        const createResult = await usersRepository.createUser(user)

        try {
            await emailsManager.sendEmailConfirmationMessage(user)

        } catch (error) {
            console.log(error)
            await usersRepository.deleteUser(user._id)
            return null;
        }

        return createResult
    },

    async checkCredentials(loginOrEmail: string, password: string) {
        const user = await usersRepository.findByLoginOrEmail(loginOrEmail)
        if (!user) return null
        if (!user.emailConfirmation.isConfirmed) {
            return {errorMessage: "Email is not confirmed"}
        }
    },

    async _generateHash(password: string) {
        // ...
    },

    async _isPasswordCorrect(password: string, hash: string) {
        // ...
    },

    async checkAndFindUserByToken(token: string) {
        // ...
    },

    async confirmEmail(code: string): Promise<boolean> {
       let user = await usersRepository.findUserByConfirmationCode(code)

        if (!user) return false
        if (user.emailConfirmation.isConfirmed) return false;
        if (user.emailConfirmation.confirmationCode !== code) return false;
        if (user.emailConfirmation.expirationDate < new Date()) return false;

            let result = await usersRepository.updateConfirmation(user._id)
            return result

    }
}
