/** The drawings, grouped. Every drawing (except Laka's own mark) is in exactly one group; scripts/check.mjs makes sure. */
export type Category = { name: string; drawings: string[] };

export const CATEGORIES: Category[] = [
	{ name: 'Food & drink', drawings: ['pot', 'fruit', 'carrot', 'drumstick', 'egg', 'pantry', 'chips', 'cloche', 'noodles', 'utensils', 'coffee', 'teacup', 'bottle', 'can'] },
	{ name: 'Shopping', drawings: ['cart', 'bag', 'tag', 'shirt', 'shoe', 'specs', 'watch', 'lotion', 'soap'] },
	{ name: 'Home', drawings: ['house', 'condo', 'sofa', 'bed', 'bulb', 'tap', 'mop', 'broom', 'router', 'wifi', 'sim'] },
	{ name: 'Getting around', drawings: ['car', 'bus', 'train', 'plane', 'bike', 'scooter', 'truck', 'fuel', 'suitcase', 'globe'] },
	{ name: 'Health', drawings: ['heart', 'pill', 'dumbbell', 'scissors', 'sparkle'] },
	{ name: 'Work & study', drawings: ['laptop', 'iphone', 'headphones', 'book', 'notebook', 'cap', 'briefcase', 'wrench'] },
	{ name: 'People & fun', drawings: ['family', 'friends', 'hearts', 'paw', 'gift', 'famgift', 'friendgift', 'party', 'cheers', 'music', 'gamepad', 'clapper'] },
	{ name: 'Money', drawings: ['cash', 'coins', 'wallet', 'bank', 'vault', 'piggy', 'ingot', 'payday', 'refund', 'growth', 'sprout', 'hand-coin'] },
	{ name: 'Accounting', drawings: ['invoice', 'ledger', 'report', 'calculator', 'percent', 'card', 'cheque', 'stamp', 'gauge'] },
	{ name: 'Office & files', drawings: ['document', 'folder', 'clipboard', 'sign', 'paperclip', 'printer', 'mail', 'upload', 'search', 'gear', 'lock', 'key', 'shield'] },
	{ name: 'Clients & time', drawings: ['person', 'badge', 'appointment', 'clock', 'stopwatch', 'bell', 'checklist', 'kanban', 'chat', 'call', 'video'] },
	{ name: 'Charts & time', drawings: ['pie', 'bars', 'flow', 'scale', 'target', 'calendar', 'repeat', 'receipt'] },
	{ name: 'Shapes & actions', drawings: ['box', 'stack', 'bucket', 'tray', 'plus', 'dots'] },
	{ name: 'Interface', drawings: ['apps', 'chevron-right', 'chevron-left', 'chevron-down', 'arrow-up', 'arrow-down', 'arrow-out', 'arrow-in', 'close', 'check', 'refresh', 'pencil', 'trash', 'swap', 'star', 'face-id', 'download', 'offline', 'copy', 'camera', 'filter', 'sign-out'] }
];
