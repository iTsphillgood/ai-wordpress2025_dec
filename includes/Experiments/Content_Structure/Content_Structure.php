<?php
/**
 * Content Structure Experiment class.
 *
 * @package WordPress\AI\Experiments\Content_Structure
 */

declare( strict_types=1 );

namespace WordPress\AI\Experiments\Content_Structure;

use WordPress\AI\Contracts\Experiment;
use WordPress\AI\Asset_Loader;

/**
 * Content Structure Agent experiment.
 */
class Content_Structure implements Experiment {
	/**
	 * Gets the experiment ID.
	 *
	 * @return string
	 */
	public function get_id(): string {
		return 'content-structure';
	}

	/**
	 * Gets the experiment label.
	 *
	 * @return string
	 */
	public function get_label(): string {
		return __( 'Content Structure Agent', 'ai' );
	}

	/**
	 * Gets the experiment description.
	 *
	 * @return string
	 */
	public function get_description(): string {
		return __( 'An agent that analyzes post content and suggests structural improvements (headings, sections), inspired by Google Codelabs.', 'ai' );
	}

	/**
	 * Checks if the experiment is enabled.
	 *
	 * @return bool
	 */
	public function is_enabled(): bool {
		return (bool) get_option( 'ai_experiment_content_structure_enabled', false );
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
			'experiments/content-structure',
			'experiments/content-structure',
			array( 'wp-plugins', 'wp-edit-post', 'wp-components', 'wp-i18n', 'wp-element' )
		);
		Asset_Loader::enqueue_style( 'experiments/content-structure', 'experiments/content-structure' );
	}
}
