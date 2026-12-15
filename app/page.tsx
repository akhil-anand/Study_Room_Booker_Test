"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import { HugeiconsIcon as Icon } from "@hugeicons/react";
import { BookOpen01Icon, Bookmark01Icon, Calendar03Icon, Clock01Icon, UserGroupIcon, Location01Icon, Cancel01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Room } from "./room";
import { DemoLogin, sessionKey, demoEmail } from "./demo-login";

const rooms = [
  ["Willow Room", "Central Library", 2, 4, "Whiteboard"],
  ["Amber Studio", "Learning Hub", 1, 8, "Display"],
  ["Horizon Room", "Central Library", 3, 6, "Whiteboard"],
  ["Rose Nook", "West Wing", 1, 2, "Quiet zone"],
  ["Skyline Studio", "Learning Hub", 4, 10, "Display"],
  ["Olive Room", "West Wing", 2, 4, "Quiet zone"]
] as const;
const hours = Array.from({length: 14}, (_,i)=>8+i);
const label = (h:number) => (h%12 || 12)+":00 "+(h<12?"AM":"PM");
function day(d:Date) {
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
type Booking = { id:number; date:string; hour:number };
type Data = { saved:number[]; bookings:Booking[] };
const key = "study-room-booker-v1";
const empty:Data = { saved:[], bookings:[] };
const tabs = ["Find a room","My bookings","Saved"];

export default function Home() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  useEffect(() => {
    function restore() {
      try {
        setSignedIn(localStorage.getItem(sessionKey) === demoEmail);
      } catch {
        setSignedIn(false);
      }
    }
    const timer = setTimeout(restore, 0);
    function onStorage(event: StorageEvent) {
      if (event.key === sessionKey || event.key === null) restore();
    }
    window.addEventListener("storage", onStorage);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function signOut() {
    toast.dismiss();
    try {
      localStorage.removeItem(sessionKey);
    } catch {
      toast.warning("Could not clear the saved session. Check your browser storage settings.");
    }
    setSignedIn(false);
  }

  if (signedIn === null) return null;
  if (!signedIn) return <DemoLogin onSuccess={() => setSignedIn(true)} />;
  return <Dashboard onSignOut={signOut} />;
}

function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const [now, setNow] = useState<Date>();
  const [data,setData] = useState<Data>(empty);
  const [tab,setTab] = useState(0);
  const [date,setDate] = useState("");
  const [time,setTime] = useState(0);
  const [people,setPeople] = useState(0);
  const [selected,select] = useState<number|null>(null);
  const [hour,setHour] = useState(0);
  useEffect(()=>{
    function sync(){
      try { setData(JSON.parse(localStorage.getItem(key) || "null") ?? empty); }
      catch { toast.warning("Browser storage unavailable. Changes may only last this session."); }
    }
    const init = setTimeout(()=>{
      sync();
      const d = new Date();
      setNow(d);
      if(d.getHours()>=21) setDate(day(new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)));
      else setDate(day(d));
    },0);
    const timer = setInterval(()=>setNow(new Date()), 30000);
    window.addEventListener("storage",sync);
    return ()=>{clearTimeout(init);clearInterval(timer);window.removeEventListener("storage",sync)};
  },[]);
  function save(next:Data, notice=""){
    setData(next);
    try {
      localStorage.setItem(key,JSON.stringify(next));
      if (notice) toast.success(notice);
    } catch { toast.warning("Changes saved for this session only."); }
  }
  if(!now) return <main className="p-12">Loading rooms…</main>;
  const today = day(now);
  const slots = (id:number)=>hours.filter(h=> (!time || h===time) &&
    new Date(date+"T"+String(h).padStart(2,"0")+":00")>now &&
    !data.bookings.some(b=>b.id===id && b.date===date && b.hour===h));
  const visible = rooms.map((_,id)=>id).filter(id=>
    (tab!==2 || data.saved.includes(id)) && rooms[id][3]>=people && slots(id).length);
  function switchTab(i:number){
    setTab(i); setTime(0); setPeople(0);
  }
  function book(id:number){
    const current = new Date();
    if(!slots(id).includes(hour) || date<day(current) || (date===day(current)&&hour<=current.getHours())){
      setNow(current); select(null); toast.error("That time is unavailable. Choose another slot."); return;
    }
    switchTab(1);
    save({...data,bookings:[...data.bookings,{id,date,hour}]},"Room booked successfully.");
    select(null);
  }
  return <>
    <header><div className="wrap flex items-center justify-between flex-wrap">
      <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
        <span className="bg-primary text-white rounded-xl p-2"><Icon icon={BookOpen01Icon}/></span>Study Room Booker
      </div>
      <nav className="flex max-sm:order-last max-sm:w-full justify-between sm:gap-8">
        {tabs.map((t,i)=><button key={t} aria-current={tab===i?"page":undefined} onClick={()=>switchTab(i)}>{t}</button>)}
      </nav>
      <Button variant="ghost" className="px-2 text-primary" onClick={onSignOut}>Sign out</Button>
    </div></header>
    <main className="wrap pb-16">
      <h1>{["Find a study room","My bookings","Saved rooms"][tab]}<span className="text-primary">.</span></h1>
      <p>{["Choose a time and find a space to focus or collaborate.","Manage your reservations on this device.","Check availability for your favorite spaces."][tab]}</p>
      {tab===1 ? <section className="grid gap-4 mt-8">
        {!data.bookings.length && <p>You have no bookings. <button className="underline" onClick={()=>switchTab(0)}>Find a room</button></p>}
        {data.bookings.map(b=><article key={JSON.stringify(b)} className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div><h3>{rooms[b.id][0]}</h3><p>{b.date} · {label(b.hour)} – {label(b.hour+1)}</p></div>
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <Button variant="destructive">Cancel booking</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
              <Dialog.Content className="panel">
                <Dialog.Title className="text-2xl font-bold">Cancel booking?</Dialog.Title>
                <Dialog.Description className="mt-2">
                  This will release {rooms[b.id][0]} on {b.date} from {label(b.hour)} to {label(b.hour+1)}.
                </Dialog.Description>
                <div className="mt-6 flex flex-wrap justify-end gap-2">
                  <Dialog.Close asChild>
                    <Button variant="outline">Keep booking</Button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <Button variant="destructive" onClick={() => save({
                      ...data, bookings: data.bookings.filter(x => x !== b)
                    }, "Booking cancelled.")}>Cancel booking</Button>
                  </Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </article>)}
      </section> : <>
        <section className="filters grid sm:grid-cols-3">
          <label><Icon icon={Calendar03Icon}/><span>Date<input type="date" min={today} value={date} onChange={e=>setDate(e.target.value||today)}/></span></label>
          <label><Icon icon={Clock01Icon}/><span>Start time<select value={time} onChange={e=>setTime(+e.target.value)}>
            <option value={0}>Any time</option>{hours.map(h=><option key={h} value={h}>{label(h)}</option>)}
          </select></span></label>
          <label><Icon icon={UserGroupIcon}/><span>Capacity<select value={people} onChange={e=>setPeople(+e.target.value)}>
            <option value={0}>Any size</option>{[2,4,6,8,10].map(n=><option key={n} value={n}>{n}+ people</option>)}
          </select></span></label>
        </section>
        <div className="flex justify-between items-center mb-5"><h2>Available rooms <small>{visible.length}</small></h2>
          <button className="text-primary text-sm font-semibold" onClick={()=>{setPeople(0);setTime(0);setDate(today)}}>Reset filters</button>
        </div>
        {!visible.length && <p>{tab===2&&!data.saved.length?"Use the bookmark on a room to save it here.":"No rooms available. Try a different date, time or group size."}</p>}
        <section key={tab} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((id,index)=>{
            const [name,building,floor,size,amenity] = rooms[id];
            const saved=data.saved.includes(id);
            return <article key={id} style={{animationDelay:index*55+"ms"}}>
              <div className="relative overflow-hidden">
                <Room id={id}/>
                <button className="absolute right-4 top-4 rounded-full bg-white p-2 shadow-sm text-primary hover:scale-110 transition" aria-label={"Save "+name} aria-pressed={saved}
                  onClick={()=>save({...data,saved:saved?data.saved.filter(i=>i!==id):[...data.saved,id]},
                    saved ? name + " removed from saved rooms." : name + " saved.")}>
                  <Icon icon={Bookmark01Icon} size={19} fill={saved?"currentColor":"none"}/>
                </button>
              </div>
              <div className="p-5">
                <h3>{name}</h3>
                <p className="flex items-center gap-1 text-sm mt-1"><Icon icon={Location01Icon} size={16}/>{building} · Floor {floor}</p>
                <div className="flex gap-2 my-5 text-sm"><span className="chip"><Icon icon={UserGroupIcon} size={16}/>{size} seats</span><span className="chip">{amenity}</span></div>
                <Button className="w-full" onClick={()=>{select(id);setHour(slots(id)[0])}}>Book room <Icon icon={ArrowRight01Icon} size={18}/></Button>
              </div>
            </article>
          })}
        </section>
      </>}
    </main>
    <Dialog.Root open={selected!==null} onOpenChange={open=>{if(!open)select(null)}}>
      {selected!==null && <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm"/>
        <Dialog.Content className="panel">
          <Dialog.Close aria-label="Close" className="absolute top-6 right-6"><Icon icon={Cancel01Icon}/></Dialog.Close>
          <Dialog.Title className="text-2xl font-bold">{rooms[selected][0]}</Dialog.Title>
          <Dialog.Description className="mt-2">{date} · 1 hour · Local time</Dialog.Description>
          <div className="grid grid-cols-3 gap-2 my-6">{slots(selected).map(h=>
            <Button key={h} className="px-1" aria-pressed={h===hour} variant={h===hour?"default":"outline"} onClick={()=>setHour(h)}>{label(h)}</Button>)}</div>
          <Button className="w-full" disabled={!slots(selected).includes(hour)} onClick={()=>book(selected)}>Confirm booking</Button>
        </Dialog.Content>
      </Dialog.Portal>}
    </Dialog.Root>
  </>;
}
