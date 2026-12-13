// Read-only retrieval of the immutable L1 reference. Never exposes the archive to public visitors.
import syncHandler from './sync.js';

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store, max-age=0');
  if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
  // Reuse the existing cloud admin-session verification for this browser and L1.
  let status=200,payload=null;
  const capture={setHeader(){},status(n){status=n;return this;},json(v){payload=v;return this;},end(){return this;}};
  try {
    await syncHandler({method:'GET',query:{store:'loja1'},headers:req.headers,socket:req.socket},capture);
    if(status!==200||!payload?.success)return res.status(503).json({error:'Não foi possível verificar a sessão administrativa'});
    if(!payload.pcAdminActive||Number(payload.pcAdminUntil)<=Date.now())return res.status(403).json({error:'Acesso administrativo necessário'});
    const raw=process.env.L1_DECEMBER_2026_REFERENCE_V1;
    if(!raw)return res.status(503).json({error:'Espelho indisponível'});
    const reference=JSON.parse(raw);
    if(reference.yearMonth!=='2026-12'||reference.storeId!=='loja1'||Object.keys(reference.days||{}).length!==31)return res.status(503).json({error:'Espelho inválido'});
    return res.status(200).json({reference});
  }catch(e){return res.status(503).json({error:'Espelho indisponível'});}
}
