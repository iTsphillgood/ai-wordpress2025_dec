import { useState, useEffect } from '@wordpress/element';
import { Button, Spinner, CheckboxControl } from '@wordpress/components';
import apiFetch from '@wordpress/api-fetch';

/**
 * Site Agent Main UI.
 */
export default function App() {
	const [ isOpen, setIsOpen ] = useState( false );
	const [ tasks, setTasks ] = useState( [] );
	const [ loading, setLoading ] = useState( false );

	useEffect( () => {
		if ( isOpen && tasks.length === 0 ) {
			fetchTasks();
		}
	}, [ isOpen ] );

	const fetchTasks = async () => {
		setLoading( true );
		try {
			const results = await apiFetch( { path: '/wp/v2/ai_agent_task?status=publish' } );
			setTasks( results );
		} catch ( error ) {
			console.error( error );
		} finally {
			setLoading( false );
		}
	};

    const toggleTask = async ( taskId, currentStatus ) => {
        // Optimistic update
        const newStatus = currentStatus === 'completed' ? 'pending' : 'completed';
        // Note: Real implementation would update meta via REST.
        // For now, we just toggle local state.
        setTasks( tasks.map( t => t.id === taskId ? { ...t, ai_task_status: newStatus } : t ) );
    };

	return (
		<div className="ai-site-agent-container">
			{ ! isOpen && (
				<Button
                    className="ai-site-agent-trigger"
                    variant="primary"
                    onClick={ () => setIsOpen( true ) }
                >
					🤖 Agent
				</Button>
			) }

			{ isOpen && (
				<div className="ai-site-agent-panel">
					<div className="ai-site-agent-header">
						<h2>🤖 Site Agent</h2>
						<Button icon="no" onClick={ () => setIsOpen( false ) } label="Close" />
					</div>
					<div className="ai-site-agent-content">
                        <h3>Daily Tasks & Reminders</h3>
						{ loading ? <Spinner /> : (
                            <ul className="ai-site-agent-tasks">
                                { tasks.length === 0 ? (
                                    <li><em>No active tasks. Good job!</em></li>
                                ) : (
                                    tasks.map( task => (
                                        <li key={ task.id }>
                                            <CheckboxControl
                                                label={ task.title.rendered }
                                                checked={ task.ai_task_status === 'completed' }
                                                onChange={ () => toggleTask( task.id, task.ai_task_status ) }
                                            />
                                        </li>
                                    ) )
                                ) }
                            </ul>
                        ) }

                        <div className="ai-site-agent-actions">
                            <Button variant="secondary" onClick={ fetchTasks }>Refresh</Button>
                            <Button variant="link">View All 100 Tasks</Button>
                        </div>
					</div>
				</div>
			) }
		</div>
	);
}
