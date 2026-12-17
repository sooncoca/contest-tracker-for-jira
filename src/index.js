import Resolver from '@forge/resolver';
import { storage } from '@forge/api';
const resolver = new Resolver();
const KEY='contests';
resolver.define('getContests', async () => (await storage.get(KEY)) || []);
resolver.define('addContest', async ({payload}) => {
  const list=(await storage.get(KEY))||[];
  const item={id:Date.now().toString(), name:payload.name, deadline:payload.deadline, prize:payload.prize||'', url:payload.url||'', status:'preparing'};
  list.push(item); list.sort((a,b)=>a.deadline.localeCompare(b.deadline));
  await storage.set(KEY,list); return list;
});
resolver.define('toggleStatus', async ({payload}) => {
  const list=(await storage.get(KEY))||[];
  const it=list.find(x=>x.id===payload.id); if(it) it.status=it.status==='submitted'?'preparing':'submitted';
  await storage.set(KEY,list); return list;
});
export const handler = resolver.getDefinitions();
