const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

// The plugin loads build/<name>.js, .css and .asset.php (includes/assets.php).
module.exports = {
	...defaultConfig,
	entry: {
		admin: path.resolve( process.cwd(), 'src/js', 'admin.js' ),
		'classic-editor': path.resolve(
			process.cwd(),
			'src/js',
			'classic-editor.js'
		),
		gutenberg: path.resolve( process.cwd(), 'src/js', 'gutenberg.js' ),
	},
};
