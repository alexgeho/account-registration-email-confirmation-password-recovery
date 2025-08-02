import { WithId } from 'mongodb';

export type UserAccountDBType = WithId<{
    accountData: UserAccountType,
    emailConfirmation: EmailConfirmationType
}>;

export type EmailConfirmationType = {
    isConfirmed: boolean,
    confirmationCode: string,
    expirationDate: Date
    sendEmails: SendEmailType[]
};

export type UserAccountType = {
    email: string,
    userName: string,
    passwordHash: string,
    createdAt: Date
};

export type RegistrationDataType = {
    ip: string
};

export type SendEmailType = {
    sendDate: string
};
