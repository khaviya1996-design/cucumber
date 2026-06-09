module.exports = {
    default: {
        paths: ["feature/**/*.feature"],
        require: [
            "support/config.js",
            "support/hooks.js",
            "step_definitions/**/*.js"
        ]
    }
}