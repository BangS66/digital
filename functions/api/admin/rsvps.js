import {json,isAdmin} from '../_utils.js';
export async function onRequestGet({request,env}){if(!await isAdmin(request,env.SESSION_SECRET))return json({error:'Unauthorized'},401);const {results}=await env.DB.prepare('SELECT name,attendance,guest_count,created_at FROM rsvps ORDER BY id DESC').all();return json({rsvps:results});}
