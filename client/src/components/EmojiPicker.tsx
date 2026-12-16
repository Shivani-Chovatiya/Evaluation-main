import { useEffect, useRef } from 'react';

const EMOJI_CATEGORIES: { name: string; emojis: string[] }[] = [
	{
		name: 'Smileys',
		emojis: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🙂', '😉', '😌', '😍', '🥰', '😘', '😗', '😙', '😚', '😋', '😛', '😝', '😜', '🤪', '🤨', '🧐', '🤓', '😎', '🤩', '🥳', '😏', '😒', '😞', '😔', '😟', '😕', '🙁', '☹️', '😣', '😖', '😫', '😩', '🥺', '😢', '😭', '😤', '😠', '😡', '🤬', '🤯', '😳', '🥵', '🥶', '😱', '😨', '😰', '😥', '😓', '🤗', '🤔', '🤭', '🤫', '🤥', '😶', '😐', '😑', '😬', '🙄', '😯', '😦', '😧', '😮', '😲', '🥱', '😴', '🤤', '😪', '😵', '🤐', '🥴', '🤢', '🤮', '🤧', '😷', '🤒', '🤕'],
	},
	{
		name: 'Gestures',
		emojis: ['👋', '🤚', '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛', '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '✍️', '💅', '🤳', '💪', '🦾', '🦿', '🦵', '🦶', '👂', '🦻', '👃', '🧠', '🫀', '🫁', '🦷', '🦴', '👀', '👁️', '👅', '👄'],
	},
	{
		name: 'Hearts',
		emojis: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟'],
	},
	{
		name: 'Animals',
		emojis: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈', '🙉', '🙊', '🐒', '🐔', '🐧', '🐦', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉', '🦇', '🐺', '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞', '🐜', '🦗', '🕷️', '🦂', '🐢', '🐍', '🦎', '🦖', '🦕', '🐙', '🦑', '🦐', '🦞', '🦀', '🐡', '🐠', '🐟', '🐬', '🐳', '🐋', '🦈'],
	},
	{
		name: 'Food',
		emojis: ['🍎', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🫐', '🍈', '🍒', '🍑', '🥭', '🍍', '🥥', '🥝', '🍅', '🍆', '🥑', '🥦', '🥬', '🥒', '🌶️', '🌽', '🥕', '🧄', '🧅', '🥔', '🍠', '🥐', '🥯', '🍞', '🥖', '🥨', '🧀', '🥚', '🍳', '🧈', '🥞', '🧇', '🥓', '🥩', '🍗', '🍖', '🌭', '🍔', '🍟', '🍕', '🫓', '🥪', '🥙', '🧆', '🌮', '🌯', '🥗', '🥘', '🍝', '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🍤', '🍙', '🍚', '🍘', '🍥', '🥠', '🥮', '🍢', '🍡', '🍧', '🍨', '🍦', '🥧', '🧁', '🍰', '🎂', '🍮', '🍭', '🍬', '🍫', '🍿', '🍩', '🍪', '🌰', '🥜', '🍯'],
	},
	{
		name: 'Objects',
		emojis: ['⌚', '📱', '💻', '⌨️', '🖥️', '🖨️', '🖱️', '💾', '💿', '📷', '📸', '📹', '🎥', '📞', '☎️', '📺', '📻', '🔋', '🔌', '💡', '🔦', '💰', '💳', '💎', '🔧', '🔨', '🔑', '🗝️', '🚪', '🎁', '🎈', '🎉', '✉️', '📧', '📦', '📚', '📖', '✏️', '📝', '🔍', '🔒', '🔓'],
	},
];

interface EmojiPickerProps {
	onSelect: (emoji: string) => void;
	onClose: () => void;
}

export function EmojiPicker({ onSelect, onClose }: EmojiPickerProps) {
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
				onClose();
			}
		};
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		document.addEventListener('mousedown', handleClickOutside);
		document.addEventListener('keydown', handleEscape);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
			document.removeEventListener('keydown', handleEscape);
		};
	}, [onClose]);

	return (
		<div
			ref={panelRef}
			role="dialog"
			aria-label="Emoji picker"
			className="absolute bottom-full left-0 z-50 mb-2 w-[320px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
		>
			<div className="max-h-[280px] overflow-y-auto p-2" style={{ scrollbarWidth: 'thin' }}>
				{EMOJI_CATEGORIES.map((cat) => (
					<div key={cat.name} className="mb-3">
						<p className="sticky top-0 z-10 bg-white px-1 py-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
							{cat.name}
						</p>
						<div className="grid grid-cols-8 gap-0.5">
							{cat.emojis.map((emoji) => (
								<button
									key={emoji}
									type="button"
									className="flex h-9 w-9 items-center justify-center rounded-lg text-xl transition-colors hover:bg-purple-50 focus:bg-purple-100 focus:outline-none focus:ring-2 focus:ring-purple-300"
									onClick={() => onSelect(emoji)}
									aria-label={`Insert ${emoji}`}
								>
									{emoji}
								</button>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
}