const path = require('path');

module.exports = {
    mode: 'production',
    entry: './src/index.ejs',
    output: {
        path: path.resolve(__dirname, 'src', 'assets', 'js'),
        filename: 'bundle.js'
    },
    module: {
        rules: [{
            exclude: /node_modules/,
            test: /\.js$/,
            use: {
                loader: 'babel-loader',
                options: {
                    presets: ['@babel/preset-env'],
                    sourceType: 'unambiguous'
                    
                }
            }
        }, {
            test: /\.css$/,
            use: ['style-loader', 'css-loader'],
        }]
    },
    devtool: 'source-map'
};