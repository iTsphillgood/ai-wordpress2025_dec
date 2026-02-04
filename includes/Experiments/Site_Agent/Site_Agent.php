<?php
/**
 * Site Agent experiment.
 *
 * @package WordPress\AI\Experiments\Site_Agent
 */

declare( strict_types=1 );

namespace WordPress\AI\Experiments\Site_Agent;

use WordPress\AI\Abstracts\Abstract_Experiment;

/**
 * Autonomous Site Agent experiment.
 *
 * @since 0.1.0
 */
class Site_Agent extends Abstract_Experiment {
	/**
	 * Task Manager instance.
	 *
	 * @var Task_Manager
	 */
	private Task_Manager $task_manager;

	/**
	 * {@inheritDoc}
	 *
	 * @since 0.1.0
	 */
	protected function load_experiment_metadata(): array {
		return array(
			'id'          => 'site-agent',
			'label'       => __( 'Site Agent', 'ai' ),
			'description' => __( 'An autonomous agent to assist with site management tasks, reminders, and active suggestions.', 'ai' ),
		);
	}

	/**
	 * {@inheritDoc}
	 *
	 * @since 0.1.0
	 */
	public function register(): void {
		$this->task_manager = new Task_Manager();
		add_action( 'init', array( $this->task_manager, 'register_post_type' ) );

		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_assets' ) );
		add_action( 'admin_footer', array( $this, 'render_root_element' ) );
	}

	/**
	 * Enqueues the Site Agent assets.
	 *
	 * @since 0.1.0
	 */
	public function enqueue_assets(): void {
		$asset_file = plugin_dir_path( __FILE__ ) . '../../../build/experiments/site-agent/index.asset.php';

		if ( ! file_exists( $asset_file ) ) {
			return;
		}

		$asset = require $asset_file;

		wp_enqueue_script(
			'ai-site-agent',
			plugin_dir_url( __FILE__ ) . '../../../build/experiments/site-agent/index.js',
			$asset['dependencies'],
			$asset['version'],
			true
		);

		wp_enqueue_style(
			'ai-site-agent',
			plugin_dir_url( __FILE__ ) . '../../../build/experiments/site-agent/index.css',
			array( 'wp-components' ),
			$asset['version']
		);
	}

	/**
	 * Renders the React root element in the admin footer.
	 *
	 * @since 0.1.0
	 */
	public function render_root_element(): void {
		echo '<div id="ai-site-agent-root"></div>';
	}
}
