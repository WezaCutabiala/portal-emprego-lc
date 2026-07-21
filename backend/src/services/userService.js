const bcrypt = require("bcrypt");
const userRepository = require("../repositories/userRepository");

class UserService {

    async createUser(userData) {

        const existingUser = await userRepository.findByEmail(userData.email);

        if (existingUser) {
            throw new Error("Email already registered.");
        }

        const hashedPassword = await bcrypt.hash(userData.password, 10);

        userData.password = hashedPassword;

        const user = await userRepository.create(userData);

delete user.password;

return user;

    }

}

module.exports = new UserService();