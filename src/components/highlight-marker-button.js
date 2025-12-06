/**
 * Highlight Marker Button Component
 *
 * Provides a toolbar button with color picker dropdown for applying highlight markers.
 *
 * @package Kashiwazaki_SEO_Highlight_Marker
 */

import { BlockControls, RichTextToolbarButton } from '@wordpress/block-editor';
import {
	ToolbarGroup,
	ToolbarButton,
	Dropdown,
	Button,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { applyFormat, removeFormat, getActiveFormat } from '@wordpress/rich-text';
import { MARKER_COLORS, FORMAT_NAME_PREFIX } from '../constants';
import { HighlightIcon } from './highlight-icon';

/**
 * Get the currently active marker format.
 *
 * @param {Object} value RichText value object.
 * @return {Object|null} Active format or null.
 */
const getActiveMarkerFormat = ( value ) => {
	for ( const color of MARKER_COLORS ) {
		const formatName = `${ FORMAT_NAME_PREFIX }/${ color.slug }`;
		const activeFormat = getActiveFormat( value, formatName );
		if ( activeFormat ) {
			return { format: activeFormat, color };
		}
	}
	return null;
};

/**
 * Remove all marker formats from selection.
 *
 * @param {Object} value    RichText value object.
 * @param {Function} onChange Change handler.
 */
const removeAllMarkerFormats = ( value, onChange ) => {
	let newValue = value;
	MARKER_COLORS.forEach( ( color ) => {
		const formatName = `${ FORMAT_NAME_PREFIX }/${ color.slug }`;
		newValue = removeFormat( newValue, formatName );
	} );
	onChange( newValue );
};

/**
 * Apply marker format with specified color.
 *
 * @param {Object} value    RichText value object.
 * @param {Function} onChange Change handler.
 * @param {Object} color    Color object.
 */
const applyMarkerFormat = ( value, onChange, color ) => {
	// First remove any existing marker formats.
	let newValue = value;
	MARKER_COLORS.forEach( ( c ) => {
		const formatName = `${ FORMAT_NAME_PREFIX }/${ c.slug }`;
		newValue = removeFormat( newValue, formatName );
	} );

	// Apply the new format.
	const formatName = `${ FORMAT_NAME_PREFIX }/${ color.slug }`;
	newValue = applyFormat( newValue, {
		type: formatName,
	} );

	onChange( newValue );
};

/**
 * Highlight Marker Button component.
 *
 * @param {Object} props Component props.
 * @param {Object} props.value RichText value.
 * @param {Function} props.onChange Change handler.
 * @param {boolean} props.isActive Whether format is active.
 * @return {JSX.Element} Component.
 */
export const HighlightMarkerButton = ( { value, onChange, isActive } ) => {
	const activeMarker = getActiveMarkerFormat( value );
	const hasSelection = value.start !== value.end;

	return (
		<BlockControls group="other">
			<ToolbarGroup>
				<Dropdown
					className="kashiwazaki-highlight-marker-dropdown"
					contentClassName="kashiwazaki-highlight-marker-popover"
					popoverProps={ { placement: 'bottom-start' } }
					renderToggle={ ( { isOpen, onToggle } ) => (
						<ToolbarButton
							icon={ <HighlightIcon /> }
							title={ __( 'マーカー', 'kashiwazaki-seo-highlight-marker' ) }
							onClick={ onToggle }
							isPressed={ isOpen || !! activeMarker }
							className="kashiwazaki-highlight-marker-button"
						/>
					) }
					renderContent={ ( { onClose } ) => (
						<div className="kashiwazaki-highlight-marker-color-picker">
							<div className="kashiwazaki-highlight-marker-color-picker__header">
								<span className="kashiwazaki-highlight-marker-color-picker__title">
									{ __( 'マーカーの色を選択', 'kashiwazaki-seo-highlight-marker' ) }
								</span>
							</div>
							<div className="kashiwazaki-highlight-marker-color-picker__colors">
								{ MARKER_COLORS.map( ( color ) => {
									const isColorActive = activeMarker?.color.slug === color.slug;
									return (
										<Button
											key={ color.slug }
											className={ `kashiwazaki-highlight-marker-color-picker__color-button ${
												isColorActive ? 'is-active' : ''
											}` }
											onClick={ () => {
												if ( hasSelection ) {
													applyMarkerFormat( value, onChange, color );
												}
												onClose();
											} }
											disabled={ ! hasSelection }
											aria-label={ color.name }
											title={ color.name }
										>
											<span
												className="kashiwazaki-highlight-marker-color-picker__color-swatch"
												style={ {
													background: `linear-gradient(transparent 50%, ${ color.color }80 50%)`,
												} }
											>
												<span className="kashiwazaki-highlight-marker-color-picker__sample-text">
													A
												</span>
											</span>
											<span className="kashiwazaki-highlight-marker-color-picker__color-name">
												{ color.name }
											</span>
										</Button>
									);
								} ) }
							</div>
							{ activeMarker && (
								<div className="kashiwazaki-highlight-marker-color-picker__actions">
									<Button
										variant="secondary"
										isDestructive
										onClick={ () => {
											removeAllMarkerFormats( value, onChange );
											onClose();
										} }
										className="kashiwazaki-highlight-marker-color-picker__remove-button"
									>
										{ __( 'マーカーを解除', 'kashiwazaki-seo-highlight-marker' ) }
									</Button>
								</div>
							) }
							{ ! hasSelection && (
								<div className="kashiwazaki-highlight-marker-color-picker__notice">
									<span>
										{ __( 'テキストを選択してください', 'kashiwazaki-seo-highlight-marker' ) }
									</span>
								</div>
							) }
						</div>
					) }
				/>
			</ToolbarGroup>
		</BlockControls>
	);
};
