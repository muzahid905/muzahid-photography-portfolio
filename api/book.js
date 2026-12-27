// Optional booking storage. Set DATABASE_URL (Neon/Postgres) in Vercel env to enable.
// Without it, returns ok:false and the form still works via WhatsApp.
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({ok:false,error:'POST only'});
  const b=req.body||{};
  if(!b.name||!b.phone) return res.status(400).json({ok:false,error:'name and phone required'});
  if(!process.env.DATABASE_URL) return res.status(200).json({ok:false,stored:false,reason:'DATABASE_URL not set'});
  try{
    const {neon}=await import('@neondatabase/serverless').catch(()=>({neon:null}));
    if(!neon) return res.status(200).json({ok:false,stored:false,reason:'install @neondatabase/serverless to enable storage'});
    const sql=neon(process.env.DATABASE_URL);
    await sql`CREATE TABLE IF NOT EXISTS bookings(id SERIAL PRIMARY KEY,name TEXT,phone TEXT,event_type TEXT,date TEXT,location TEXT,details TEXT,created_at TIMESTAMPTZ DEFAULT now())`;
    await sql`INSERT INTO bookings(name,phone,event_type,date,location,details) VALUES(${b.name},${b.phone},${b.eventType||''},${b.date||''},${b.location||''},${b.details||''})`;
    return res.status(200).json({ok:true,stored:true});
  }catch(e){ return res.status(200).json({ok:false,stored:false,error:String(e.message||e)}); }
}
