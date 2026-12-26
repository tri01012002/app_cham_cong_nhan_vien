import {B,C,line,sub,dis,ic,icd,W,iff,each,S,scroll,avatar,nav,sheet,row,lib,page,I} from './base.mjs';
import {empty} from './timesheet.mjs';import {mock} from './mock.mjs';
const av=(p,s,f)=>`<span style="position: relative; flex-shrink: 0"><span aria-hidden="true" style="width: ${s}px; height: ${s}px; border-radius: 50%; background: ${C}; color: ${B}; border: 1px solid ${line}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-size: ${f}px; font-weight: 600">{{ ${p}.initials }}</span>${iff(p+'.online',`<span style="position: absolute; right: 0; bottom: 0; width: 13px; height: 13px; box-sizing: border-box; border-radius: 50%; background: ${B}; border: 2px solid #FFFFFF"></span>`)}</span>`;
const list=`<header style="padding: 48px 20px 0; flex-shrink: 0"><h1 style="margin: 0; font-size: 24px; line-height: 34px; font-weight: 700">Tin nhắn</h1><label style="margin-top: 10px; display: flex; align-items: center; gap: 10px; border: 1px solid ${line}; border-radius: 12px; padding-left: 14px">${ic('search',19)}<input type="text" aria-label="Tìm kiếm cuộc trò chuyện" value="{{ q }}" onChange="{{ setQ }}" placeholder="Tìm kiếm cuộc trò chuyện" style="${S.input}; font-size: 15px">${iff('hasQ',`<button type="button" aria-label="Xóa nội dung tìm kiếm" onClick="{{ clearQ }}" style="${S.icon}">${ic('x',18)}</button>`,false)}</label></header><main style="${scroll}; padding: 8px 20px">${each('convs','c',`<button type="button" onClick="{{ c.open }}" style="${S.bare}; display: flex; align-items: center; gap: 12px; padding: 13px 0; border-bottom: 1px solid ${line}">${av('c',50,16)}<span style="flex: 1; min-width: 0"><span style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px"><span style="font-size: 16px; line-height: 23px; font-weight: 600">{{ c.title }}</span><span style="font-size: 12px; color: ${sub}; flex-shrink: 0">{{ c.time }}</span></span><span style="display: flex; align-items: center; gap: 8px"><span style="flex: 1; min-width: 0; font-size: 14px; line-height: 21px; color: {{ c.ink }}; font-weight: {{ c.weight }}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ c.last }}</span>${iff('c.unread',`<span aria-label="tin chưa đọc" style="min-width: 20px; height: 20px; box-sizing: border-box; padding: 0 5px; border-radius: 10px; background: ${B}; color: #FFFFFF; font-size: 12px; line-height: 20px; font-weight: 600; text-align: center">{{ c.unread }}</span>`)}</span></span></button>`,4)}${iff('noConv',empty('msg','{{ emptyTitle }}','{{ emptyText }}'),false)}</main>${nav('message')}`;
const bubble=(m)=>`<div style="display: flex; flex-direction: column; align-items: {{ m.side }}; gap: 3px"><div style="max-width: 280px; box-sizing: border-box; background: {{ m.bg }}; color: {{ m.fg }}; border: {{ m.bd }}; border-radius: {{ m.rad }}; padding: 10px 14px; font-size: 15px; line-height: 22px; overflow-wrap: anywhere">${iff('m.img',`<span style="display: flex; align-items: center; justify-content: center; width: 200px; height: 130px; border-radius: 10px; background: ${C}; margin-bottom: 6px">${ic('image',32)}</span>`,false)}${iff('m.doc',`<span style="display: flex; align-items: center; gap: 8px">${ic('file',20,W)}<span>{{ m.text }}</span></span>`,false)}${iff('m.plain','<span>{{ m.text }}</span>')}</div>${iff('m.failed',`<button type="button" onClick="{{ m.resend }}" style="${S.text}; min-height: 44px; margin: -8px 0; padding: 0; font-size: 13px">${ic('alert',15)}Gửi thất bại. Gửi lại</button>`,false)}${iff('m.sent',`<span style="font-size: 12px; line-height: 17px; color: ${sub}">{{ m.meta }}</span>`)}</div>`;
const chat=`<header style="padding: 48px 20px 10px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid ${line}; flex-shrink: 0"><button type="button" aria-label="Quay lại" onClick="{{ backList }}" style="${S.icon}; margin-left: -10px">${ic('left',24)}</button>${av('cur',42,14)}<div style="flex: 1; min-width: 0; padding-left: 4px"><h1 style="margin: 0; font-size: 17px; line-height: 23px; font-weight: 600">{{ cur.title }}</h1><div style="font-size: 12px; line-height: 17px; color: ${sub}">{{ cur.state }}</div></div></header><main ref="{{ box }}" style="${scroll}; padding: 16px 20px; display: flex; flex-direction: column; gap: 14px">${each('groups','g',`<div style="align-self: center; font-size: 12px; color: ${sub}; background: ${C}; border-radius: 10px; padding: 3px 12px">{{ g.day }}</div>${each('g.items','m',bubble('m'),3)}`,2)}${iff('noMsg',empty('msg','Chưa có tin nhắn','Hãy gửi lời nhắn đầu tiên của bạn.'),false)}</main>${iff('attach',`<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding: 12px 20px 4px; flex-shrink: 0"><button type="button" onClick="{{ sendImg }}" style="${S.sec}; font-size: 15px">${ic('image',20)}Gửi hình ảnh</button><button type="button" onClick="{{ sendDoc }}" style="${S.sec}; font-size: 15px">${ic('file',20)}Gửi tài liệu</button></div>`,false)}<form onSubmit="{{ submit }}" style="margin: 0; padding: 10px 16px 28px 12px; display: flex; align-items: center; gap: 6px; flex-shrink: 0"><button type="button" aria-label="Đính kèm" onClick="{{ toggleAttach }}" style="${S.icon}">${ic('clip',22)}</button><div style="flex: 1; min-width: 0; background: ${C}; border-radius: 12px; padding: 0 14px; display: flex"><input type="text" aria-label="Nội dung tin nhắn" value="{{ draft }}" onChange="{{ setDraft }}" placeholder="Nhập tin nhắn" style="${S.input}; font-size: 15px"></div><button type="submit" aria-label="Gửi" style="${S.icon}; width: 48px; height: 48px; background: ${B}; margin-left: 4px">${ic('send',20,W)}</button></form>`;
const js=`${lib}
const DATA = ${JSON.stringify(mock.conversations)};
const plain = (x) => x.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd');
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.box = (el) => { this.el = el; };
    this.state = { convs: DATA, view: 'list', id: 'bql', q: '', draft: '', attach: false, ...(/*INIT*/{}) };
  }
  componentDidMount() { this.down(); }
  componentDidUpdate(p, o) { if (o && (o.convs !== this.state.convs || o.view !== this.state.view)) this.down(); }
  down() { if (this.el) this.el.scrollTop = this.el.scrollHeight; }
  edit(id, fn) { this.setState((s) => ({ convs: s.convs.map((c) => c.id === id ? { ...c, ...fn(c) } : c) })); }
  mark(id, key, st) { this.edit(id, (c) => ({ messages: c.messages.map((m) => m[6] === key ? [m[0], m[1], m[2], m[3], st, m[5], m[6]] : m) })); }
  deliver(id, key) { setTimeout(() => this.mark(id, key, 'Đã gửi'), 700); setTimeout(() => this.mark(id, key, 'Đã xem'), 1900); }
  send(text, type) {
    const id = this.state.id, key = 'k' + Date.now();
    if (!text.trim()) return;
    this.edit(id, (c) => ({ time: '08:26', messages: [...c.messages, ['Hôm nay', 'me', text.trim(), '08:26', 'Đang gửi', type, key]] }));
    this.setState({ draft: '', attach: false });
    this.deliver(id, key);
  }
  renderVals() {
    const s = this.state, q = plain(s.q.trim());
    const text = (m) => m[5] === 'img' ? 'Hình ảnh' : m[2];
    const found = s.convs.filter((c) => !q || plain(c.name + ' ' + c.messages.map(text).join(' ')).includes(q));
    const cur = s.convs.find((c) => c.id === s.id) || DATA[0], groups = [];
    cur.messages.forEach((m, i) => {
      let g = groups[groups.length - 1];
      if (!g || g.day !== m[0]) groups.push(g = { day: m[0], items: [] });
      const me = m[1] === 'me', img = m[5] === 'img', doc = m[5] === 'doc', failed = m[4] === 'Lỗi';
      g.items.push({ text: m[2], img, doc, plain: !doc, failed, sent: !failed, meta: m[3] + (me ? ' · ' + m[4] : ''), side: me ? 'flex-end' : 'flex-start', bg: me ? '${B}' : '${C}', fg: me ? '#FFFFFF' : '#000000', bd: failed ? '2px dashed ${C}' : 'none', rad: me ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
        resend: () => { const key = 'r' + i; this.edit(cur.id, (c) => ({ messages: c.messages.map((x, j) => j === i ? [x[0], x[1], x[2], '08:26', 'Đang gửi', x[5], key] : x) })); this.deliver(cur.id, key); } });
    });
    return { list: s.view === 'list', chat: s.view === 'chat', q: s.q, hasQ: !!s.q, setQ: (e) => this.setState({ q: e.target.value }), clearQ: () => this.setState({ q: '' }),
      convs: found.map((c) => { const m = c.messages[c.messages.length - 1]; return { title: c.name, initials: c.initials, online: c.online, time: c.time, unread: c.unread, weight: c.unread ? 600 : 400, ink: c.unread ? '#000000' : '${sub}', last: m ? (m[1] === 'me' ? 'Bạn: ' : '') + text(m) : 'Chưa có tin nhắn', open: () => { this.edit(c.id, () => ({ unread: 0 })); this.setState({ view: 'chat', id: c.id }); } }; }),
      noConv: !found.length, emptyTitle: q ? 'Không tìm thấy' : 'Chưa có tin nhắn', emptyText: q ? 'Không có cuộc trò chuyện nào khớp với nội dung tìm kiếm.' : 'Tin nhắn từ công ty sẽ xuất hiện tại đây.',
      cur: { title: cur.name, initials: cur.initials, online: cur.online, state: cur.online ? 'Đang hoạt động' : 'Không hoạt động' }, groups, noMsg: !cur.messages.length, box: this.box,
      backList: () => this.setState({ view: 'list', attach: false }), draft: s.draft, setDraft: (e) => this.setState({ draft: e.target.value }), attach: s.attach, toggleAttach: () => this.setState({ attach: !s.attach }),
      submit: (e) => { e.preventDefault(); this.send(s.draft, ''); }, sendImg: () => this.send('hinh-anh.jpg', 'img'), sendDoc: () => this.send('tai-lieu.pdf', 'doc') };
  }
}`;
export const chatPage=(title,init={})=>page({title,body:iff('list',list)+iff('chat',chat,false),js,init});
export const chatFail=()=>chatPage('Tin nhắn gửi thất bại',{view:'chat',convs:mock.conversations.map(c=>c.id!=='bql'?c:{...c,unread:0,messages:[...c.messages,['Hôm nay','me','Dạ em chuẩn bị phòng ngay ạ.','08:24','Lỗi']]})});
