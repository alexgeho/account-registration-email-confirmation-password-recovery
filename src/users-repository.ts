

export const usersRepository = {

    async getAllUsers(): Promise<UserAccountDBType[]> {
        return usersAccountsCollection
            .find()
            .sort('createdAt', -1)
            .toArray();
    },

    async createUser(user: UserAccountDBType): Promise<UserAccountDBType> {
        const result = await usersAccountsCollection.insertOne(user);
        return user;
    },

    async findUserById(id: ObjectId): Promise<UserAccountDBType | null> {
        let product = await usersAccountsCollection.findOne({ _id: id });
        if (product) {
            return product;
        } else {
            return null;
        }
    },

    async findByLoginOrEmail(LoginOrEmail: string) {
        const user = await usersAccountsCollection.findOne({
            $or: [
                { "accountData.email": LoginOrEmail },
                { "accountData.userName": LoginOrEmail }
            ]
        });
        return user;
    },

    async findUserByConfirmationCode(emailConfirmationCode: string) {
        const user = await usersAccountsCollection.findOne(

                { "emailConfirmation.confirmationCode": emailConfirmationCode }

        );
        return user;
    },


    async updateConfirmation(_id: ObjectId) {
        let result = await usersAccountsCollection
            .updateOne({ _id }, { $set: { "emailConfirmation.isConfirmed": true } }
        );
        return result.modifiedCount === 1;
    }
};
