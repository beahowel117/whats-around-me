export default function SpeciesButton({ species, onClick }) {
	return (
		<button type="button" onClick={onClick}>
			{species}
		</button>
	);
}


