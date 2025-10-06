module.exports = {
    devServer: (devServerConfig) => {
        devServerConfig.allowedHosts = ['localhost', '127.0.0.1'];
        return devServerConfig;
    },
};