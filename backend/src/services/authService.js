const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userRepository = require("../repositories/userRepository");

class AuthService {

    async login(email, password) {

        const user = await userRepository.findByEmail(email);

        if (!user) {
            throw new Error("Invalid email or password.");
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            throw new Error("Invalid email or password.");
        }

        if (user.status !== "ACTIVE") {
            throw new Error("User account is suspended.");
        }

        const updatedUser = await userRepository.updateLastLogin(user.id);

        const token = jwt.sign(

            {
                id: user.id,
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "24h"
            }

        );

        delete updatedUser.password;

        return {
            user: updatedUser,
            token
        };

    }

    async register(userData) {

    const existingUser = await userRepository.findByEmail(
        userData.email
    );

    if (existingUser) {
        throw new Error("Email already exists.");
    }

    const hashedPassword = await bcrypt.hash(
        userData.password,
        10
    );

    const newUser = await userRepository.create({

        firstName: userData.firstName,

        lastName: userData.lastName,

        email: userData.email,

        password: hashedPassword,

        role: userData.role,

        status: "ACTIVE"

    });

    delete newUser.password;

    return newUser;

}

}

module.exports = new AuthService();