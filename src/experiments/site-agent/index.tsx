import { render } from '@wordpress/element';
import App from './App';
import './index.scss';

document.addEventListener( 'DOMContentLoaded', () => {
	const root = document.getElementById( 'ai-site-agent-root' );
	if ( root ) {
		render( <App />, root );
	}
} );
