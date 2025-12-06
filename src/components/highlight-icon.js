/**
 * Highlight Icon Component
 *
 * SVG icon for the highlight marker toolbar button.
 *
 * @package Kashiwazaki_SEO_Highlight_Marker
 */

import { SVG, Path, Rect } from '@wordpress/components';

/**
 * Highlight marker icon.
 *
 * @return {JSX.Element} SVG icon.
 */
export const HighlightIcon = () => (
	<SVG
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		width="24"
		height="24"
	>
		<Path
			d="M15.5 4.5l4 4-9 9H6.5v-4l9-9zm1.4-1.4l2 2c.4.4.4 1 0 1.4l-1.4 1.4-4-4 1.4-1.4c.4-.4 1-.4 1.4 0l.6.6zM6 16h3l9-9-3-3-9 9v3z"
			fill="currentColor"
		/>
		<Rect
			x="3"
			y="18"
			width="18"
			height="3"
			rx="0.5"
			fill="#FFEB3B"
			opacity="0.8"
		/>
	</SVG>
);
