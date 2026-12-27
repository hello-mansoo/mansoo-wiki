/** What a reader did that is worth counting: that it happened, and on which page. Never what they wrote or searched for. */
export type ReaderEvent = 'read_to_end' | 'figure_finished' | 'understood' | 'pdf_downloaded';

export const READER_EVENT = 'wiki:reader';

/** Says it on the page. Whoever counts listens (src/analytics), so a figure or a button needs to know nothing of that. */
export const tell = (what: ReaderEvent) => window.dispatchEvent(new CustomEvent<ReaderEvent>(READER_EVENT, { detail: what }));
