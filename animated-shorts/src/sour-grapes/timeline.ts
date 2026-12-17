export const FPS = 15;

// The pauses belong to the picture edit. Voice alignment can replace them later.
function shot(id:string,seconds:number,still:number,...lines:string[]) {
  const weight = (line:string) => Math.max(32,line.length);
  const total = lines.reduce((sum,l)=>sum+weight(l),0);
  let cursor = 0;
  const captions = lines.map(text=>{
    const at = Math.round((.13 + cursor/total*(seconds-.28))*FPS)/FPS;
    cursor += weight(text);
    return {at,text};
  });
  return {id,seconds,still,captions};
}
export const SHOTS = [
  shot('third-bowl',8,.62,
    'Bố tôi bảo bát nào mà chẳng để ăn cơm.',
    'Vậy mà mười bảy năm sau, ông vẫn nhớ',
    'nó nằm ở hàng nào, trên cái kệ nào.'),
  shot('long-way',9,.49,
    'Năm hai mươi tuổi, tan ca ở nhà in,',
    'bố đi vòng thêm gần ba cây số',
    'để được đi ngang cửa một xưởng gốm.'),
  shot('colour-study',9,.55,
    'Có hôm về nhà, ông xé cả mép lịch,',
    'pha xanh với một chút vàng, thêm tí đen.',
    'Vẫn chưa ra được cái màu dưới đáy bát.'),
  shot('first-letter',8,.43,
    'Mùa ấy xưởng nhận sáu người học việc.',
    'Trượt lần đầu, bố xin lại tờ đơn.',
    'Ông sợ mình viết địa chỉ khó đọc.'),
  shot('second-letter',9,.38,
    'Lần thứ hai, chính tay ông thợ cả trả đơn.',
    '“Cháu về đi. Đủ người rồi.”',
    'Hôm ấy, bố về nhà bằng đường thẳng.'),
  shot('drain',9,.75,
    'Bà nội hỏi có chờ đợt sau nữa không.',
    'Bố bảo, “Mấy cái bát ấy mà,',
    'nhìn kỹ thì màu men cũng đục.”'),
  shot('vine',8,.55,
    'Trong truyện ngụ ngôn của Aesop,',
    'một con cáo đói bắt gặp chùm nho',
    'chín mọng trên giàn.'),
  shot('leap',7,.702,
    'Nó lấy đà. Nhảy. Hụt.',
    'Lùi xa hơn một chút, nó thử lại.',
    'Vẫn thiếu đúng một gang tay.'),
  shot('verdict',8,.65,
    'Trước khi bỏ đi, nó buông một câu.',
    '“Nho còn xanh thế kia. Chua lắm.”',
    'Tôi cứ thắc mắc, nó nói cho ai nghe?'),
  shot('taste',9,.84,
    'Quanh đó làm gì có con cáo nào khác.',
    'Và từ lúc nhìn thấy chùm nho đến lúc đi,',
    'nó đã nếm được quả nào đâu?'),
  shot('reach',9,.58,
    'Thứ duy nhất nó vừa biết thêm',
    'là chân mình nhảy được bao cao.',
    'Sao điều nó kết luận lại là vị của nho?'),
  shot('elster',10,.63,
    'Triết gia Jon Elster gọi đây là sở thích thích nghi.',
    'Đôi khi điều ta có thể với tới',
    'âm thầm uốn lại cả điều ta muốn.'),
  shot('washing-up',10,.44,
    'Cũng có thể bố đã hết thích gốm thật.',
    'Mười bảy năm, ai mà chẳng đổi ý.',
    'Rồi một tối, đang rửa bát, bố hỏi tôi…'),
  shot('drawing',9,.60,
    '“Con vẽ gì mà tẩy thủng cả giấy thế?”',
    'Tôi bảo lớp sắp đi làm gốm.',
    'Tôi muốn nặn cho bà một cái bát.'),
  shot('inheritance',10,.68,
    '“Dào, mấy cái bát ấy mà…”',
    'Tôi úp tờ giấy xuống. Bố im bặt.',
    '“Sao con không vẽ tiếp?”',
    '“Con tưởng bố bảo nó có gì hay đâu.”'),
  shot('paper',10,.55,
    'Câu nói đã giúp một chàng trai hai mươi tuổi',
    'đi qua một buổi chiều bẽ mặt,',
    'suýt nữa thành lời khuyên cho con gái ông.'),
  shot('experiment',9,.53,
    'Nếu ngày mai có người hạ giàn nho xuống,',
    'con cáo có còn quay đi không?',
    'Tôi đem câu ấy hỏi bố.'),
  shot('detour',9,.62,
    'Sáng chủ nhật, bố rủ tôi đi đường vòng.',
    'Ông đi chậm dần. Tới đầu một con ngõ,',
    'bố đếm từng căn nhà bên tay trái.'),
  shot('address',9,.52,
    'Đến tiệm sửa khóa, bố bỗng chỉ tay.',
    '“Hồi ấy, cái bát xanh nằm ngay kia kìa.',
    'Chỗ treo chìa khóa xe máy ấy.”'),
  shot('glaze',9,.60,
    '“Bố bảo men đục cơ mà?”',
    '“Ừ. Nhưng con phải nhìn lúc có nắng.',
    'Ở dưới đáy, nó trong như nước giếng.”'),
  shot('permission',9,.62,
    'Ra đến chợ, có quầy cho khách nặn thử.',
    'Bố hỏi cô bán hàng một câu rất khẽ.',
    '“Người lớn ngồi đây có kỳ không cô?”'),
  shot('wheel',11,.54,
    'Mười phút thôi. Chẳng ai chấm điểm.',
    'Nếu biết chắc chẳng bao giờ thành thợ gốm,',
    'bố có còn muốn ngồi đây',
    'làm việc này thêm mười phút nữa không?'),
  shot('witness',8,.56,
    'Cái bát đầu tiên sụm xuống.',
    'Tôi vội bảo, “Không sao đâu bố.',
    'Ở nhà mình cũng nhiều bát rồi.”'),
  shot('more',9,.65,
    'Bố gật đầu. “Ừ, nhà mình đủ bát rồi.”',
    'Rồi ông quay sang cô bán hàng.',
    '“Cô cho tôi xin thêm ít đất.”'),
];
// Plates interrupt the 3D shot list without consuming a camera in their act.
const nextCamera = [0,0,0,0];
let nextFrame = 0;
export const spans = SHOTS.map((shot,index)=>{
  const act = Math.floor(index/6);
  const plate = shot.id==='elster' || shot.id==='experiment';
  const camera = plate ? null : nextCamera[act]++;
  const from = nextFrame;
  const frames = shot.seconds*FPS;
  nextFrame += frames;
  return {...shot,act,camera,from,frames};
});
export const totalFrames = spans[spans.length-1].from + spans[spans.length-1].frames;
export const sampleCue = (shot:typeof spans[number],frame:number) =>
  frame<0 || frame>=shot.frames ? '' :
  [...shot.captions].reverse().find(c=>frame>=Math.round(c.at*FPS))?.text ?? '';
