import {blockedAction} from '@/lib/site-customization';
import {NextResponse} from 'next/server';
import {readSiteSettings} from '@/lib/site-settings-server';
import {disabledPage} from '@/lib/site-settings';
import {admin} from '@/lib/backend';
export async function proxy(req:Request){const path=new URL(req.url).pathname;if(!path.startsWith('/api/v1/'))return NextResponse.next();const state=await readSiteSettings();const rule=blockedAction(state.settings.customization.actionRules,path,req.method);if(rule){try{await admin(req)}catch{return Response.json({error:rule.message||'This action is paused by the administrator.'},{status:423,headers:{'Cache-Control':'no-store'}})}}if(/\/admin(?:\/|$)/.test(path)||path.startsWith('/api/v1/auth')||path.startsWith('/api/v1/account')||path.includes('/payments/callback'))return NextResponse.next();const module=path.startsWith('/api/v1/bank/')?'/visafund':path.startsWith('/api/v1/mentorship')?'/counseling':path.startsWith('/api/v1/library')||path.startsWith('/api/v1/timer')?'/ielts':path.startsWith('/api/v1/workspace')||path.startsWith('/api/v1/records')?'/applicant/dashboard':null;if(module){const message=disabledPage(state.settings,module);if(message){try{await admin(req)}catch{return Response.json({error:message},{status:423,headers:{'Cache-Control':'no-store'}})}}}return NextResponse.next()}
export const config={matcher:'/api/v1/:path*'};
