import { Plus, Trash2, GripVertical } from 'lucide-react';
import { asset } from '../../data/assets';

const BLOCK_TYPES = [
  { value: 'paragraph', label: 'Paragraph' },
  { value: 'heading', label: 'Heading' },
  { value: 'quote', label: 'Quote' },
  { value: 'list', label: 'List' },
  { value: 'image', label: 'Image' },
];

function emptyBlock(type) {
  if (type === 'list') return { type: 'list', ordered: false, items: [''] };
  if (type === 'quote') return { type: 'quote', text: '', author: '' };
  if (type === 'image') return { type: 'image', src: '', alt: '' };
  return { type, text: '' };
}

export default function SectionBuilder({ sections, onChange, onImageFile, imagePreviews = {} }) {
  const update = (index, block) => {
    const next = [...sections];
    next[index] = block;
    onChange(next);
  };

  const remove = (index) => onChange(sections.filter((_, i) => i !== index));

  const move = (index, dir) => {
    const next = [...sections];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {sections.map((block, index) => (
        <div key={index} className="rounded-xl border border-navy-900/10 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GripVertical className="h-4 w-4 text-navy-800/30" />
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-500">{block.type}</span>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={() => move(index, -1)} className="rounded px-2 py-1 text-xs text-navy-800/50 hover:bg-cream-50">↑</button>
              <button type="button" onClick={() => move(index, 1)} className="rounded px-2 py-1 text-xs text-navy-800/50 hover:bg-cream-50">↓</button>
              <button type="button" onClick={() => remove(index)} className="rounded p-1 text-red-500 hover:bg-red-50">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {block.type === 'list' ? (
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-navy-800/70">
                <input
                  type="checkbox"
                  checked={block.ordered}
                  onChange={(e) => update(index, { ...block, ordered: e.target.checked })}
                />
                Numbered list
              </label>
              {block.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex gap-2">
                  <textarea
                    value={item}
                    onChange={(e) => {
                      const items = [...block.items];
                      items[itemIdx] = e.target.value;
                      update(index, { ...block, items });
                    }}
                    rows={2}
                    className="flex-1 rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                    placeholder={`Item ${itemIdx + 1}`}
                  />
                  <button
                    type="button"
                    onClick={() => update(index, { ...block, items: block.items.filter((_, i) => i !== itemIdx) })}
                    className="text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => update(index, { ...block, items: [...block.items, ''] })}
                className="text-sm font-medium text-gold-600 hover:text-gold-500"
              >
                + Add item
              </button>
            </div>
          ) : block.type === 'quote' ? (
            <div className="space-y-2">
              <textarea
                value={block.text}
                onChange={(e) => update(index, { ...block, text: e.target.value })}
                rows={3}
                className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                placeholder="Quote text"
              />
              <input
                value={block.author ?? ''}
                onChange={(e) => update(index, { ...block, author: e.target.value })}
                className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                placeholder="Author (optional)"
              />
            </div>
          ) : block.type === 'image' ? (
            <div className="space-y-3">
              {(imagePreviews[index] || block.src) && (
                <img
                  src={
                    imagePreviews[index]
                    || (String(block.src).startsWith('http') ? block.src : asset(String(block.src).replace(/^\//, '')))
                  }
                  alt={block.alt || 'Preview'}
                  className="max-h-48 w-full rounded-lg border border-navy-900/10 object-cover"
                />
              )}
              <label className="block text-sm text-navy-800/70">
                Upload image
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file && onImageFile) onImageFile(index, file);
                  }}
                  className="mt-1 block w-full text-xs file:mr-3 file:rounded-full file:border-0 file:bg-navy-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                />
              </label>
              <input
                value={block.alt ?? ''}
                onChange={(e) => update(index, { ...block, alt: e.target.value })}
                className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
                placeholder="Alt text (description)"
              />
              <input
                value={block.src ?? ''}
                onChange={(e) => update(index, { ...block, src: e.target.value })}
                className="w-full rounded-lg border border-navy-900/15 px-3 py-2 font-mono text-xs"
                placeholder="pages/blog-cms/photo.jpg (auto-filled on publish)"
              />
            </div>
          ) : (
            <textarea
              value={block.text}
              onChange={(e) => update(index, { ...block, text: e.target.value })}
              rows={block.type === 'heading' ? 2 : 4}
              className="w-full rounded-lg border border-navy-900/15 px-3 py-2 text-sm"
              placeholder={block.type === 'heading' ? 'Section heading' : 'Paragraph text'}
            />
          )}
        </div>
      ))}

      <div className="flex flex-wrap gap-2">
        {BLOCK_TYPES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => onChange([...sections, emptyBlock(value)])}
            className="inline-flex items-center gap-1 rounded-full border border-navy-900/15 bg-white px-4 py-2 text-sm font-medium text-navy-900 hover:border-gold-400"
          >
            <Plus className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
