/**
 * Automotive Assistant experiment.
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
import { PanelBody, Button, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { shipping } from '@wordpress/icons'; // Changed from 'car' to 'shipping'
import { useState } from '@wordpress/element';
import { useDispatch } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import './index.scss';

const VEHICLE_DATA = {
	'iveco-daily': {
		label: 'Iveco Daily (Diesel/CNG)',
		usps: [
			'Built with Truck DNA: Ladder frame chassis (3.5t - 7.2t).',
			'CNG/Biogas available for eco-friendly transport.',
			'Best-in-class towing capacity.',
		],
		cta: 'Experience the toughest light truck on the market.',
	},
	'iveco-edaily': {
		label: 'Iveco e-Daily',
		usps: [
			'Access Stockholm Environmental Zone 3.',
			'Modular battery system (37kWh packs).',
			'15kW ePTO: Power fridges/cranes without a generator.',
			'Eligible for Klimatpremie support.',
		],
		cta: 'Zero emissions, 100% Truck. Test drive e-Daily.',
	},
	'iveco-emoovy': {
		label: 'Iveco e-Moovy',
		usps: [
			'Drives like a car, works like a truck.',
			'Ultra-fast charging (800V architecture).',
			'Perfect for urban "Last Mile" delivery.',
		],
		cta: 'The new standard for city logistics.',
	},
	'isuzu-dmax': {
		label: 'Isuzu D-Max',
		usps: [
			'5-Star NCAP Safety Rating.',
			'3.5 Tonne Towing Capacity.',
			'Shift-on-the-fly 4WD system.',
			'800mm Wading Depth.',
		],
		cta: 'Work hard, play hard with Isuzu D-Max.',
	},
};

const BUYING_STEPS = [
	{
		label: 'Needs Analysis',
		text: 'Identify load requirements (kg/m3) and driving zone (Zone 3 vs Highway).',
	},
	{
		label: 'Regulatory Check',
		text: 'Check Stockholm Miljözon 3 compliance. e-Daily & Biogas are safe bets.',
	},
	{
		label: 'Financials',
		text: 'Compare Leasing vs Cash. Factor in "Bonus-Malus" tax savings for EVs.',
	},
	{
		label: 'Service',
		text: 'Add S-Life Service Agreement. Mention Glass Repair included in downtime.',
	},
];

const AutomotiveSidebar = () => {
	const [ selectedVehicle, setSelectedVehicle ] = useState( 'iveco-daily' );
	const { insertBlocks } = useDispatch( 'core/block-editor' );

	const insertContent = ( type ) => {
		let content = '';

		if ( type === 'workflow' ) {
			content = `<!-- wp:list {"ordered":true} --><ol>${ BUYING_STEPS.map( ( s ) => `<li><strong>${ s.label }:</strong> ${ s.text }</li>` ).join( '' ) }</ol><!-- /wp:list -->`;
		} else {
			const vehicle = VEHICLE_DATA[ selectedVehicle ];
			if ( type === 'usps' ) {
				content = `<!-- wp:list --><ul>${ vehicle.usps.map( ( u ) => `<li>${ u }</li>` ).join( '' ) }</ul><!-- /wp:list -->`;
			} else if ( type === 'cta' ) {
				content = `<!-- wp:paragraph {"backgroundColor":"vivid-green-cyan","textColor":"black"} --><p class="has-black-color has-vivid-green-cyan-background-color has-text-color has-background"><strong>${ vehicle.cta }</strong></p><!-- /wp:paragraph -->`;
			}
		}

		insertBlocks( createBlock( 'core/html', { content } ) );
	};

	return (
		<>
			<PluginSidebarMoreMenuItem
				target="ai-automotive-assistant"
				icon={ shipping }
			>
				{ __( 'Automotive Assistant', 'ai' ) }
			</PluginSidebarMoreMenuItem>
			<PluginSidebar
				name="ai-automotive-assistant"
				title={ __( 'Automotive Assistant', 'ai' ) }
				icon={ shipping }
			>
				<PanelBody title={ __( 'Vehicle Data', 'ai' ) }>
					<SelectControl
						label={ __( 'Select Vehicle', 'ai' ) }
						value={ selectedVehicle }
						options={ Object.entries( VEHICLE_DATA ).map( ( [ key, data ] ) => ( {
							label: data.label,
							value: key,
						} ) ) }
						onChange={ setSelectedVehicle }
					/>
					<div className="ai-automotive-actions">
						<Button variant="secondary" onClick={ () => insertContent( 'usps' ) }>
							{ __( 'Insert USPs', 'ai' ) }
						</Button>
						<Button variant="primary" onClick={ () => insertContent( 'cta' ) }>
							{ __( 'Insert CTA', 'ai' ) }
						</Button>
					</div>
				</PanelBody>
				<PanelBody title={ __( 'Buying Process', 'ai' ) }>
					<p>{ __( 'Guide the customer through the Swedish B2B buying journey.', 'ai' ) }</p>
					<Button variant="secondary" isFullWidth onClick={ () => insertContent( 'workflow' ) }>
						{ __( 'Insert Buying Workflow', 'ai' ) }
					</Button>
				</PanelBody>
				<PanelBody title={ __( 'Kihlströms Services', 'ai' ) }>
					<p>{ __( 'Remember: Glass repair can be done during regular service to save time.', 'ai' ) }</p>
				</PanelBody>
			</PluginSidebar>
		</>
	);
};

registerPlugin( 'ai-automotive-assistant', {
	render: AutomotiveSidebar,
} );
