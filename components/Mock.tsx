const Bar = ({ w }: { w: string }) => <i className="block h-1.5 rounded-full bg-white/20" style={{ width: w }} />;
export default function Mock({ kind }: { kind: "phone"|"web"|"shop"|"design"|"dash" }) {
  const phone = kind === "phone";
  return (
    <div aria-hidden className="flex h-52 items-center justify-center">
      <div className={`overflow-hidden border border-white/20 bg-black transition-transform duration-500 group-hover:-translate-y-2 ${phone ? "h-48 w-24 rounded-3xl p-2" : "w-64 max-w-full rounded-lg"}`}>
        {phone ? <div className="mx-auto mb-3 h-2 w-8 rounded-full bg-white/20" /> :
          <div className="flex gap-1 border-b border-white/10 p-2">{[0,1,2].map(i => <i key={i} className="size-1.5 rounded-full bg-white/30" />)}</div>}
        <div className={phone ? "space-y-2" : "space-y-2 p-3"}>
          {kind === "phone" && <><div className="mx-auto size-14 rounded-full border-4 border-blue-500 border-r-white/10" /><Bar w="100%" /><Bar w="70%" /><div className="h-8 rounded-lg bg-blue-600" /></>}
          {kind === "web" && <><div className="h-16 rounded bg-gradient-to-br from-blue-600 to-slate-900" /><Bar w="80%" /><Bar w="55%" /></>}
          {kind === "shop" && <div className="grid grid-cols-3 gap-2">{[0,1,2].map(i => <div key={i} className="space-y-1"><div className={`h-16 rounded ${i===1?"bg-blue-600":"bg-white/10"}`} /><Bar w="70%" /></div>)}</div>}
          {kind === "design" && <div className="grid grid-cols-4 gap-2">{["bg-blue-600","bg-white","bg-slate-600","bg-blue-300"].map(c => <div key={c} className={`h-8 rounded ${c}`} />)}<div className="col-span-4 h-12 rounded border border-dashed border-blue-400" /></div>}
          {kind === "dash" && <div className="flex h-24 items-end gap-2">{[40,65,50,80,60,95].map(h => <div key={h} className="flex-1 rounded-t bg-blue-600" style={{ height: `${h}%` }} />)}</div>}
        </div>
      </div>
    </div>
  );
}
