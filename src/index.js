/**
 * Kashiwazaki SEO Highlight Marker
 *
 * RichText format for adding highlight markers to text.
 *
 * @package Kashiwazaki_SEO_Highlight_Marker
 */

import { registerFormatType } from '@wordpress/rich-text';
import { HighlightMarkerButton } from './components/highlight-marker-button';
import { MARKER_COLORS } from './constants';

import './style.scss';
import './editor.scss';

// Register a format type for each marker color.
MARKER_COLORS.forEach( ( color ) => {
	registerFormatType( `kashiwazaki-seo-highlight-marker/${ color.slug }`, {
		title: color.name,
		tagName: 'mark',
		className: `kashiwazaki-marker-${ color.slug }`,
		edit: () => null, // Individual formats don't need edit buttons.
	} );
} );

// Register the main highlight marker format with dropdown.
registerFormatType( 'kashiwazaki-seo-highlight-marker/marker', {
	title: 'Kashiwazaki SEO Highlight Marker',
	tagName: 'mark',
	className: 'kashiwazaki-marker',
	edit: HighlightMarkerButton,
} );
