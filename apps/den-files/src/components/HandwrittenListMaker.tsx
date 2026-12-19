import { copyText } from '../utils/export';
import React, { useRef, useState } from 'react';
import { CustomPackingList } from '../types';
import { 
  PenTool, 
  Plus, 
  Trash2, 
  Check, 
  Share2, 
  Printer, 
  Sparkles, 
  Square, 
  CheckSquare,
  FileText,
  RotateCcw
} from 'lucide-react';

interface HandwrittenListMakerProps {
  savedLists: CustomPackingList[];
  onSaveList: (list: CustomPackingList) => boolean;
}

export const HandwrittenListMaker: React.FC<HandwrittenListMakerProps> = ({
  savedLists,
  onSaveList,
}) => {
  const [listTitle, setListTitle] = useState("Sunday Trip to Memaw's House");
  const [plannerName, setPlannerName] = useState('Papa Whit');
  const [tripLength, setTripLength] = useState<'day' | 'overnight' | 'weekend'>('day');
  const [paperStyle, setPaperStyle] = useState<'ruled' | 'parchment' | 'yellow-pad'>('ruled');
  const [introNote, setIntroNote] = useState('Remember to bring the cobbler dish back and check the tire air pressure!');
  
  const [items, setItems] = useState<{ id: string; text: string; category: string; checked: boolean; note?: string }[]>([
    { id: '1', text: 'Fresh flowers & buttermilk biscuit flour for the counter', category: 'Kitchen', checked: true, note: 'From the morning farm stand' },
    { id: '2', text: 'Road trip trivia deck & car window markers for kids', category: 'Travel', checked: true },
    { id: '3', text: 'Instant camera + 2 extra film cartridges for porch photos', category: 'Keepsake', checked: false, note: 'Put new batteries in' },
    { id: '4', text: 'Cozy guest room slippers for hardwood floors', category: 'Comfort', checked: false },
    { id: '5', text: 'Empty glass jars for Memaw’s wild blackberry jam', category: 'Kitchen', checked: false },
  ]);

  const [newItemText, setNewItemText] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('General');
  const [newItemNote, setNewItemNote] = useState('');
  const [copiedList, setCopiedList] = useState(false);
  const [selectedListId, setSelectedListId] = useState('');
  const [openedList, setOpenedList] = useState<Pick<CustomPackingList, 'id' | 'createdAt'> | null>(null);

  const draft = { title: listTitle, plannerName, tripLength, paperStyle, introNote, items };
  const baseline = useRef(JSON.stringify(draft));

  const handleOpenList = () => {
    const list = savedLists.find((entry) => entry.id === selectedListId);
    if (!list) return;
    if (JSON.stringify(draft) !== baseline.current &&
        !window.confirm('Open this saved list and discard unsaved changes to the current notebook?')) return;

    setListTitle(list.title);
    setPlannerName(list.plannerName);
    setTripLength(list.tripLength);
    setPaperStyle(list.paperStyle);
    setIntroNote(list.introNote);
    setItems(list.items.map((item) => ({ ...item })));
    setNewItemText('');
    setNewItemNote('');
    setNewItemCategory('General');
    setOpenedList({ id: list.id, createdAt: list.createdAt });
    baseline.current = JSON.stringify({
      title: list.title, plannerName: list.plannerName, tripLength: list.tripLength,
      paperStyle: list.paperStyle, introNote: list.introNote, items: list.items,
    });
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;

    setItems([
      ...items,
      {
        id: `item-${Date.now()}`,
        text: newItemText.trim(),
        category: newItemCategory,
        checked: false,
        note: newItemNote.trim() || undefined,
      },
    ]);

    setNewItemText('');
    setNewItemNote('');
  };

  const handleToggleItem = (id: string) => {
    setItems(items.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it)));
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter((it) => it.id !== id));
  };

  const handleSaveCurrentList = (asNew = false) => {
    const list: CustomPackingList = {
      id: !asNew && openedList ? openedList.id : `list-${crypto.randomUUID()}`,
      title: listTitle.trim() || 'My Family Packing List',
      plannerName: plannerName.trim() || 'Whit Family',
      tripLength,
      paperStyle,
      introNote: introNote.trim(),
      items,
      createdAt: !asNew && openedList ? openedList.createdAt : new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    const persisted = onSaveList(list);
    setListTitle(list.title);
    setPlannerName(list.plannerName);
    setIntroNote(list.introNote);
    setOpenedList({ id: list.id, createdAt: list.createdAt });
    setSelectedListId(list.id);
    baseline.current = JSON.stringify({
      title: list.title, plannerName: list.plannerName, tripLength: list.tripLength,
      paperStyle: list.paperStyle, introNote: list.introNote, items: list.items,
    });
    alert(persisted ? 'List saved to your family archives!' : 'List is available in this tab, but browser storage failed. Download a backup before closing.');
  };

  const handleExportText = async () => {
    const text = `📝 ${listTitle.toUpperCase()}\n` +
      `Planner: ${plannerName} • Trip: ${tripLength.toUpperCase()}\n` +
      (introNote ? `Note: "${introNote}"\n\n` : '\n') +
      `HANDWRITTEN PACKING CHECKLIST:\n` +
      items.map((it) => `[${it.checked ? 'X' : ' '}] ${it.text} (${it.category})${it.note ? ` — Note: ${it.note}` : ''}`).join('\n') +
      `\n\nCurated with love at whitsden.com`;

    if (!(await copyText(text))) return;
    setCopiedList(true);
    setTimeout(() => setCopiedList(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const checkedCount = items.filter((i) => i.checked).length;
  const totalCount = items.length;

  return (
    <div className="space-y-10 pb-16">
      {/* Header Banner */}
      <div className="bg-stone-900 rounded-3xl p-6 sm:p-10 border border-stone-800 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-mono-code">
            <PenTool className="w-3.5 h-3.5 text-amber-400" />
            <span>CUSTOM FAMILY CHECKLIST MAKER</span>
          </div>

          <h1 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100">
            Handwritten List Maker
          </h1>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Create your own customized, authentic handwritten-style packing list, Sunday dinner checklist, or camping note. Style on notebook paper, yellow legal pad, or parchment.
          </p>
        </div>
      </div>

      {/* Saved notebooks */}
      <section aria-label="Saved notebooks" className="bg-stone-900/80 rounded-3xl p-6 border border-stone-800 space-y-3 shadow-lg">
        <h2 className="font-serif-heading text-xl font-bold text-stone-100">Saved Lists</h2>
        {savedLists.length === 0 ? (
          <p className="text-sm text-stone-400">Save a notebook to reopen it here later on this device.</p>
        ) : (
          <div className="flex flex-wrap items-end gap-2">
            <div className="flex-1 min-w-0">
              <label htmlFor="saved-notebook" className="block text-xs font-mono-code text-stone-400 mb-1">Choose a saved list</label>
              <select id="saved-notebook" value={selectedListId} onChange={(e) => setSelectedListId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-sm">
                <option value="">Select a notebook</option>
                {savedLists.map((list) => (
                  <option key={list.id} value={list.id}>{list.title} — {list.createdAt}</option>
                ))}
              </select>
            </div>
            <button type="button" onClick={handleOpenList} disabled={!selectedListId}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed">
              Open List
            </button>
          </div>
        )}
        {openedList && <p className="text-xs text-stone-400">Editing a saved notebook. Save Changes updates it; Save as New keeps a separate copy.</p>}
      </section>

      {/* Main Grid: Controls vs Paper Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Builder Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-stone-900/80 rounded-3xl p-6 border border-stone-800 space-y-5 shadow-lg">
            <h3 className="font-serif-heading text-xl font-bold text-stone-100 flex items-center gap-2">
              <span>✍️</span>
              <span>List Details & Paper Style</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono-code uppercase text-stone-400 mb-1">
                  List Title:
                </label>
                <input
                  type="text"
                  value={listTitle}
                  onChange={(e) => setListTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-code uppercase text-stone-400 mb-1">
                    Written By:
                  </label>
                  <input
                    type="text"
                    value={plannerName}
                    onChange={(e) => setPlannerName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code uppercase text-stone-400 mb-1">
                    Trip Length:
                  </label>
                  <select
                    value={tripLength}
                    onChange={(e) => setTripLength(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 text-xs focus:outline-none"
                  >
                    <option value="day">☀️ Day Visit Only</option>
                    <option value="overnight">🌙 Overnight Sleepover</option>
                    <option value="weekend">🌲 Full Weekend Stay</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-code uppercase text-stone-400 mb-1">
                  Paper Stationery Style:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaperStyle('ruled')}
                    className={`p-2.5 rounded-xl border text-xs font-medium transition-all text-center ${
                      paperStyle === 'ruled'
                        ? 'bg-amber-950/40 border-amber-500 text-amber-200 font-bold'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    📓 Lined Notebook
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaperStyle('yellow-pad')}
                    className={`p-2.5 rounded-xl border text-xs font-medium transition-all text-center ${
                      paperStyle === 'yellow-pad'
                        ? 'bg-yellow-950/40 border-yellow-500 text-yellow-200 font-bold'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    📒 Yellow Pad
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaperStyle('parchment')}
                    className={`p-2.5 rounded-xl border text-xs font-medium transition-all text-center ${
                      paperStyle === 'parchment'
                        ? 'bg-amber-950/40 border-amber-500 text-amber-200 font-bold'
                        : 'bg-stone-950 border-stone-800 text-stone-400'
                    }`}
                  >
                    📜 Parchment
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-code uppercase text-stone-400 mb-1">
                  Intro Note / Margin Reminder:
                </label>
                <textarea
                  rows={2}
                  value={introNote}
                  onChange={(e) => setIntroNote(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-xs focus:border-amber-500 focus:outline-none font-handwriting text-base"
                />
              </div>
            </div>

            {/* Add Item to list */}
            <form onSubmit={handleAddItem} className="pt-4 border-t border-stone-800 space-y-3">
              <span className="text-xs font-mono-code uppercase font-semibold text-amber-400">
                + Add Checklist Item:
              </span>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Item name (e.g. Favorite bedtime storybook)..."
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 text-xs focus:border-amber-500 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Margin note (e.g. In cedar chest)"
                    value={newItemNote}
                    onChange={(e) => setNewItemNote(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 text-xs focus:outline-none font-handwriting text-base"
                  />
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    className="px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-700 text-stone-200 text-xs focus:outline-none"
                  >
                    <option value="General">General</option>
                    <option value="Kitchen">Kitchen & Food</option>
                    <option value="Kids">Kids & Little Paws</option>
                    <option value="Comfort">Comfort & Bedding</option>
                    <option value="Travel">Travel & Road</option>
                    <option value="Keepsake">Keepsake</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs shadow transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Item to Notebook</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Real-Time Handwritten Paper Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono-code text-stone-400">
              Checklist Readiness: <strong className="text-amber-300">{checkedCount}/{totalCount} Packed</strong>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleExportText}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-medium border border-stone-700 transition-colors"
              >
                {copiedList ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedList ? 'Copied!' : 'Copy / Share'}</span>
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-medium border border-stone-700 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                onClick={() => handleSaveCurrentList()}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs transition-colors"
              >
                <span>{openedList ? 'Save Changes' : 'Save to Den'}</span>
              </button>
              {openedList && (
                <button type="button" onClick={() => handleSaveCurrentList(true)}
                  className="px-3 py-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 text-stone-300 text-xs font-medium border border-stone-700 transition-colors">
                  Save as New
                </button>
              )}
            </div>
          </div>

          {/* The Handwritten Paper Sheet */}
          <div
            className={`rounded-3xl p-8 sm:p-10 border-2 shadow-2xl space-y-6 relative overflow-hidden transition-all text-stone-950 ${
              paperStyle === 'yellow-pad'
                ? 'bg-[#fefce8] border-amber-300 yellow-legal-pad-bg'
                : paperStyle === 'parchment'
                ? 'bg-[#f5ebd8] border-amber-700/40 parchment-letter-bg'
                : 'bg-[#fcf8f0] border-amber-200 lined-paper-bg'
            }`}
          >
            {/* Red left margin line (notebook style) */}
            <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-red-400/30 pointer-events-none hidden sm:block" />

            {/* Top Paper Header */}
            <div className="space-y-2 pb-4 border-b-2 border-stone-800/20 sm:pl-8">
              <div className="flex items-center justify-between text-xs font-mono-code text-stone-700">
                <span>Date: {new Date().toLocaleDateString()}</span>
                <span>Trip: {tripLength === 'day' ? 'Day Visit' : tripLength === 'overnight' ? 'Overnight' : 'Weekend'}</span>
              </div>

              <h2 className="font-serif-heading text-2xl sm:text-3xl font-bold text-stone-950">
                {listTitle || 'Untitled Packing List'}
              </h2>

              <p className="font-handwriting text-xl text-amber-900 font-semibold italic">
                From the desk of: {plannerName || 'Family Member'}
              </p>

              {introNote && (
                <p className="font-handwriting text-lg text-stone-800 italic pt-1">
                  “{introNote}”
                </p>
              )}
            </div>

            {/* Checklist Items */}
            <div className="space-y-3 sm:pl-8">
              {items.length === 0 ? (
                <p className="text-center font-handwriting text-xl text-stone-500 py-8">
                  Your notebook is empty. Add your first item using the controls!
                </p>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleToggleItem(item.id)}
                    className="flex items-start justify-between gap-3 group cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <button type="button" className="mt-0.5 text-stone-800 shrink-0">
                        {item.checked ? (
                          <CheckSquare className="w-5 h-5 text-amber-800" />
                        ) : (
                          <Square className="w-5 h-5 text-stone-400" />
                        )}
                      </button>

                      <div className="space-y-0.5">
                        <span
                          className={`font-handwriting text-xl sm:text-2xl block leading-snug transition-all ${
                            item.checked ? 'line-through text-stone-400 opacity-70' : 'text-stone-950 font-bold'
                          }`}
                        >
                          {item.text}
                        </span>

                        {item.note && (
                          <span className="font-handwriting text-base sm:text-lg text-amber-900 block italic">
                            * {item.note}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-amber-900/10 text-amber-950 border border-amber-900/20 uppercase">
                        {item.category}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteItem(item.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 text-stone-400 hover:text-red-600 transition-opacity p-1"
                        title="Delete item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Notebook Footer */}
            <div className="pt-6 border-t-2 border-stone-800/20 sm:pl-8 flex items-center justify-between text-xs font-serif-heading italic text-stone-700">
              <span>“In this house, you are loved.”</span>
              <span className="font-mono-code not-italic text-[10px] text-stone-500">whitsden.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
