const ratelimit = require("express-rate-limit");

const limiter = ratelimit({
    windowMs: 1 * 60 * 1000,
    limit: 30,
    message: {
        success: false,
        message: "Too many requests so try after some time"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
    validate:{
        forwardedHeader: false
    }
});

module.exports = limiter;