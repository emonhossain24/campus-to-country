import {z} from 'zod';

// Legacy settings keep this shape for backwards compatibility. Public demo mode is retired.
export const defaultNotice={enabled:false,demoOnly:false,title:'Welcome to Campus to Country',message:'',imageUrl:'',version:'notice-disabled-2026-12'};
export const noticeSchema=z.object({enabled:z.boolean(),demoOnly:z.boolean(),title:z.string().min(1).max(160),message:z.string().max(4000),imageUrl:z.string().refine(v=>!v||/^\/api\/v1\/notice-image\?id=[a-f0-9-]{36}$/.test(v),'Upload a notice image'),version:z.string().min(1).max(100)}).default(defaultNotice);
