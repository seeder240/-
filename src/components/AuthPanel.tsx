import { useEffect, useState } from 'react';
import { Github, LogIn, LogOut, UserRound } from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, GoogleAuthProvider, GithubAuthProvider, User } from 'firebase/auth';
import { auth, firebaseReady } from '../lib/firebase';
interface Props { onUserChange: (user: User | null) => void; }
export function AuthPanel({ onUserChange }: Props) {
 const [user,setUser]=useState<User|null>(null); const [busy,setBusy]=useState(false); const [error,setError]=useState('');
 useEffect(()=>onAuthStateChanged(auth,next=>{setUser(next);onUserChange(next);}),[onUserChange]);
 const login=async(provider:GoogleAuthProvider|GithubAuthProvider)=>{setError('');setBusy(true);try{await signInWithPopup(auth,provider);}catch(e){setError(e instanceof Error?e.message:'Не вдалося увійти.');}finally{setBusy(false);}};
 const logout=async()=>{setBusy(true);try{await signOut(auth);}catch{setError('Не вдалося вийти.');}finally{setBusy(false);}};
 if(!firebaseReady)return <div className="text-xs text-[#8A5A24] bg-[#FFF6E8] border border-[#F0DFC3] rounded-xl px-3 py-2">Налаштуйте Firebase, щоб увімкнути вхід.</div>;
 if(user)return <div className="flex items-center gap-2">{user.photoURL?<img src={user.photoURL} alt="" className="w-9 h-9 rounded-full object-cover"/>:<span className="w-9 h-9 rounded-full bg-[#E8F0E4] flex items-center justify-center"><UserRound className="w-4 h-4"/></span>}<span className="hidden sm:block max-w-[130px] truncate text-xs font-semibold">{user.displayName||user.email}</span><button onClick={logout} disabled={busy} className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE4D8] px-3 py-2 text-xs font-semibold hover:bg-[#F0F4ED]"><LogOut className="w-3.5 h-3.5"/>Вийти</button></div>;
 return <div className="flex flex-wrap items-center gap-2"><button onClick={()=>login(new GoogleAuthProvider())} disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DDE4D8] px-3.5 py-2.5 text-xs font-semibold hover:bg-[#F4F7F1]"><LogIn className="w-3.5 h-3.5"/>Увійти через Google</button><button onClick={()=>login(new GithubAuthProvider())} disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-[#253A2A] text-white px-3.5 py-2.5 text-xs font-semibold hover:bg-[#17271B]"><Github className="w-3.5 h-3.5"/>GitHub</button>{error&&<span role="alert" className="w-full text-xs text-red-700">{error}</span>}</div>;
}
