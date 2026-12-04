import {useState} from 'react';

const TYPES = ['All', 'Birds', 'Plants', 'Insects', 'Mammals']

export default function SpeciesButtonBar() {
	const [selectedType, setSelectedType] = useState('All');

	return (
		<div>
			<ul style={{listStyleType: 'none', display: 'flex', flexDirection: 'row', gap: '10px', padding: 0, margin: 0}}>
				{TYPES.map((type) => (
					<li key={type}>
						<button type="button" onClick={() => setSelectedType(type)}>
							{type}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}


