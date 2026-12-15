import {strict as assert} from 'node:assert';
import {defaultNotice,noticeSchema} from './lib/site-notice.ts';
assert.equal(noticeSchema.parse(undefined).demoOnly,false);
assert.equal(defaultNotice.enabled,false);
assert.equal(defaultNotice.demoOnly,false);
assert.equal(noticeSchema.safeParse({...defaultNotice,imageUrl:'javascript:alert(1)'}).success,false);
assert.equal(noticeSchema.safeParse({...defaultNotice,imageUrl:'/api/v1/notice-image?id=11111111-1111-1111-1111-111111111111'}).success,true);
console.log('Retired launch notice defaults and legacy schema: 5 checks passed');
