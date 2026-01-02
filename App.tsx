
import React, { useState } from 'react';
import { SignState } from './types';
import { CONTRACT_DATA, CONTRACT_ARTICLES } from './constants';
import { FileText, CheckCircle, ShieldCheck, Download, Printer, ArrowLeft, Phone, Mail, FileCheck } from 'lucide-react';

const App: React.FC = () => {
  const [signState, setSignState] = useState<SignState>(SignState.VIEWING);
  const [otp, setOtp] = useState<string>('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [hasAcceptedDeclaration, setHasAcceptedDeclaration] = useState(false);

  const handleStartSigning = () => {
    if (!hasAcceptedDeclaration) {
      alert('يجب الموافقة على الإقرار النهائي للمتابعة');
      return;
    }
    setSignState(SignState.VERIFYING);
  };
  
  const handleVerifyOtp = () => {
    setIsVerifying(true);
    setTimeout(() => {
      if (otp.length === 4) {
        setSignState(SignState.SIGNED);
      } else {
        alert('الرجاء إدخال رمز التحقق المكون من 4 أرقام');
      }
      setIsVerifying(false);
    }, 1500);
  };

  const renderProgress = () => (
    <div className="flex items-center justify-between md:justify-center mb-6 px-1 md:space-x-4 md:space-x-reverse">
      <div className={`flex items-center ${signState === SignState.VIEWING ? 'text-brandPurple' : 'text-green-600'}`}>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${signState === SignState.VIEWING ? 'border-brandPurple bg-purple-50' : 'border-green-600 bg-green-50'}`}>
          <span className="text-[10px] font-bold">{signState !== SignState.VIEWING ? <CheckCircle size={12} /> : 1}</span>
        </div>
        <span className="mr-1 font-bold text-[10px] md:text-sm">المراجعة</span>
      </div>
      <div className="flex-1 h-px bg-slate-200 mx-1.5 md:w-8 md:flex-none"></div>
      <div className={`flex items-center ${signState === SignState.VERIFYING ? 'text-brandPurple' : signState === SignState.SIGNED ? 'text-green-600' : 'text-slate-400'}`}>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${signState === SignState.VERIFYING ? 'border-brandPurple bg-purple-50' : signState === SignState.SIGNED ? 'border-green-600 bg-green-50' : 'border-slate-200 bg-white'}`}>
          <span className="text-[10px] font-bold">{signState === SignState.SIGNED ? <CheckCircle size={12} /> : 2}</span>
        </div>
        <span className="mr-1 font-bold text-[10px] md:text-sm">التحقق</span>
      </div>
      <div className="flex-1 h-px bg-slate-200 mx-1.5 md:w-8 md:flex-none"></div>
      <div className={`flex items-center ${signState === SignState.SIGNED ? 'text-green-600' : 'text-slate-400'}`}>
        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${signState === SignState.SIGNED ? 'border-green-600 bg-green-50' : 'border-slate-200 bg-white'}`}>
          <span className="text-[10px] font-bold">3</span>
        </div>
        <span className="mr-1 font-bold text-[10px] md:text-sm">التوقيع</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-10 pt-6 px-3 md:px-0 bg-[#fcfaf7] text-right overflow-x-hidden">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-right mb-6 px-1">
          <div className="inline-flex p-2 bg-brandPurple rounded-xl shadow-lg mb-3 border border-brandGold/30">
            <ShieldCheck className="text-brandGold" size={24} />
          </div>
          <h1 className="text-lg md:text-xl font-black text-brandPurple mb-1">منصة التوقيع الإلكتروني</h1>
          <p className="text-brandGold font-bold text-[10px] md:text-xs">ريفانس المالية - إدارة تسوية المديونيات</p>
        </div>

        {renderProgress()}

        {signState === SignState.VIEWING && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200 animate-in fade-in duration-500">
            <div className="bg-brandPurple px-4 py-3.5 flex flex-col md:flex-row justify-between items-start md:items-center text-white space-y-2 md:space-y-0 border-b-2 border-brandGold">
              <div>
                <h2 className="text-sm font-bold text-white">عقد تفويض ومتابعة طلب إعفاء تمويلي</h2>
                <div className="flex items-center mt-0.5 text-brandGoldLight text-[9px]">
                   <FileText size={10} className="ml-1" />
                   رقم العقد: {CONTRACT_DATA.contractNumber}
                </div>
              </div>
              <div className="flex space-x-3 space-x-reverse text-right">
                <div className="pr-3 border-r border-brandPurpleLight">
                  <p className="text-[8px] uppercase opacity-80 font-bold text-brandGold">التاريخ</p>
                  <p className="font-medium text-[10px]">{CONTRACT_DATA.dateGregorian}</p>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-6 space-y-6">
              {/* Parties Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <h3 className="text-brandPurple font-bold mb-2 flex items-center border-b border-brandGold/20 pb-1 text-[11px]">
                    <div className="w-1 h-1 bg-brandGold rounded-full ml-1.5"></div>
                    {CONTRACT_DATA.party1.role}
                  </h3>
                  <div className="space-y-1.5 text-[10px]">
                    <p className="flex items-start"><span className="text-slate-500 min-w-[60px]">الاسم:</span> <span className="font-bold text-slate-800">{CONTRACT_DATA.party1.name}</span></p>
                    <p className="flex items-start"><span className="text-slate-500 min-w-[60px]">السجل:</span> <span className="font-bold text-slate-800">{CONTRACT_DATA.party1.idOrCr}</span></p>
                    <p className="flex items-start"><Mail size={10} className="ml-1 text-brandGold mt-0.5" /> {CONTRACT_DATA.party1.email}</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <h3 className="text-brandPurple font-bold mb-2 flex items-center border-b border-brandGold/20 pb-1 text-[11px]">
                    <div className="w-1 h-1 bg-brandGold rounded-full ml-1.5"></div>
                    {CONTRACT_DATA.party2.role}
                  </h3>
                  <div className="space-y-1.5 text-[10px]">
                    <p className="flex items-start"><span className="text-slate-500 min-w-[60px]">الاسم:</span> <span className="font-bold text-slate-800">{CONTRACT_DATA.party2.name}</span></p>
                    <p className="flex items-start"><span className="text-slate-500 min-w-[60px]">الهوية:</span> <span className="font-bold text-slate-800">{CONTRACT_DATA.party2.idOrCr}</span></p>
                    <p className="flex items-start font-bold text-brandPurple">
                      <span className="text-slate-500 min-w-[60px] font-normal">الجوال:</span> 
                      {CONTRACT_DATA.party2.phone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Preamble */}
              <div className="bg-brandGold/5 p-3 rounded-xl border border-brandGold/10">
                <h3 className="text-xs font-bold text-brandPurple mb-1.5">التمهيد:</h3>
                <p className="text-slate-600 leading-relaxed text-[10px] md:text-[11px] text-justify">
                  {CONTRACT_DATA.preamble}
                </p>
              </div>

              {/* Articles */}
              <div className="space-y-5">
                <h3 className="text-sm font-black text-brandPurple border-r-4 border-brandGold pr-2">بنود العقد</h3>
                {CONTRACT_ARTICLES.map((article, idx) => (
                  <div key={idx} className="bg-white border-b border-slate-100 pb-3.5 last:border-0">
                    <h4 className="font-bold text-brandPurple mb-1.5 text-[11px] md:text-xs">{article.title}</h4>
                    <p className="text-slate-700 leading-relaxed text-[10px] md:text-[11px] mb-2">{article.content}</p>
                    
                    {/* Inject Financial Debt Data into Article 2 */}
                    {idx === 1 && (
                      <div className="my-3 bg-brandPurple p-4 rounded-xl text-white border-r-4 border-brandGold">
                        <div className="flex items-center mb-3 pb-1.5 border-b border-brandPurpleLight">
                           <FileCheck size={14} className="ml-2 text-brandGold" />
                           <span className="text-[10px] font-bold text-brandGold">تفاصيل المديونية المشمولة بالتفويض:</span>
                        </div>
                        <div className="space-y-2.5">
                          {CONTRACT_DATA.financials.items.map((item, fIdx) => (
                            <div key={fIdx} className="flex justify-between items-center text-[10px]">
                              <div>
                                <p className="font-bold text-white">{item.label}</p>
                                <p className="text-[9px] text-brandGold/60">رقم الحساب: {item.accountNumber}</p>
                              </div>
                              <p className="text-brandGold font-bold whitespace-nowrap">{item.amount.toLocaleString()} ريال</p>
                            </div>
                          ))}
                          <div className="pt-2 border-t border-brandPurpleLight flex justify-between items-center font-black">
                            <span className="text-[10px] text-slate-300">إجمالي المديونية</span>
                            <span className="text-xs text-brandGold">{CONTRACT_DATA.financials.total.toLocaleString()} ريال</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {article.subItems && (
                      <div className="mr-3 space-y-1">
                        {article.subItems.map((sub, sIdx) => (
                          <p key={sIdx} className="text-slate-600 text-[9px] md:text-[10px] flex items-start">
                            <span className="ml-1.5 text-brandGold font-bold">•</span>
                            {sub}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Final Mandatory Declaration */}
                <div className="mt-4 p-4 rounded-xl border-2 border-brandGold/10 bg-brandGold/5">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative mt-1">
                      <input 
                        type="checkbox" 
                        checked={hasAcceptedDeclaration}
                        onChange={(e) => setHasAcceptedDeclaration(e.target.checked)}
                        className="peer hidden"
                      />
                      <div className="w-5 h-5 border-2 border-slate-300 rounded bg-white peer-checked:bg-brandPurple peer-checked:border-brandPurple transition-all flex items-center justify-center">
                        <CheckCircle size={14} className="text-brandGold opacity-0 peer-checked:opacity-100" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-900 text-[10px] md:text-[11px] leading-relaxed text-justify font-medium group-hover:text-brandPurple transition-colors">
                        <span className="text-red-600 font-bold ml-1 text-xs">*</span>
                        أقر أنا محمد بن مسفر بن ذيب آل عبدان، حامل الهوية الوطنية رقم (1102926704)، أقر بموافقتي التامة والناجزة على كافة بنود هذا العقد المكون من (11) مادة، وأقر بأن توقيعي الإلكتروني عبر هذه المنصة، أو من خلال رمز التحقق (OTP) المرسل إلى جوالي الموثق أدناه، يعد توقيعاً رسمياً معتمداً ومنتجاً لكافة آثاره النظامية والشرعية، وإقراراً مني بالدين والالتزامات الواردة فيه، كما أوافق على اعتباره سنداً تنفيذياً أمام محاكم التنفيذ في المملكة العربية السعودية.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Action */}
              <div className="pt-2">
                <button 
                  onClick={handleStartSigning}
                  disabled={!hasAcceptedDeclaration}
                  className={`w-full font-black py-4 rounded-xl shadow-lg transition-all transform flex items-center justify-center space-x-2 space-x-reverse ${
                    hasAcceptedDeclaration 
                      ? 'bg-brandPurple hover:bg-brandPurpleLight text-white active:scale-[0.98]' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <ShieldCheck size={18} className="text-brandGold" />
                  <span className="text-xs md:text-sm">البدء في التوقيع الإلكتروني</span>
                </button>
                <p className="text-slate-400 text-[8px] md:text-[9px] text-center mt-4 leading-relaxed px-2">
                   بضغطك على الزر، تقر بموافقتك الكاملة على بنود العقد الـ 11 والإقرار القانوني المذكور أعلاه.
                </p>
              </div>
            </div>
          </div>
        )}

        {signState === SignState.VERIFYING && (
          <div className="max-w-[320px] mx-auto bg-white rounded-2xl shadow-xl p-5 border border-slate-200 text-right animate-in zoom-in duration-300">
            <div className="mb-4 inline-flex p-3 bg-purple-50 text-brandPurple rounded-xl">
              <Phone size={28} className="text-brandGold" />
            </div>
            <h2 className="text-base font-black mb-1 text-brandPurple">تأكيد الهوية</h2>
            <p className="text-slate-500 mb-5 leading-relaxed text-[10px]">
              أدخل رمز التحقق (OTP) المرسل لجوالك <br/>
              <span className="font-black text-slate-800 text-xs block mt-0.5">{CONTRACT_DATA.party2.phone}</span>
            </p>
            
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                <input 
                  type="text" 
                  maxLength={4}
                  inputMode="numeric"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="0 0 0 0"
                  className="w-full text-center text-2xl font-black tracking-[0.25em] border-2 border-slate-100 bg-slate-50 rounded-xl p-3 focus:border-brandPurple focus:bg-white outline-none transition-all shadow-inner"
                />
              </div>

              <button 
                onClick={handleVerifyOtp}
                disabled={isVerifying || otp.length < 4}
                className={`w-full py-3.5 rounded-xl font-black text-xs shadow-md transition-all flex items-center justify-center ${
                  isVerifying || otp.length < 4 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-brandPurple text-white hover:bg-brandPurpleLight'
                }`}
              >
                {isVerifying ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  "اعتماد التوقيع الرقمي"
                )}
              </button>

              <div className="flex justify-between text-[9px] font-bold pt-1 px-1">
                <button className="text-brandPurple hover:underline">إعادة الإرسال</button>
                <button onClick={() => setSignState(SignState.VIEWING)} className="text-slate-400 flex items-center hover:text-brandPurple transition-colors">
                  <ArrowLeft size={10} className="ml-1" />
                  رجوع للمراجعة
                </button>
              </div>
            </div>
          </div>
        )}

        {signState === SignState.SIGNED && (
          <div className="bg-white rounded-2xl shadow-xl p-6 text-right border-t-4 border-brandGold animate-in slide-in-from-bottom duration-500">
            <div className="mb-4 inline-flex p-3 bg-purple-50 text-brandPurple rounded-full border border-brandGold/20 shadow-sm">
              <CheckCircle size={40} className="text-brandGold" />
            </div>
            <h2 className="text-lg font-black text-brandPurple mb-1">تم التوقيع بنجاح!</h2>
            <p className="text-slate-600 mb-6 text-[10px] leading-relaxed max-w-[280px]">
              تم توثيق العقد والموافقة على تفاصيل المديونية في البند الثاني. توقيعك عبر (OTP) معتمد قانونياً.
            </p>

            <div className="space-y-2.5 mb-6">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <p className="text-[8px] text-brandGold uppercase font-black mb-1 border-b border-slate-100 pb-1">بصمة التوثيق</p>
                <p className="font-mono text-[8px] break-all text-slate-600">
                  REV-{CONTRACT_DATA.party2.idOrCr}-SIGNED-OTP-2026
                </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div className="space-y-1 text-[9px]">
                   <p className="text-brandPurple font-bold flex items-center">
                    <CheckCircle size={10} className="ml-1 text-brandGold" />
                    تحقق OTP مكتمل
                   </p>
                   <p className="text-slate-500">الموقع: {CONTRACT_DATA.party2.name}</p>
                   <p className="text-slate-500">التاريخ: {CONTRACT_DATA.dateGregorian}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button className="bg-brandPurple text-white w-full py-3.5 rounded-xl text-[10px] font-black flex items-center justify-center shadow-lg active:scale-95 transition-transform border border-brandGold/30">
                <Download size={14} className="ml-2 text-brandGold" />
                تحميل نسخة العقد (PDF)
              </button>
              <button className="bg-white border border-slate-200 text-brandPurple w-full py-3.5 rounded-xl text-[10px] font-black flex items-center justify-center active:scale-95 transition-transform">
                <Printer size={14} className="ml-2 text-brandGold" />
                طباعة شهادة التوثيق
              </button>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="mt-8 text-right text-slate-400 text-[8px] pb-6 px-2">
          <p>© 2026 شركة ريفانس المالية.</p>
          <p className="mt-0.5 opacity-60">مرخص من البنك المركزي السعودي - الرقم: {CONTRACT_DATA.party1.idOrCr}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
