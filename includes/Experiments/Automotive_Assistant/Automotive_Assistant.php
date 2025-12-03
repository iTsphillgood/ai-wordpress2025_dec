<?php
/**
 * Automotive Assistant Experiment class.
 *
 * @package WordPress\AI\Experiments\Automotive_Assistant
 */

declare( strict_types=1 );

namespace WordPress\AI\Experiments\Automotive_Assistant;

use WordPress\AI\Contracts\Experiment;
use WordPress\AI\Asset_Loader;

/**
 * Automotive Assistant experiment.
 */
class Automotive_Assistant implements Experiment {
	/**
	 * Gets the experiment ID.
	 *
	 * @return string
	 */
	public function get_id(): string {
		return 'automotive-assistant';
	}

	/**
	 * Gets the experiment label.
	 *
	 * @return string
	 */
	public function get_label(): string {
		return __( 'Automotive Assistant', 'ai' );
	}

	/**
	 * Gets the experiment description.
	 *
	 * @return string
	 */
	public function get_description(): string {
		return __( 'Helper for automotive content, specifically for Kihlströms Transport & Lastbilscenter (Iveco/Isuzu).', 'ai' );
	}

	/**
	 * Checks if the experiment is enabled.
	 *
	 * @return bool
	 */
	public function is_enabled(): bool {
		return (bool) get_option( 'ai_experiment_automotive_assistant_enabled', false );
	}

	/**
	 * Registers the experiment.
	 */
	public function register(): void {
		add_action( 'enqueue_block_editor_assets', array( $this, 'enqueue_assets' ) );
	}

	/**
	 * Enqueues the experiment assets.
	 */
	public function enqueue_assets(): void {
		Asset_Loader::enqueue_script(
			'experiments/automotive-assistant',
			'experiments/automotive-assistant',
			array( 'wp-plugins', 'wp-edit-post', 'wp-components', 'wp-i18n', 'wp-element', 'wp-data', 'wp-blocks' )
		);
		Asset_Loader::enqueue_style( 'experiments/automotive-assistant', 'experiments/automotive-assistant' );
	}
}
