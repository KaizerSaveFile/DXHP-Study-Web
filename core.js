(() => {
  'use strict';

  const KEYS = {
    EXAMS: 'uniprep_exams_v2',
    KNOWLEDGE: 'uniprep_knowledge_v2',
    MASTERED: 'uniprep_kn_mastered_v2',
    HISTORY: 'uniprep_history_v2',
    MISTAKES: 'uniprep_mistakes_v2',
    SETTINGS: 'uniprep_settings_v2'
  };

  const DEFAULT_EXAMS = [
    {
      id: 'demo_physics_1',
      title: 'Cơ Học & Năng Lượng (Trắc nghiệm + Tự luận)',
      subject: 'Vật Lý',
      timeLimit: 15,
      source: 'admin',
      description: 'Đề mẫu kết hợp Trắc nghiệm, Tự luận chỉ đáp án và Tự luận công thức + đáp án.',
      createdAt: Date.now() - 86400000,
      questions: [
        {
          id: 'q_phy_1', type: 'mcq',
          question: 'Một vật khối lượng $m = 2\\text{ kg}$ chịu tác dụng của hợp lực không đổi $F = 10\\text{ N}$. Gia tốc của vật là:',
          options: ['$2\\text{ m/s}^2$', '$5\\text{ m/s}^2$', '$20\\text{ m/s}^2$', '$0.2\\text{ m/s}^2$'],
          answer: 'B', formula: '',
          explanation: 'Áp dụng định luật II Newton: $a = \\frac{F}{m} = \\frac{10}{2} = 5\\text{ m/s}^2$.'
        },
        {
          id: 'q_phy_2', type: 'essay',
          question: 'Một vật khối lượng $m = 4\\text{ kg}$ chuyển động với vận tốc $v = 5\\text{ m/s}$. Viết công thức tính động năng và tìm giá trị động năng (J).',
          options: [], formula: 'Wd = 1/2*m*v^2 | 1/2*m*v^2 | Wd = 0.5*m*v^2', answer: '50 J | 50J | 50',
          explanation: 'Công thức động năng: $W_đ = \\frac{1}{2}mv^2 = 0.5 \\cdot 4 \\cdot 5^2 = 50\\text{ J}$.'
        },
        {
          id: 'q_phy_3', type: 'essay_answer',
          question: 'Một vật rơi tự do từ độ cao $h = 20\\text{ m}$ xuống đất, lấy $g = 10\\text{ m/s}^2$. Vận tốc ngay trước khi chạm đất bằng bao nhiêu m/s?',
          options: [], formula: '', answer: '20 m/s | 20m/s | 20',
          explanation: 'Áp dụng $v = \\sqrt{2gh} = \\sqrt{2 \\cdot 10 \\cdot 20} = 20\\text{ m/s}$.'
        }
      ]
    },
    {
      id: 'demo_math_1',
      title: 'Giải Tích Cơ Bản — Đạo Hàm & Tích Phân',
      subject: 'Toán Học',
      timeLimit: 20,
      source: 'admin',
      description: 'Ôn tập công thức đạo hàm, nguyên hàm và bài tập điền nhanh đáp án.',
      createdAt: Date.now() - 43200000,
      questions: [
        {
          id: 'q_math_1', type: 'mcq',
          question: 'Giá trị của tích phân $I = \\int_0^1 3x^2\\,dx$ bằng:',
          options: ['$1$', '$3$', '$\\frac{1}{3}$', '$0$'],
          answer: 'A', formula: '',
          explanation: 'Ta có $\\int_0^1 3x^2\\,dx = \\left.x^3\\right|_0^1 = 1$.'
        },
        {
          id: 'q_math_2', type: 'essay',
          question: 'Cho hàm số $f(x) = x^3 - 6x + 1$. Viết biểu thức đạo hàm $f\'(x)$ và tính $f\'(2)$.',
          options: [], formula: "f'(x) = 3*x^2 - 6 | 3*x^2 - 6", answer: '6',
          explanation: "Ta có $f'(x) = 3x^2 - 6$. Tại $x = 2$: $f'(2) = 3(2)^2 - 6 = 6$."
        },
        {
          id: 'q_math_3', type: 'essay_answer',
          question: 'Tìm giá trị cực tiểu của hàm số $y = x^2 - 4x + 7$.',
          options: [], formula: '', answer: '3 | y = 3',
          explanation: '$y = (x - 2)^2 + 3 \\ge 3$, đạt GTNN bằng $3$ tại $x = 2$.'
        }
      ]
    }
  ];

  const DEFAULT_KNOWLEDGE = [
    {
      id: 'kn_math_deriv', title: 'Bảng Công Thức Đạo Hàm & Nguyên Hàm Trọng Tâm',
      subject: 'Toán Học', topic: 'Giải tích', tags: ['Cốt lõi', 'Hay ra thi'], createdAt: Date.now() - 90000000,
      content: `## 1. Đạo hàm cơ bản
- $(x^n)' = n x^{n-1}$ và $(u^n)' = n u^{n-1} \\cdot u'$
- $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$, $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$
- $(e^x)' = e^x$, $(a^x)' = a^x \\ln a$, $(\\ln x)' = \\frac{1}{x}$

## 2. Nguyên hàm thường gặp
$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\ne -1) \\qquad \\int \\frac{1}{x}\\,dx = \\ln|x| + C$$
!! **Lưu ý mất điểm:** Khi lấy nguyên hàm hàm hợp $(ax+b)$ luôn phải chia cho hệ số $a$.`
    },
    {
      id: 'kn_math_trig', title: 'Công Thức Lượng Giác Cần Nhớ',
      subject: 'Toán Học', topic: 'Lượng giác', tags: ['Nền tảng'], createdAt: Date.now() - 80000000,
      content: `## Hệ thức cơ bản & Góc nhân đôi
- $\\sin^2 x + \\cos^2 x = 1$ và $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$
- $\\sin 2x = 2\\sin x\\cos x$
- $\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$
$$\\sin^2 x = \\frac{1 - \\cos 2x}{2} \\qquad \\cos^2 x = \\frac{1 + \\cos 2x}{2}$$`
    },
    {
      id: 'kn_phy_mech', title: 'Động Lực Học & Các Định Luật Bảo Toàn',
      subject: 'Vật Lý', topic: 'Cơ học', tags: ['Trọng tâm', 'Công thức'], createdAt: Date.now() - 70000000,
      content: `## 1. Lực & Định luật II Newton
- Hợp lực: $\\vec{F} = m\\vec{a} \\Rightarrow a = \\frac{F}{m}$
- Ma sát trượt: $F_{ms} = \\mu N$, Lực hấp dẫn: $F_{hd} = G\\frac{m_1 m_2}{r^2}$

## 2. Công & Cơ năng
- Công: $A = F \\cdot s \\cdot \\cos\\alpha$, Động năng: $W_đ = \\frac{1}{2}mv^2$, Thế năng: $W_t = mgh$
!! **Mẹo nhớ:** Không có ma sát thì cơ năng $W = W_đ + W_t$ được bảo toàn.`
    },
    {
      id: 'kn_chem_core', title: 'Công Thức Tính Nhanh Số Mol & Nồng Độ',
      subject: 'Hóa Học', topic: 'Hóa đại cương', tags: ['Nền tảng', 'Tính toán'], createdAt: Date.now() - 60000000,
      content: `## 1. Tính số mol ($n$)
- $n = \\frac{m}{M}$, theo thể tích khí (ĐKC $25^\\circ\\text{C}, 1\\text{ bar}$): $n = \\frac{V}{24.79}$
- Theo nồng độ mol: $n = C_M \\cdot V_{\\text{dd (lít)}}$

## 2. Nồng độ dung dịch
$$C\\% = \\frac{m_{\\text{ct}}}{m_{\\text{dd}}} \\cdot 100\\% \\qquad C_M = \\frac{n}{V}$$`
    }
  ];

  // Upgraded AI Prompts (Generates clean sequential text + KaTeX tables + TỔNG ĐÁP ÁN)
  const AI_PROMPTS = {
    mixed: `Hãy đọc toàn bộ tài liệu/đề cương tôi gửi kèm, TỰ GIẢI chính xác từng câu và chuyển đổi sang ĐÚNG định dạng Text chuẩn sau để nhập vào web UniPrep Studio (chỉ xuất nội dung đề trong 1 khối code text thuần, KHÔNG thêm lời mở đầu, KHÔNG thêm lời kết):

1. ĐỐI VỚI CÂU TRẮC NGHIỆM:
Câu 1: [Tên mục/chủ đề nếu có] [Nội dung câu hỏi, công thức đặt trong $...$]
A. [Lựa chọn A]
B. [Lựa chọn B]
C. [Lựa chọn C]
D. [Lựa chọn D]
Giải thích: [Giải thích ngắn gọn cách tính trong 1 dòng]

2. ĐỐI VỚI CÂU TRẢ LỜI NGẮN / TỰ LUẬN (chỉ cần đúng đáp án):
Câu 2: [Nội dung câu hỏi — nếu 1 bài có nhiều ý 1), 2), 3) hãy tách thành từng Câu riêng để web chấm từng ý]
Đáp án: [Đáp án chính | các cách viết hợp lệ cách nhau bởi dấu |, dùng dấu chấm thập phân, VD: 3.82; 1.74 | 3.82; 1.737]
Giải thích: [Tóm tắt cách giải trong 1 dòng]

3. ĐỐI VỚI CÂU TỰ LUẬN CẦN CẢ CÔNG THỨC & ĐÁP ÁN:
Câu 3: [Nội dung câu hỏi]
Công thức: [Viết dạng ASCII dễ gõ (+, -, *, /, ^, sqrt(), pi), cách nhau bởi dấu |, VD: Wd = 1/2*m*v^2 | 1/2*m*v^2]
Đáp án: [Đáp số cuối cùng cách nhau bởi dấu |, VD: 50 J | 50]
Giải thích: [Lời giải ngắn gọn]

... (đánh số Câu 1, Câu 2, Câu 3... liên tục từ đầu đến cuối đề) ...

TỔNG ĐÁP ÁN: 1B 4C 5A ... [Liệt kê ĐỦ toàn bộ đáp án đúng của các câu TRẮC NGHIỆM theo đúng số thứ tự Câu]

QUY TẮC BẮT BUỘC:
1. Mỗi câu cách nhau ĐÚNG 1 dòng trống. Bên trong cùng 1 câu KHÔNG được có dòng trống.
2. Nếu nhiều câu dùng chung 1 bảng số liệu, hãy viết bảng bằng LaTeX $$\\begin{array}{...}...\\end{array}$$ trên 1 dòng và lặp lại vào từng câu để không mất dữ liệu khi trộn đề.
3. KHÔNG đặt dấu * hay ghi "(đáp án đúng)" vào trong A., B., C., D. — tất cả đáp án đúng trắc nghiệm đưa xuống dòng TỔNG ĐÁP ÁN: ở cuối.
4. Giữ nguyên đầy đủ 100% số câu trong tài liệu, không tự ý cắt bớt. Nếu phát hiện lỗi đánh máy trong đề gốc, giữ nguyên đề và ghi chú ngắn ở dòng Giải thích:.

TÀI LIỆU / ĐỀ CƯƠNG CỦA TÔI:
[Đính kèm file hoặc dán nội dung vào đây]`,

    summary_key: `Hãy đọc toàn bộ câu hỏi trắc nghiệm trong tài liệu/đề cương tôi gửi, TỰ GIẢI chính xác từng câu và chuyển sang ĐÚNG định dạng chuẩn sau để nhập vào web (chỉ xuất trong 1 khối code text thuần, KHÔNG thêm lời mở đầu, KHÔNG thêm lời kết):

Câu 1: [Nội dung câu hỏi, công thức toán đặt trong $...$]
A. [Đáp án 1]
B. [Đáp án 2]
C. [Đáp án 3]
D. [Đáp án 4]
Giải thích: [Giải thích ngắn gọn 1 dòng]

Câu 2: [Nội dung câu hỏi tiếp theo]
A. [Đáp án 1]
B. [Đáp án 2]
C. [Đáp án 3]
D. [Đáp án 4]
Giải thích: [Giải thích ngắn gọn 1 dòng]

TỔNG ĐÁP ÁN: 1B 2A 3C ... [Liệt kê đủ đáp án đúng của toàn bộ câu theo đúng thứ tự]

Quy tắc bắt buộc:
1. Đánh số Câu 1, Câu 2... liên tục đến hết tài liệu, không tự ý cắt bớt.
2. Mỗi câu cách nhau 1 dòng trống; mỗi đáp án A., B., C., D. nằm trên 1 dòng riêng.
3. Nếu nhiều câu dùng chung 1 bảng số liệu, viết bảng bằng LaTeX $$\\begin{array}{...}...\\end{array}$$ trên 1 dòng vào từng câu.
4. KHÔNG đặt dấu * hay "(đáp án đúng)" trong A/B/C/D; toàn bộ đáp án đặt ở dòng TỔNG ĐÁP ÁN: cuối cùng.

TÀI LIỆU CỦA TÔI:
[Đính kèm file hoặc dán nội dung vào đây]`,

    review: `Bạn là AI Đối tác Kiểm tra chéo (Gemini / Claude Reviewer). Hãy rà soát toàn bộ bộ câu hỏi dưới đây:
1. Kiểm tra tính chính xác của từng câu hỏi, lời giải và dòng TỔNG ĐÁP ÁN (cũng như Công thức:/Đáp án: tự luận). Sửa lại ngay nếu tính sai.
2. Đảm bảo số lượng câu ở phần TỔNG ĐÁP ÁN khớp 100% với số lượng câu trắc nghiệm trong đề.
3. Với câu tự luận, bổ sung thêm các biến thể hợp lệ sau dấu |.
4. Xuất lại toàn bộ kết quả hoàn chỉnh trong 1 khối code text thuần (không lời mở đầu/kết) để tôi copy dán thẳng lên web.

NỘI DUNG CẦN RÀ SOÁT:
[Dán nội dung vào đây]`,

    knowledge: `Hãy tóm tắt đề cương sau thành các bài "Kiến thức cơ bản" ngắn gọn theo đúng định dạng JSON (chú ý escape \\ trong LaTeX thành \\\\):
[
  {
    "title": "Tên chủ đề kiến thức",
    "subject": "Tên môn học",
    "topic": "Tên chương",
    "tags": ["Cốt lõi", "Hay ra thi"],
    "content": "## 1. Công thức trọng tâm\\n- Công thức: $F = m \\\\cdot a$\\n$$W_đ = \\\\frac{1}{2}mv^2$$\\n!! **Lưu ý:** Ghi chú dễ sai."
  }
]

ĐỀ CƯƠNG CỦA TÔI:
[Dán đề cương vào đây]`
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function jsStringLiteral(str) {
    return encodeURIComponent(String(str ?? '')).replace(/'/g, '%27');
  }

  function formatRichText(str) {
    if (!str) return '';
    const parts = String(str).split(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g);
    return parts.map(p => ((p.startsWith('$$') && p.endsWith('$$')) || (p.startsWith('\\[') && p.endsWith('\\]'))) ? escapeHtml(p) : escapeHtml(p).replace(/\n/g, '<br>')).join('');
  }

  function formatKnowledgeContent(raw) {
    if (!raw) return '';
    const mathBlocks = [];
    const ph = String(raw).replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$[^$\n]+?\$)/g, m => {
      const id = `@@M_${mathBlocks.length}@@`;
      mathBlocks.push(m);
      return id;
    });
    const lines = ph.replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let inList = false;
    const close = () => { if (inList) { out.push('</ul>'); inList = false; } };
    const fmt = (t) => escapeHtml(t)
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-stone-900">$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-paper-soft font-mono text-xs text-stone-800">$1</code>');
    for (const l of lines) {
      const t = l.trim();
      if (!t) { close(); continue; }
      if (t.startsWith('## ')) { close(); out.push(`<h4 class="font-bold text-stone-900 text-sm sm:text-base mt-3.5 mb-1 border-l-3 border-pine-700 pl-2.5">${fmt(t.slice(3))}</h4>`); }
      else if (t.startsWith('!! ')) { close(); out.push(`<div class="my-2.5 px-3.5 py-2.5 rounded-xl bg-ochre-50 border border-ochre-200 text-xs sm:text-sm text-stone-700 leading-relaxed">${fmt(t.slice(3))}</div>`); }
      else if (t.startsWith('- ') || t.startsWith('• ')) { if (!inList) { out.push('<ul class="list-disc pl-5 space-y-1.5 text-sm text-stone-700 my-1.5">'); inList = true; } out.push(`<li class="leading-relaxed">${fmt(t.slice(2))}</li>`); }
      else { close(); out.push(`<p class="text-sm text-stone-700 leading-relaxed my-1.5">${fmt(t)}</p>`); }
    }
    close();
    let html = out.join('');
    mathBlocks.forEach((m, i) => { html = html.replace(`@@M_${i}@@`, escapeHtml(m)); });
    return html;
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement === 'undefined') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }, { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    } catch {}
  }

  function uid(prefix = 'id') { return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`; }
  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function showToast(msg, type = 'info') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const colors = { success: 'bg-pine-700 text-white', error: 'bg-rose-700 text-white', warning: 'bg-ochre-600 text-white', info: 'bg-stone-800 text-white' };
    const d = document.createElement('div');
    d.className = `${colors[type] || colors.info} px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all duration-300`;
    d.textContent = msg;
    c.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; setTimeout(() => d.remove(), 300); }, 3200);
  }

  function copyTextSafe(text, successMsg = 'Đã copy vào bộ nhớ tạm!') {
    if (!text) return;
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg, 'success');
      } catch {
        showToast('Trình duyệt chặn copy tự động.', 'warning');
      }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg, 'success')).catch(fallback);
    } else {
      fallback();
    }
  }

  function openConfirm(title, msg, onConfirm, okText = 'Đồng ý', isDanger = false) {
    const m = document.getElementById('confirm-modal');
    if (!m) return;
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = msg;
    const okBtn = document.getElementById('confirm-ok-btn');
    okBtn.textContent = okText;
    okBtn.className = isDanger ? 'px-4 py-2 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition' : 'px-4 py-2 rounded-xl text-sm font-semibold text-white bg-pine-700 hover:bg-pine-800 transition';
    const close = () => m.classList.add('hidden');
    okBtn.onclick = () => { close(); onConfirm(); };
    document.getElementById('confirm-cancel-btn').onclick = close;
    m.classList.remove('hidden');
  }

  // Safe Math & Smart Essay Grader
  const SafeMath = (() => {
    const FUNCS = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, abs: Math.abs, exp: Math.exp };
    const CONSTS = { pi: Math.PI, e: Math.E };
    function convertLatex(s) {
      let out = s;
      for (let i = 0; i < 3; i++) {
        out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))');
        out = out.replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)');
      }
      return out.replace(/\\cdot|\\times/g, '*').replace(/\\div/g, '/').replace(/\\pi/g, 'pi').replace(/\\left|\\right/g, '').replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\{/g, '(').replace(/\}/g, ')');
    }
    function preprocess(raw) {
      if (!raw) return '';
      let s = String(raw).trim().toLowerCase().replace(/\$/g, '');
      s = convertLatex(s).replace(/[×·]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, '');
      s = s.replace(/(\d)([a-z(])/g, '$1*$2').replace(/\)(\d|[a-z(])/g, ')*$1');
      return s;
    }
    function tokenize(expr) {
      const tokens = []; let i = 0;
      while (i < expr.length) {
        const ch = expr[i];
        if (/[0-9.]/.test(ch)) { const m = expr.slice(i).match(/^\d+(\.\d+)?/); if (!m) return null; tokens.push({ type: 'num', val: parseFloat(m[0]) }); i += m[0].length; }
        else if (/[a-z_]/.test(ch)) { const m = expr.slice(i).match(/^[a-z_][a-z0-9_]*/); if (!m) return null; tokens.push({ type: 'id', val: m[0] }); i += m[0].length; }
        else if ('+-*/^'.includes(ch)) { tokens.push({ type: 'op', val: ch }); i++; }
        else if (ch === '(') { tokens.push({ type: 'lparen' }); i++; }
        else if (ch === ')') { tokens.push({ type: 'rparen' }); i++; }
        else return null;
      }
      return tokens;
    }
    function extractVars(tokens) {
      const vars = new Set();
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t.type === 'id' && !(FUNCS[t.val] && tokens[i + 1]?.type === 'lparen') && !CONSTS.hasOwnProperty(t.val)) vars.add(t.val);
      }
      return vars;
    }
    function expandImplicitVarTokens(tokens, targetVars) {
      const res = [];
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        const isFunc = t.type === 'id' && FUNCS[t.val] && tokens[i + 1]?.type === 'lparen';
        if (t.type === 'id' && !isFunc && !CONSTS.hasOwnProperty(t.val) && !targetVars.has(t.val) && t.val.length > 1) {
          const chars = t.val.split('');
          if (chars.every(c => targetVars.has(c))) {
            chars.forEach((c, idx) => { if (idx > 0) res.push({ type: 'op', val: '*' }); res.push({ type: 'id', val: c }); });
            continue;
          }
        }
        res.push(t);
      }
      return res;
    }
    function evaluateTokens(tokens, env) {
      let pos = 0;
      const parseExpr = () => {
        let left = parseTerm();
        while (pos < tokens.length && tokens[pos].type === 'op' && (tokens[pos].val === '+' || tokens[pos].val === '-')) {
          const op = tokens[pos++].val, right = parseTerm(); left = op === '+' ? left + right : left - right;
        }
        return left;
      };
      const parseTerm = () => {
        let left = parseUnary();
        while (pos < tokens.length && tokens[pos].type === 'op' && (tokens[pos].val === '*' || tokens[pos].val === '/')) {
          const op = tokens[pos++].val, right = parseUnary();
          if (op === '/') { if (Math.abs(right) < 1e-12) throw new Error('div0'); left /= right; } else left *= right;
        }
        return left;
      };
      const parseUnary = () => (pos < tokens.length && tokens[pos].type === 'op' && (tokens[pos].val === '+' || tokens[pos].val === '-'))
        ? (tokens[pos++].val === '-' ? -parseUnary() : parseUnary()) : parsePower();
      const parsePower = () => {
        const base = parseAtom();
        if (pos < tokens.length && tokens[pos].type === 'op' && tokens[pos].val === '^') { pos++; return Math.pow(base, parseUnary()); }
        return base;
      };
      const parseAtom = () => {
        if (pos >= tokens.length) throw new Error('eof');
        const t = tokens[pos];
        if (t.type === 'num') { pos++; return t.val; }
        if (t.type === 'lparen') { pos++; const v = parseExpr(); if (tokens[pos]?.type !== 'rparen') throw new Error('rparen'); pos++; return v; }
        if (t.type === 'id') {
          if (CONSTS.hasOwnProperty(t.val)) { pos++; return CONSTS[t.val]; }
          if (FUNCS[t.val] && tokens[pos + 1]?.type === 'lparen') { pos += 2; const a = parseExpr(); if (tokens[pos]?.type !== 'rparen') throw new Error('rparen'); pos++; return FUNCS[t.val](a); }
          if (env.hasOwnProperty(t.val)) { pos++; return env[t.val]; }
          throw new Error('unknown');
        }
        throw new Error('unexpected');
      };
      const value = parseExpr();
      if (pos !== tokens.length || !Number.isFinite(value)) throw new Error('invalid');
      return value;
    }
    function areEquivalent(rawA, rawB) {
      const pA = preprocess(rawA), pB = preprocess(rawB);
      if (!pA || !pB) return false;
      if (pA === pB) return true;
      let tA = tokenize(pA), tB = tokenize(pB);
      if (!tA?.length || !tB?.length) return false;
      let varsA = extractVars(tA), varsB = extractVars(tB);
      tA = expandImplicitVarTokens(tA, varsB); tB = expandImplicitVarTokens(tB, varsA);
      varsA = extractVars(tA); varsB = extractVars(tB);
      if (varsA.size !== varsB.size) return false;
      for (const v of varsA) if (!varsB.has(v)) return false;
      const varList = Array.from(varsA), seeds = [1.731, 2.419, 3.197, 4.673];
      try {
        for (let s = 0; s < seeds.length; s++) {
          const env = {}; varList.forEach((v, idx) => { env[v] = seeds[s] + idx * 0.713; });
          const valA = evaluateTokens(tA, env), valB = evaluateTokens(tB, env);
          if (Math.abs(valA - valB) > 1e-6 * Math.max(1, Math.abs(valA), Math.abs(valB))) return false;
        }
        return true;
      } catch { return false; }
    }
    function evalNumeric(raw) {
      if (raw === null || raw === undefined) return null;
      const trimmed = String(raw).trim();
      if (/^[+-]?\d+(\.\d+)?e[+-]?\d+$/i.test(trimmed)) return Number(trimmed);
      const p = preprocess(trimmed);
      if (!p) return null;
      const tokens = tokenize(p);
      if (!tokens?.length || extractVars(tokens).size > 0) return null;
      try { return evaluateTokens(tokens, {}); } catch { return null; }
    }
    return { preprocess, areEquivalent, evalNumeric };
  })();

  const EssayGrader = {
    normText(s) {
      return String(s || '').trim().toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/(\d),(\d)/g, '$1.$2').replace(/[×·]/g, '*').replace(/\s+/g, '');
    },
    stripShortLhs(s, maxLen = 6) {
      const str = String(s || '');
      if (!str.includes('=')) return str;
      const [lhs, ...rest] = str.split('=');
      return lhs.trim().length <= maxLen ? rest.join('=').trim() : str;
    },
    matchFormula(userInput, acceptedSpec) {
      const u = String(userInput || '').trim();
      if (!u) return false;
      const variants = String(acceptedSpec || '').split('|').map(x => x.trim()).filter(Boolean);
      for (const target of variants) {
        if (SafeMath.preprocess(u) === SafeMath.preprocess(target)) return true;
        const uHasEq = u.includes('='), tHasEq = target.includes('=');
        if (uHasEq && tHasEq) {
          const [uL, ...uR] = u.split('='), [tL, ...tR] = target.split('=');
          if (this.normText(uL) === this.normText(tL) && SafeMath.areEquivalent(uR.join('='), tR.join('='))) return true;
        } else if (!uHasEq && tHasEq) {
          const [tL, ...tR] = target.split('=');
          if (tL.trim().length <= 6 && SafeMath.areEquivalent(u, tR.join('='))) return true;
        } else if (uHasEq && !tHasEq) {
          const [uL, ...uR] = u.split('=');
          if (uL.trim().length <= 6 && SafeMath.areEquivalent(uR.join('='), target)) return true;
        } else if (SafeMath.areEquivalent(u, target)) return true;
      }
      return false;
    },
    matchAnswer(userInput, acceptedSpec) {
      const u = String(userInput || '').trim();
      if (!u) return false;
      const uBare = this.stripShortLhs(u, 4);
      const variants = String(acceptedSpec || '').split('|').map(x => x.trim()).filter(Boolean);
      for (const target of variants) {
        const tBare = this.stripShortLhs(target, 4);
        if (this.normText(u) === this.normText(target) || this.normText(uBare) === this.normText(tBare)) return true;
        const nU = SafeMath.evalNumeric(uBare), nT = SafeMath.evalNumeric(tBare);
        if (nU !== null && nT !== null && Math.abs(nU - nT) <= 1e-4 * Math.max(1, Math.abs(nT))) return true;
        const unitRe = /^([+-]?\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?)\s*([a-zA-Z°/%²³^0-9]+)$/;
        const mU = uBare.match(unitRe), mT = tBare.match(unitRe);
        if (mU && mT) {
          const valU = SafeMath.evalNumeric(mU[1]), valT = SafeMath.evalNumeric(mT[1]);
          if (valU !== null && valT !== null && this.normText(mU[2]) === this.normText(mT[2]) && Math.abs(valU - valT) <= 1e-4 * Math.max(1, Math.abs(valT))) return true;
        }
      }
      return false;
    },
    grade(q, userFormula, userAnswer) {
      const hasFormula = q.type === 'essay' && Boolean(q.formula && q.formula.trim());
      const hasAnswer = Boolean(q.answer && q.answer.trim());
      const formulaMatched = hasFormula ? this.matchFormula(userFormula, q.formula) : true;
      const answerMatched = hasAnswer ? this.matchAnswer(userAnswer, q.answer) : true;
      return { isCorrect: (hasFormula || hasAnswer) ? (formulaMatched && answerMatched) : false, formulaMatched, answerMatched, hasFormula, hasAnswer };
    }
  };

  // Universal Parser
  const ExamParser = {
    parseSummaryKeyText(rawKeyText) {
      const text = String(rawKeyText || '').trim();
      const map = {};
      if (!text) return map;

      const pureLetters = text.replace(/[\s,;|\-]/g, '');
      if (/^[A-E]+$/i.test(pureLetters) && !/\d/.test(text)) {
        pureLetters.toUpperCase().split('').forEach((ch, idx) => { map[idx + 1] = ch; });
        return map;
      }

      const lines = text.replace(/\r\n/g, '\n').split('\n').map(l => l.trim()).filter(Boolean);
      let pendingNums = null;

      for (const line of lines) {
        if (/^(\d+\s+)+\d+$/.test(line)) {
          pendingNums = line.split(/\s+/).map(n => parseInt(n, 10));
          continue;
        }
        if (pendingNums && /^([A-E]\s+)*[A-E]$/i.test(line)) {
          const letters = line.toUpperCase().split(/\s+/);
          if (letters.length === pendingNums.length) {
            pendingNums.forEach((n, idx) => { map[n] = letters[idx]; });
            pendingNums = null;
            continue;
          }
        }
        pendingNums = null;

        const pairRe = /(?:[Cc][âÂ][Uu]\s*)?(\d+)\s*[:.\-\)]*\s*([A-E])(?=\s|$|[,;|.\-])/g;
        const matches = [...line.matchAll(pairRe)];
        if (matches.length >= 2) {
          matches.forEach(m => { map[parseInt(m[1], 10)] = m[2].toUpperCase(); });
          continue;
        }

        const singleM = line.match(/^(?:câu\s*)?(\d+)\s*[:.\-\)]\s*(.+)$/i);
        if (singleM) {
          const num = parseInt(singleM[1], 10), val = singleM[2].trim();
          map[num] = /^[A-E]$/i.test(val) ? val.toUpperCase() : val;
          continue;
        }

        if (matches.length === 1) {
          map[parseInt(matches[0][1], 10)] = matches[0][2].toUpperCase();
        }
      }
      return map;
    },

    buildSummaryKeyString(questions) {
      return (questions || [])
        .map((q, idx) => (q.type === 'mcq' && q.answer) ? `${idx + 1}${q.answer.toUpperCase()}` : '')
        .filter(Boolean)
        .join(' ');
    },

    expandInlineOptions(rawLines) {
      const out = [];
      for (const line of rawLines) {
        const inlineParts = line.split(/(?:\s{2,}|\t)(?=\*?[A-E]\s*[.:)])/);
        if (inlineParts.length >= 2 && /^\s*\*?[A-E]\s*[.:)]/.test(inlineParts[0])) {
          inlineParts.forEach(p => out.push(p.trim()));
        } else {
          out.push(line);
        }
      }
      return out;
    },

    parse(rawInput, externalSummaryKey = '') {
      const raw = String(rawInput || '').trim();
      if (!raw) return { meta: {}, questions: [], summaryMap: {}, warnings: [], errors: ['Nội dung đang trống.'] };

      if (raw.startsWith('{') || raw.startsWith('[')) {
        try {
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed) && Array.isArray(parsed.exams)) {
            return {
              isBundle: true, exams: parsed.exams,
              knowledge: Array.isArray(parsed.knowledge) ? parsed.knowledge : [],
              meta: { title: `Gói đồng bộ (${parsed.exams.length} đề)` },
              questions: parsed.exams[0]?.questions || [], summaryMap: {}, warnings: [], errors: []
            };
          }
          const meta = Array.isArray(parsed)
            ? { title: 'Đề nhập từ JSON', subject: 'Tổng hợp', timeLimit: 45, description: '' }
            : { title: parsed.title || 'Đề nhập từ JSON', subject: parsed.subject || 'Tổng hợp', timeLimit: Number(parsed.timeLimit) || 45, description: parsed.description || '' };
          const rawList = Array.isArray(parsed) ? parsed : (parsed.questions || []);
          const questions = rawList.map(item => this.normalizeQuestion(item)).filter(q => q.question);
          return { meta, questions, summaryMap: {}, warnings: [], errors: questions.length ? [] : ['Không tìm thấy câu hỏi hợp lệ.'] };
        } catch (err) {
          return { meta: {}, questions: [], summaryMap: {}, warnings: [], errors: ['Lỗi cú pháp JSON: ' + err.message] };
        }
      }

      const rawLines = this.expandInlineOptions(raw.replace(/\r\n/g, '\n').split('\n'));
      const meta = { title: '', subject: '', timeLimit: 45, description: '' };
      const questions = [], warnings = [], errors = [];
      const summaryLines = [];

      let current = null, activeField = null, sawBlankAfterContent = false, inSummaryBlock = false;
      let autoCounter = 0;

      const finalizeQuestion = () => {
        if (!current) return;
        if (!current.question.trim()) { current = null; activeField = null; sawBlankAfterContent = false; return; }
        const hasOptions = current.options.filter(Boolean).length >= 2;
        if (!current.type) current.type = hasOptions ? 'mcq' : (current.formula.trim() ? 'essay' : 'essay_answer');
        else if (current.type === 'essay' && !current.formula.trim() && current.answer.trim()) current.type = 'essay_answer';

        if (current.type === 'mcq') {
          current.answer = current.answer.trim().toUpperCase().replace(/[^A-E]/g, '').slice(0, 1);
        }

        questions.push({
          id: uid('q'),
          qNum: current.qNum || (++autoCounter),
          type: current.type,
          question: current.question.trim(),
          options: current.options.map(o => o.trim()),
          answer: current.answer.trim(),
          formula: current.formula.trim(),
          explanation: current.explanation.trim()
        });
        current = null; activeField = null; sawBlankAfterContent = false;
      };

      const ensureCurrent = (type = '', qNum = null) => {
        if (!current) current = { type, qNum, question: '', options: [], answer: '', formula: '', explanation: '' };
        else {
          if (type && !current.type) current.type = type;
          if (qNum && !current.qNum) current.qNum = qNum;
        }
      };

      for (let i = 0; i < rawLines.length; i++) {
        const line = rawLines[i];
        const trimmed = line.trim();

        if (!trimmed) {
          if (current && (current.options.length >= 2 || current.answer || current.formula)) sawBlankAfterContent = true;
          continue;
        }

        if (!current && !inSummaryBlock && trimmed.startsWith('@')) {
          const m = trimmed.match(/^@([A-Z]+)\s*:\s*(.*)$/i);
          if (m) {
            const k = m[1].toUpperCase(), v = m[2].trim();
            if (k === 'TITLE') meta.title = v;
            else if (k === 'SUBJECT') meta.subject = v;
            else if (k === 'TIME') meta.timeLimit = parseInt(v, 10) || 45;
            else if (k === 'DESC' || k === 'DESCRIPTION') meta.description = v;
            else if (k === 'KEY' || k === 'ANSWERS') { summaryLines.push(v); inSummaryBlock = true; }
            continue;
          }
        }

        const sumHeader = trimmed.match(/^(?:TỔNG\s*ĐÁP\s*ÁN|ĐÁP\s*ÁN\s*TỔNG(?:\s*HỢP)?|BẢNG\s*ĐÁP\s*ÁN|ĐÁP\s*ÁN\s*CHUNG|CHỌN\s*TỔNG\s*ĐÁP\s*ÁN|KEY)\s*[:\-]?\s*(.*)$/i);
        if (sumHeader) {
          finalizeQuestion();
          inSummaryBlock = true;
          if (sumHeader[1].trim()) summaryLines.push(sumHeader[1].trim());
          continue;
        }

        // Only treat "ĐÁP ÁN:" as summary block if at top, or has >=2 strict uppercase MCQ pairs without "|", or multi-line key table
        const ansTopOrMulti = trimmed.match(/^(?:ĐÁP\s*ÁN|ANSWER|ANS)\s*[:\-]?\s*(.*)$/i);
        if (ansTopOrMulti) {
          const rest = ansTopOrMulti[1].trim();
          const hasMultiPairs = !rest.includes('|') && (
            (rest.match(/(?:[Cc][âÂ][Uu]\s*)?\d+\s*[:.\-\)]*\s*[A-E](?=\s|$|[,;|.\-])/g) || []).length >= 2 ||
            /^[A-E](?:\s+[A-E]){1,}$/i.test(rest)
          );
          const nextLine = (rawLines[i + 1] || '').trim();
          const nextHasPair = /^(?:[Cc][âÂ][Uu]\s*)?\d+\s*[:.\-\)]*\s*[A-E](?=\s|$|[,;|.\-])/.test(nextLine);
          if (!current || hasMultiPairs || (!rest && nextHasPair)) {
            finalizeQuestion();
            inSummaryBlock = true;
            if (rest) summaryLines.push(rest);
            continue;
          }
        }

        if (/^---+$/.test(trimmed)) {
          finalizeQuestion();
          inSummaryBlock = false;
          continue;
        }

        const qMatch = line.match(/^\s*\*?\s*(?:Q|QUESTION|CÂU(?:\s*(\d+))?)\s*[:.]\s*(.*)$/i);
        if (qMatch) {
          const num = qMatch[1] ? parseInt(qMatch[1], 10) : null;
          const qText = qMatch[2].trim();
          if (inSummaryBlock && num && /^[A-E]$/i.test(qText)) {
            summaryLines.push(trimmed);
            continue;
          }
          inSummaryBlock = false;
          if (current && current.question) finalizeQuestion();
          ensureCurrent('', num);
          current.question = qMatch[2];
          activeField = 'question';
          sawBlankAfterContent = false;
          continue;
        }

        if (inSummaryBlock) {
          const looksLikeKeyLine =
            /^(?:[Cc][âÂ][Uu]\s*)?\d+\s*[:.\-\)]*\s*[A-E](?=\s|$|[,;|.\-])/.test(trimmed) ||
            /^(\d+\s+)+\d+$/.test(trimmed) ||
            /^([A-E]\s+)*[A-E]$/i.test(trimmed) ||
            /^[A-E]+$/i.test(trimmed.replace(/[\s,;|\-]/g, '')) ||
            /^\d+\s*[:.\-\)]\s*\S{1,30}$/.test(trimmed);
          if (looksLikeKeyLine) {
            summaryLines.push(trimmed);
            continue;
          } else {
            inSummaryBlock = false;
          }
        }

        const typeMatch = trimmed.match(/^(?:\*?\s*Câu\s*\d+\s*[:.]\s*)?\[(MCQ|ESSAY|TRẮC NGHIỆM|TỰ LUẬN)\]$/i);
        if (typeMatch) {
          finalizeQuestion();
          const tRaw = typeMatch[1].toUpperCase();
          ensureCurrent((tRaw === 'ESSAY' || tRaw === 'TỰ LUẬN') ? 'essay' : 'mcq');
          continue;
        }

        const numMatch = (!current || sawBlankAfterContent) ? line.match(/^\s*\*?\s*(\d+)\s*[:.)]\s+(.*)$/) : null;
        if (numMatch) {
          if (current) finalizeQuestion();
          ensureCurrent('', parseInt(numMatch[1], 10));
          current.question = numMatch[2];
          activeField = 'question';
          sawBlankAfterContent = false;
          continue;
        }

        const optMatch = line.match(/^\s*(\*)?\s*([A-E])\s*(\*)?\s*[:.)]\s*(\*)?\s*(.*)$/);
        const tightStar = Boolean(optMatch && line.match(/[A-E]\s*[:.)]\*(?!\*)/));
        const isCorrectOpt = Boolean(optMatch && (optMatch[1] || optMatch[3] || tightStar));
        if (optMatch && (!current || current.type !== 'essay')) {
          ensureCurrent('mcq');
          const letter = optMatch[2], optIdx = letter.charCodeAt(0) - 65;
          while (current.options.length <= optIdx) current.options.push('');
          let optText = optMatch[5];
          if (!tightStar && optMatch[4]) optText = '*' + optText;
          optText = optText.replace(/\s*\(đáp án đúng\)\s*$/i, '').trim();
          current.options[optIdx] = optText;
          if (isCorrectOpt) current.answer = letter;
          activeField = `opt_${optIdx}`;
          sawBlankAfterContent = false;
          continue;
        }

        const formMatch = line.match(/^\s*(?:FORMULA|CÔNG THỨC|CT)\s*:\s*(.*)$/i);
        if (formMatch) { ensureCurrent('essay'); current.formula = formMatch[1]; activeField = 'formula'; sawBlankAfterContent = false; continue; }

        const ansMatch = line.match(/^\s*(?:ANS|ANSWER|ĐÁP ÁN)\s*:\s*(.*)$/i);
        if (ansMatch) { ensureCurrent(''); current.answer = ansMatch[1]; activeField = 'answer'; sawBlankAfterContent = false; continue; }

        const expMatch = line.match(/^\s*(?:EXP|EXPLAIN|GIẢI THÍCH|HD|HƯỚNG DẪN)\s*:\s*(.*)$/i);
        if (expMatch) { ensureCurrent(''); current.explanation = expMatch[1]; activeField = 'explanation'; sawBlankAfterContent = false; continue; }

        if (!current || (sawBlankAfterContent && (current.options.length >= 2 || current.answer || current.formula))) {
          if (current) finalizeQuestion();
          ensureCurrent('');
          current.question = trimmed.replace(/^\*\s*/, '');
          activeField = 'question';
          sawBlankAfterContent = false;
          continue;
        }

        if (current && activeField) {
          if (activeField === 'question') current.question += (current.question ? '\n' : '') + line;
          else if (activeField === 'explanation') current.explanation += (current.explanation ? '\n' : '') + line;
          else if (activeField.startsWith('opt_')) current.options[parseInt(activeField.split('_')[1], 10)] += '\n' + line;
          else if (activeField === 'formula') current.formula += ' ' + trimmed;
          else if (activeField === 'answer') current.answer += ' ' + trimmed;
        }
      }

      finalizeQuestion();

      const parsedSumMap = this.parseSummaryKeyText(summaryLines.join('\n'));
      const externalSumMap = this.parseSummaryKeyText(externalSummaryKey);
      const summaryMap = { ...parsedSumMap, ...externalSumMap };

      questions.forEach((q, idx) => {
        const lookupKey = summaryMap[q.qNum] ?? summaryMap[idx + 1];
        if (lookupKey !== undefined && lookupKey !== '') {
          if (q.type === 'mcq' && /^[A-E]$/i.test(String(lookupKey))) {
            q.answer = String(lookupKey).toUpperCase();
          } else if (q.type !== 'mcq') {
            q.answer = String(lookupKey);
          }
        }
        delete q.qNum;

        if (q.type === 'mcq') {
          if ((q.options || []).filter(Boolean).length < 2) warnings.push(`Câu ${idx + 1} có ít hơn 2 lựa chọn.`);
          if (!q.answer) warnings.push(`Câu ${idx + 1} chưa có đáp án đúng (hãy nhập ở Tổng Đáp Án hoặc chọn nhanh bên dưới).`);
        } else if (!q.formula && !q.answer) {
          warnings.push(`Câu tự luận ${idx + 1} chưa có Đáp án / Công thức.`);
        }
      });

      if (!questions.length) errors.push('Không nhận diện được câu hỏi nào. Kiểm tra lại cấu trúc Câu 1:, A., B., C., D.');
      return { meta, questions, summaryMap, warnings, errors };
    },

    normalizeQuestion(item) {
      let type = item.type;
      if (type !== 'mcq' && type !== 'essay' && type !== 'essay_answer') {
        type = (item.options?.length >= 2) ? 'mcq' : (item.formula ? 'essay' : 'essay_answer');
      }
      return {
        id: item.id || uid('q'),
        type,
        question: String(item.question || '').trim(),
        options: Array.isArray(item.options) ? item.options.map(String) : [],
        answer: String(item.answer || '').trim(),
        formula: String(item.formula || '').trim(),
        explanation: String(item.explanation || '').trim()
      };
    },

    serializeToText(exam) {
      const lines = [];
      const keyPairs = [];
      (exam.questions || []).forEach((q, idx) => {
        if (idx > 0) lines.push('');
        const num = idx + 1;
        lines.push(`Câu ${num}: ${q.question}`);
        if (q.type === 'mcq') {
          (q.options || []).forEach((opt, i) => lines.push(`${String.fromCharCode(65 + i)}. ${opt}`));
          if (q.answer) keyPairs.push(`${num}${q.answer.toUpperCase()}`);
        } else if (q.type === 'essay_answer' || (!q.formula && q.answer)) {
          lines.push(`Đáp án: ${q.answer}`);
        } else {
          if (q.formula) lines.push(`Công thức: ${q.formula}`);
          if (q.answer) lines.push(`Đáp án: ${q.answer}`);
        }
        if (q.explanation) lines.push(`Giải thích: ${q.explanation}`);
      });
      if (keyPairs.length) {
        lines.push('');
        lines.push(`TỔNG ĐÁP ÁN: ${keyPairs.join(' ')}`);
      }
      return lines.join('\n');
    }
  };

  const Store = {
    _migrate() {
      if (!localStorage.getItem(KEYS.EXAMS) && localStorage.getItem('uniprep_exams_v1')) {
        try {
          const arr = JSON.parse(localStorage.getItem('uniprep_exams_v1')).map(e => ({
            ...e, source: e.source || 'admin',
            questions: (e.questions || []).map(q => ExamParser.normalizeQuestion(q))
          }));
          localStorage.setItem(KEYS.EXAMS, JSON.stringify(arr));
        } catch {}
      }
      ['HISTORY', 'MISTAKES', 'SETTINGS'].forEach(k => {
        const v1 = `uniprep_${k.toLowerCase()}_v1`;
        if (!localStorage.getItem(KEYS[k]) && localStorage.getItem(v1)) {
          localStorage.setItem(KEYS[k], localStorage.getItem(v1));
        }
      });
    },
    getExams() {
      this._migrate();
      try {
        const raw = localStorage.getItem(KEYS.EXAMS);
        if (!raw) { localStorage.setItem(KEYS.EXAMS, JSON.stringify(DEFAULT_EXAMS)); return JSON.parse(JSON.stringify(DEFAULT_EXAMS)); }
        return JSON.parse(raw);
      } catch { return JSON.parse(JSON.stringify(DEFAULT_EXAMS)); }
    },
    saveExams(list) { localStorage.setItem(KEYS.EXAMS, JSON.stringify(list)); },
    getKnowledge() {
      try {
        const raw = localStorage.getItem(KEYS.KNOWLEDGE);
        if (!raw) { localStorage.setItem(KEYS.KNOWLEDGE, JSON.stringify(DEFAULT_KNOWLEDGE)); return JSON.parse(JSON.stringify(DEFAULT_KNOWLEDGE)); }
        return JSON.parse(raw);
      } catch { return JSON.parse(JSON.stringify(DEFAULT_KNOWLEDGE)); }
    },
    saveKnowledge(list) { localStorage.setItem(KEYS.KNOWLEDGE, JSON.stringify(list)); },
    getMasteredKn() { try { return JSON.parse(localStorage.getItem(KEYS.MASTERED) || '[]'); } catch { return []; } },
    saveMasteredKn(ids) { localStorage.setItem(KEYS.MASTERED, JSON.stringify(ids)); },
    getHistory() { this._migrate(); try { return JSON.parse(localStorage.getItem(KEYS.HISTORY) || '[]'); } catch { return []; } },
    saveHistory(list) { localStorage.setItem(KEYS.HISTORY, JSON.stringify(list)); },
    getMistakes() { this._migrate(); try { return JSON.parse(localStorage.getItem(KEYS.MISTAKES) || '[]'); } catch { return []; } },
    saveMistakes(list) { localStorage.setItem(KEYS.MISTAKES, JSON.stringify(list)); },
    getSettings() {
      this._migrate();
      try { return Object.assign({ adminPin: '1234' }, JSON.parse(localStorage.getItem(KEYS.SETTINGS) || '{}')); }
      catch { return { adminPin: '1234' }; }
    },
    saveSettings(s) { localStorage.setItem(KEYS.SETTINGS, JSON.stringify(s)); }
  };

  window.UniPrepCore = {
    KEYS, DEFAULT_EXAMS, DEFAULT_KNOWLEDGE, AI_PROMPTS,
    escapeHtml, jsStringLiteral, formatRichText, formatKnowledgeContent,
    renderMath, uid, formatDuration, showToast, copyTextSafe, openConfirm,
    SafeMath, EssayGrader, ExamParser, Store
  };
})();