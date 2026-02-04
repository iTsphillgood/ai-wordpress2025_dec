<?php
/**
 * Task Manager for Site Agent.
 *
 * @package WordPress\AI\Experiments\Site_Agent
 */

declare( strict_types=1 );

namespace WordPress\AI\Experiments\Site_Agent;

/**
 * Manages the "Memory" and "Tasks" for the Site Agent using a Custom Post Type.
 *
 * @since 0.1.0
 */
class Task_Manager {
	/**
	 * Post type slug.
	 */
	const POST_TYPE = 'ai_agent_task';

	/**
	 * Registers the Task post type.
	 *
	 * @since 0.1.0
	 */
	public function register_post_type(): void {
		register_post_type(
			self::POST_TYPE,
			array(
				'labels'              => array(
					'name'          => __( 'Agent Tasks', 'ai' ),
					'singular_name' => __( 'Agent Task', 'ai' ),
				),
				'public'              => false,
				'show_ui'             => false, // Hidden from menu
				'show_in_rest'        => true,  // Available in REST
				'exclude_from_search' => true,
				'supports'            => array( 'title', 'editor', 'custom-fields' ),
				'rewrite'             => false,
			)
		);

		register_post_meta(
			self::POST_TYPE,
			'ai_task_status',
			array(
				'show_in_rest'  => true,
				'single'        => true,
				'type'          => 'string',
				'default'       => 'pending',
				'auth_callback' => function () {
					return current_user_can( 'edit_posts' );
				},
			)
		);
	}

	/**
	 * Adds a new task.
	 *
	 * @since 0.1.0
	 *
	 * @param string        Task title.
	 * @param string  Task description (content).
	 * @param string       Task status (pending, in-progress, completed).
	 * @return int|\WP_Error The task ID or error.
	 */
	public function add_task( string $title, string $description = '', string $status = 'pending' ) {
		$post_id = wp_insert_post(
			array(
				'post_title'   => $title,
				'post_content' => $description,
				'post_status'  => 'publish',
				'post_type'    => self::POST_TYPE,
				'meta_input'   => array(
					'ai_task_status' => $status,
				),
			)
		);

		return $post_id;
	}

	/**
	 * Gets tasks.
	 *
	 * @since 0.1.0
	 *
	 * @param array $args query args.
	 * @return array List of tasks.
	 */
	public function get_tasks( array $args = array() ): array {
		$defaults = array(
			'post_type'      => self::POST_TYPE,
			'post_status'    => 'publish',
			'posts_per_page' => 100, // The "100 Tasks" goal
			'orderby'        => 'date',
			'order'          => 'DESC',
		);

		$query = new \WP_Query( array_merge( $defaults, $args ) );

		return array_map( function( $post ) {
			return array(
				'id'          => $post->ID,
				'title'       => $post->post_title,
				'description' => $post->post_content,
				'status'      => get_post_meta( $post->ID, 'ai_task_status', true ),
				'created'     => $post->post_date,
			);
		}, $query->posts );
	}

    /**
     * Completes a task.
     *
     * @since 0.1.0
     *
     * @param int $task_id Task ID.
     * @return bool True on success.
     */
    public function complete_task( int $task_id ): bool {
        return update_post_meta( $task_id, 'ai_task_status', 'completed' ) !== false;
    }
}
