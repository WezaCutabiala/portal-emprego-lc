const userService = require("../services/userService");
const Response = require("../utils/response");
const asyncHandler = require("../utils/asyncHandler"); // Adicionado aqui!

class UserController {

    // 1. Mudança aqui: igual ao outro controller
    create = asyncHandler(async (req, res) => {

        // 2. Código limpo, sem o bloco try/catch
        const user = await userService.createUser(req.body);

        return Response.success(
            res,
            "User created successfully.",
            user,
            201
        );

    }); // 3. Fecha o asyncHandler aqui

}

module.exports = new UserController();
