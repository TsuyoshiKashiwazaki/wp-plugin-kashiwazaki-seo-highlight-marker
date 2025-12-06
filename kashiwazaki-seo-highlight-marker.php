<?php
/**
 * Plugin Name: Kashiwazaki SEO Highlight Marker
 * Plugin URI: https://www.tsuyoshikashiwazaki.jp
 * Description: ブロックエディタのリッチテキストにマーカー機能を追加し、テキストの下半分に蛍光ペン風のハイライトを適用できるようにします。
 * Version: 1.0.0
 * Author: 柏崎剛 (Tsuyoshi Kashiwazaki)
 * Author URI: https://www.tsuyoshikashiwazaki.jp/profile/
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: kashiwazaki-seo-highlight-marker
 * Domain Path: /languages
 * Requires at least: 6.0
 * Requires PHP: 7.4
 *
 * @package Kashiwazaki_SEO_Highlight_Marker
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Plugin constants.
 */
define( 'KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_VERSION', '1.0.0' );
define( 'KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * Main plugin class.
 */
class Kashiwazaki_SEO_Highlight_Marker {

	/**
	 * Singleton instance.
	 *
	 * @var Kashiwazaki_SEO_Highlight_Marker
	 */
	private static $instance = null;

	/**
	 * Get singleton instance.
	 *
	 * @return Kashiwazaki_SEO_Highlight_Marker
	 */
	public static function get_instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Constructor.
	 */
	private function __construct() {
		add_action( 'init', array( $this, 'register_block_assets' ) );
		add_action( 'enqueue_block_assets', array( $this, 'enqueue_frontend_styles' ) );
	}

	/**
	 * Register block editor assets.
	 */
	public function register_block_assets() {
		$asset_file = KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_DIR . 'build/index.asset.php';

		if ( ! file_exists( $asset_file ) ) {
			return;
		}

		$asset = require $asset_file;

		wp_register_script(
			'kashiwazaki-seo-highlight-marker-editor',
			KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_URL . 'build/index.js',
			$asset['dependencies'],
			$asset['version'],
			true
		);

		wp_register_style(
			'kashiwazaki-seo-highlight-marker-editor',
			KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_URL . 'build/index.css',
			array(),
			$asset['version']
		);

		wp_register_style(
			'kashiwazaki-seo-highlight-marker-style',
			KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_URL . 'build/style-index.css',
			array(),
			$asset['version']
		);

		// Enqueue for block editor.
		add_action(
			'enqueue_block_editor_assets',
			function () {
				wp_enqueue_script( 'kashiwazaki-seo-highlight-marker-editor' );
				wp_enqueue_style( 'kashiwazaki-seo-highlight-marker-editor' );
				wp_enqueue_style( 'kashiwazaki-seo-highlight-marker-style' );
			}
		);
	}

	/**
	 * Enqueue frontend styles.
	 */
	public function enqueue_frontend_styles() {
		if ( is_admin() ) {
			return;
		}

		$asset_file = KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_DIR . 'build/index.asset.php';

		if ( ! file_exists( $asset_file ) ) {
			return;
		}

		$asset = require $asset_file;

		wp_enqueue_style(
			'kashiwazaki-seo-highlight-marker-style',
			KASHIWAZAKI_SEO_HIGHLIGHT_MARKER_PLUGIN_URL . 'build/style-index.css',
			array(),
			$asset['version']
		);
	}
}

// Initialize plugin.
Kashiwazaki_SEO_Highlight_Marker::get_instance();
