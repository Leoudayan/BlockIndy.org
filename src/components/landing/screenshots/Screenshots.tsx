"use client";

import { useCallback, useState } from "react";
import { Gallery } from "./Gallery";
import { Lightbox } from "./Lightbox";

export interface Screenshot {
	src: string;
	/** What the picture shows, for screen readers. */
	alt: string;
}

export function Screenshots({ images }: { images: Screenshot[] }) {
	const [openAt, setOpenAt] = useState<number | null>(null);
	const close = useCallback(() => setOpenAt(null), []);

	return (
		<>
			<Gallery images={images} onOpen={setOpenAt} />
			<Lightbox images={images} openAt={openAt} onClose={close} />
		</>
	);
}
