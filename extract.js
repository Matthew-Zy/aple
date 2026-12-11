
export function extractAmazonPlaylistUrls(html) {
	const doc = new DOMParser().parseFromString(html, "text/html");

	const scripts = doc.querySelectorAll(
		'script[type="application/ld+json"]'
	);

	for (const script of scripts) {
		try {
			const data = JSON.parse(script.textContent);
			const objects = Array.isArray(data) ? data : [data];

			const playlist = objects.find(
				obj => obj["@type"] === "MusicPlaylist"
			);

			if (!playlist) continue;

			const tracks = playlist.track?.itemListElement;

			if (!Array.isArray(tracks)) {
				throw new Error("Playlist contains no track list.");
			}

			return tracks
				.map(entry => entry.item?.url)
				.filter(url => typeof url === "string");

		} catch (error) {
			if (error.message === "Playlist contains no track list.") {
				throw error;
			}
		}
	}

	throw new Error("No valid Amazon Music playlist found.");
}


export function downloadTextFile(filename, textContent) {
  // 1. Create a Blob containing the text data
  const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
  
  // 2. Generate a temporary URL pointing to that Blob
  const url = URL.createObjectURL(blob);
  
  // 3. Create a hidden anchor element and trigger a click
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  
  document.body.appendChild(link);
  link.click();
  
  // 4. Clean up the DOM and free up memory
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}