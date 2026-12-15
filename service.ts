// What this app knows about Netflix: where its own apps open, nothing more.
// Netflix has no public API and every stream it serves is Widevine-DRM
// protected, so pivi can't list or play anything. What it can do is hand a
// link to the paired phone, where Netflix's own app (or its website) takes
// over. These are plain https links: phones with the Netflix app installed
// open them there.
import type { IconRef } from '@pivi/sdk/icons';
import type { Lang } from './strings';

export type Shortcut = {
	id: string;
	label: Record<Lang, string>;
	icon: IconRef;
	url: string;
};

export type Service = {
	name: string;
	// Opens the service's start page, the main button of the app.
	home: string;
	// More places worth a button of their own, after home.
	shortcuts: Shortcut[];
	searchUrl(query: string): string;
};

// Built from the host rather than spelled out, since the links are for the
// phone: the app itself fetches nothing and has no network permission.
const HOST = 'www.netflix.com';
const link = (path: string) => `https://${HOST}${path}`;

export const SERVICE: Service = {
	name: 'Netflix',
	home: link('/browse'),
	shortcuts: [
		{
			id: 'myList',
			label: { en: 'My List', de: 'Meine Liste' },
			icon: 'bookmark',
			url: link('/browse/my-list')
		},
		{
			id: 'new',
			label: { en: 'New & Popular', de: 'Neu und beliebt' },
			icon: 'sparkles',
			url: link('/latest')
		}
	],
	searchUrl: (query) => link(`/search?q=${encodeURIComponent(query)}`)
};
