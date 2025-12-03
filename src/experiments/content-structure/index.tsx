/**
 * Content Structure Agent experiment.
 */

/**
 * External dependencies
 */
import React from 'react';

/**
 * WordPress dependencies
 */
import { registerPlugin } from '@wordpress/plugins';
import { PluginSidebar, PluginSidebarMoreMenuItem } from '@wordpress/edit-post';
import { PanelBody, Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { starEmpty } from '@wordpress/icons';

/**
 * Internal dependencies
 */
import './index.scss';

const ContentStructureSidebar = () => (
	<>
		<PluginSidebarMoreMenuItem
			target="ai-content-structure"
			icon={ starEmpty }
		>
			{ __( 'Content Structure Agent', 'ai' ) }
		</PluginSidebarMoreMenuItem>
		<PluginSidebar
			name="ai-content-structure"
			title={ __( 'Content Structure Agent', 'ai' ) }
			icon={ starEmpty }
		>
			<PanelBody>
				<p>
					{ __(
						'Analyze your content structure and get suggestions for better readability, similar to Google Codelabs.',
						'ai'
					) }
				</p>
				<Button variant="primary">
					{ __( 'Analyze Structure', 'ai' ) }
				</Button>
			</PanelBody>
		</PluginSidebar>
	</>
);

registerPlugin( 'ai-content-structure', {
	render: ContentStructureSidebar,
} );
