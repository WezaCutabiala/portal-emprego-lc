const Response = require("../utils/response");

function errorMiddleware(err, req, res, next) {

    console.error(err);

    return Response.error(

        res,

        err.message || "Internal server error.",

        err.statusCode || 500

    );

}

module.exports = errorMiddleware;