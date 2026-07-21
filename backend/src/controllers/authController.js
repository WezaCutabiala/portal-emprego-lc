const authService = require("../services/authService");
const Response = require("../utils/response");
const asyncHandler = require("../utils/asyncHandler"); // Garante que está importado

class AuthController {

    // 1. Mudança aqui: transformamos o método num atributo que recebe o asyncHandler
    login = asyncHandler(async (req, res) => {

        // 2. O conteúdo do teu antigo 'try' fica aqui direto, sem o try/catch
        const { email, password } = req.body;

        const data = await authService.login(
            email,
            password
        );

        return Response.success(
            res,
            "Login successful.",
            data
        );

    }); // 3. Fecha o asyncHandler aqui

register = asyncHandler(async (req, res) => {

    const {
    firstName,
    lastName,
    email,
    password
} = req.body;

const allowedRoles = ["CANDIDATE", "EMPLOYER", "ADMIN"];

const role = allowedRoles.includes(req.body.role)
    ? req.body.role
    : "CANDIDATE";

    const user = await authService.register({

        firstName,

        lastName,

        email,

        password,

        role

    });

    return Response.success(

        res,

        "User registered successfully.",

        user

    );

});

}

module.exports = new AuthController();
