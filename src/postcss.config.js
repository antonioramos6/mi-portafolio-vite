const autoprefixer = require('autoprefixer');
const purgecss = require('@fullhuman/postcss-purgecss');

module.exports = {
  plugins: [
    
    process.env.NODE_ENV === 'production' && autoprefixer, 
    process.env.NODE_ENV === 'production' && purgecss({
        content: [
            './index.html', 
            
            './src//*.js', 
        ],
        safelist: ['html', 'body']
    }),
  ].filter(Boolean)
};