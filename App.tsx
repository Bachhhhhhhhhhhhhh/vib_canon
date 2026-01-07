
import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  HeartPulse, 
  Baby, 
  Activity, 
  AlertCircle, 
  FileText, 
  HelpCircle, 
  Phone, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Users, 
  Calendar,
  CreditCard,
  Building2,
  Stethoscope,
  Info
} from 'lucide-react';
import { InsurancePackage } from './types';
import { INPATIENT_DATA, OUTPATIENT_DATA, MATERNITY_DATA, DENTAL_DATA, NAVIGATION } from './constants';

const App: React.FC = () => {
  const [activePackage, setActivePackage] = useState<InsurancePackage>(InsurancePackage.VIP);
  const [activeTab, setActiveTab] = useState('home');

  // Simple scroll spy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'benefits', 'exclusions', 'claims', 'faq'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos && (el.offsetTop + el.offsetHeight) > scrollPos) {
          setActiveTab(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setActiveTab(id);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollTo('home')}>
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
                Canon x VBI Care
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              {NAVIGATION.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === item.id ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-500 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="md:hidden flex items-center">
              {/* Mobile menu could go here, but focusing on responsive desktop for now */}
              <button className="p-2 text-gray-500"><Phone className="w-5 h-5" /></button>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative py-20 overflow-hidden bg-white">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold mb-6 uppercase tracking-wider">
                  Dành riêng cho Canon Việt Nam
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                  Bảo hiểm sức khỏe <br/>
                  <span className="text-blue-600">VBICARE Nâng Cao</span>
                </h1>
                <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0">
                  Giải pháp bảo vệ toàn diện cho đội ngũ nhân sự và người thân Canon. 
                  Tận hưởng dịch vụ y tế chuẩn quốc tế với quy trình bồi thường nhanh chóng, minh bạch.
                </p>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <button 
                    onClick={() => scrollTo('benefits')}
                    className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-1"
                  >
                    Xem quyền lợi ngay
                  </button>
                  <button 
                    onClick={() => scrollTo('claims')}
                    className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all hover:-translate-y-1"
                  >
                    Quy trình bồi thường
                  </button>
                </div>
                
                <div className="mt-12 grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center lg:items-start">
                    <span className="text-2xl font-bold text-gray-900">426</span>
                    <span className="text-sm text-gray-500">Người được bảo vệ</span>
                  </div>
                  <div className="flex flex-col items-center lg:items-start border-x border-gray-100">
                    <span className="text-2xl font-bold text-gray-900">12</span>
                    <span className="text-sm text-gray-500">Tháng hiệu lực</span>
                  </div>
                  <div className="flex flex-col items-center lg:items-start">
                    <span className="text-2xl font-bold text-gray-900">24/7</span>
                    <span className="text-sm text-gray-500">Hỗ trợ bồi thường</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-16 lg:mt-0 relative flex justify-center">
                <div className="relative w-full max-w-lg">
                  <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                  <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                  <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
                  
                  <div className="relative bg-white p-6 rounded-3xl shadow-2xl border border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Bên mua bảo hiểm</p>
                          <p className="text-sm font-bold text-gray-900">Canon Việt Nam</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 font-medium">Đối tượng</p>
                        <p className="text-sm font-bold text-gray-900">Nhân sự & Người thân</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                        <div className="flex items-center space-x-3">
                          <Calendar className="w-5 h-5 text-indigo-500" />
                          <span className="text-sm font-medium text-gray-700">Hiệu lực</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">01/01/2026 - 01/01/2027</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                        <div className="flex items-center space-x-3">
                          <Users className="w-5 h-5 text-green-500" />
                          <span className="text-sm font-medium text-gray-700">Độ tuổi</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">1 ngày tuổi - 63 tuổi</span>
                      </div>
                    </div>
                    
                    <div className="mt-8 p-4 bg-blue-600 rounded-2xl text-white flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-6 h-6 opacity-80" />
                        <span className="text-sm font-medium">Đơn vị bồi thường</span>
                      </div>
                      <span className="text-xs font-bold uppercase">VBI Hà Nội</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Chi Tiết Quyền Lợi & Hạn Mức</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Chọn gói bảo hiểm của bạn để xem chi tiết hạn mức chi trả cho từng dịch vụ y tế.</p>
            </div>

            {/* Package Selector */}
            <div className="flex justify-center mb-12">
              <div className="inline-flex p-1 bg-white rounded-2xl shadow-md border border-gray-100">
                {Object.values(InsurancePackage).map((pkg) => (
                  <button
                    key={pkg}
                    onClick={() => setActivePackage(pkg)}
                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                      activePackage === pkg 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
            </div>

            {/* Benefits Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Inpatient */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <HeartPulse className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Điều trị Nội trú</h3>
                <p className="text-sm text-gray-500 mb-6">Chi trả do ốm bệnh, phẫu thuật, nằm viện.</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Hạn mức năm</p>
                    <p className="text-lg font-bold text-blue-600">{INPATIENT_DATA[activePackage].totalLimit}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Nằm viện/Ngày</p>
                    <p className="font-semibold text-gray-900">{INPATIENT_DATA[activePackage].hospitalFee}</p>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-2 pt-4 border-t border-gray-50">
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Bao gồm chi phí phẫu thuật</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Trợ cấp nằm viện công: {INPATIENT_DATA[activePackage].subsidingPublic || '900k'} VNĐ</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Outpatient */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Stethoscope className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Điều trị Ngoại trú</h3>
                <p className="text-sm text-gray-500 mb-6">Khám bệnh, đơn thuốc, vật lý trị liệu.</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Hạn mức năm</p>
                    <p className="text-lg font-bold text-indigo-600">{OUTPATIENT_DATA[activePackage].yearlyLimit}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Giới hạn/Lần khám</p>
                    <p className="font-semibold text-gray-900">{OUTPATIENT_DATA[activePackage].perVisitLimit}</p>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-2 pt-4 border-t border-gray-50">
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Vật lý trị liệu: {OUTPATIENT_DATA[activePackage].physicalTherapy}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Không giới hạn số lần/năm</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Maternity */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Baby className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Chăm sóc Thai sản</h3>
                <p className="text-sm text-gray-500 mb-6">Sinh thường, sinh mổ, khám định kỳ.</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Hạn mức năm</p>
                    <p className="text-lg font-bold text-pink-600">{MATERNITY_DATA[activePackage].yearlyLimit}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Sinh thường/Ngày</p>
                    <p className="font-semibold text-gray-900">{MATERNITY_DATA[activePackage].dailyLimit}</p>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-2 pt-4 border-t border-gray-50">
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Khám trước sinh: {MATERNITY_DATA[activePackage].checkup}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Chăm sóc trẻ sơ sinh</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Dental */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Nha khoa</h3>
                <p className="text-sm text-gray-500 mb-6">Chăm sóc răng cơ bản, lấy cao răng.</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Hạn mức năm</p>
                    <p className="text-lg font-bold text-green-600">{DENTAL_DATA[activePackage].yearlyLimit}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Lấy cao răng/Lần</p>
                    <p className="font-semibold text-gray-900">{DENTAL_DATA[activePackage].scalingLimit}</p>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-2 pt-4 border-t border-gray-50">
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Nhổ răng, trám răng sâu</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <span>Chỉ áp dụng tại cơ sở liên kết</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-12 p-6 bg-blue-50 border border-blue-100 rounded-3xl flex items-center space-x-4">
              <div className="bg-blue-600 p-2 rounded-lg shrink-0">
                <Info className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-blue-800 leading-relaxed">
                <strong>Điều khoản bổ sung (ĐKBS):</strong> Vật lý trị liệu, đông y, nắn xương khớp chỉ được chi trả khi có chỉ định của bác sĩ và thực hiện tại cơ sở y tế hợp lệ. Quyền lợi nha khoa chỉ áp dụng tại danh sách bảo lãnh của VBI.
              </p>
            </div>
          </div>
        </section>

        {/* Exclusions Section */}
        <section id="exclusions" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 text-red-600 font-bold uppercase tracking-wider text-sm mb-4">
                  <AlertCircle className="w-5 h-5" />
                  <span>Điểm loại trừ chính</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Các trường hợp không được bảo hiểm chi trả</h2>
                <p className="text-gray-600 mb-10">Vui lòng lưu ý các điều khoản loại trừ sau để đảm bảo quyền lợi khi yêu cầu bồi thường.</p>
                
                <div className="space-y-6">
                  {[
                    { title: "Vi phạm pháp luật", desc: "Sử dụng rượu bia quá mức, ma túy, đánh nhau, vi phạm luật giao thông nghiêm trọng." },
                    { title: "Bệnh có sẵn", desc: "Các bệnh đã có triệu chứng, được chẩn đoán hoặc điều trị trước ngày bảo hiểm có hiệu lực." },
                    { title: "Mục đích thẩm mỹ", desc: "Phẫu thuật thẩm mỹ, chỉnh hình không nhằm mục đích điều trị y khoa." },
                    { title: "Kiểm tra sức khỏe định kỳ", desc: "Tầm soát định kỳ, tiêm chủng phòng ngừa (trừ khi có điều khoản riêng)." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex space-x-4">
                      <div className="bg-red-50 p-2 rounded-lg shrink-0 h-10 w-10 flex items-center justify-center">
                        <XCircle className="w-6 h-6 text-red-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-16 lg:mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <h5 className="font-bold text-gray-900 mb-3">Sản phẩm/Dịch vụ Loại trừ</h5>
                    <ul className="text-sm text-gray-500 space-y-2">
                      <li className="flex items-center space-x-2">• HIV/AIDS & các bệnh STDs</li>
                      <li className="flex items-center space-x-2">• Vô sinh, hiếm muộn</li>
                      <li className="flex items-center space-x-2">• Cấp cứu bằng đường hàng không</li>
                      <li className="flex items-center space-x-2">• Trồng răng giả, niềng răng</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <h5 className="font-bold text-gray-900 mb-3">Hành vi Loại trừ</h5>
                    <ul className="text-sm text-gray-500 space-y-2">
                      <li className="flex items-center space-x-2">• Tự tử, tự gây thương tích</li>
                      <li className="flex items-center space-x-2">• Chiến tranh, bạo động</li>
                      <li className="flex items-center space-x-2">• Phóng xạ, hạt nhân</li>
                      <li className="flex items-center space-x-2">• Thể thao nguy hiểm</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-4 p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl text-white">
                  <h4 className="text-xl font-bold mb-4">Lưu ý quan trọng</h4>
                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    Bất kỳ hành vi gian lận hồ sơ bồi thường nào cũng sẽ dẫn đến việc từ chối chi trả toàn bộ quyền lợi và có thể bị xử lý theo quy định của Canon Việt Nam.
                  </p>
                  <button onClick={() => scrollTo('faq')} className="text-blue-400 font-bold flex items-center hover:text-blue-300 transition-colors">
                    Tìm hiểu thêm tại Hỏi đáp <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Claim Process Section */}
        <section id="claims" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Quy Trình Bồi Thường</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">VBI hỗ trợ hai phương thức linh hoạt giúp bạn nhận quyền lợi bảo hiểm dễ dàng nhất.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Method 1 */}
              <div className="relative p-8 md:p-12 bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <CreditCard className="w-32 h-32 text-blue-600" />
                </div>
                <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 font-bold rounded-full text-xs uppercase mb-6">Cách 1</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Bảo Lãnh Viện Phí</h3>
                <p className="text-gray-500 mb-8">VBI trả tiền trực tiếp cho bệnh viện. Bạn KHÔNG phải thanh toán trước (trừ phần ngoài phạm vi).</p>
                
                <div className="space-y-6">
                  {[
                    "Đến bệnh viện có bảo lãnh trong danh sách liên kết của VBI.",
                    "Xuất trình CCCD & Thẻ bảo hiểm VBI tại quầy bảo hiểm.",
                    "VBI xác nhận bảo lãnh nhanh chóng trong vòng 30-60 phút.",
                    "Ký xác nhận bảng kê chi phí khi ra viện. Chỉ trả phần vượt hạn mức (nếu có)."
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1">{idx + 1}</div>
                      <p className="text-gray-700">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Method 2 */}
              <div className="relative p-8 md:p-12 bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <FileText className="w-32 h-32 text-indigo-600" />
                </div>
                <div className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 font-bold rounded-full text-xs uppercase mb-6">Cách 2</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Khám Trước - Bồi Thường Sau</h3>
                <p className="text-gray-500 mb-8">Tự thanh toán chi phí trước, sau đó gửi hồ sơ online hoặc trực tiếp cho VBI để nhận lại tiền.</p>
                
                <div className="space-y-6">
                  {[
                    "Đi khám tại bất kỳ cơ sở y tế hợp pháp nào trên toàn quốc.",
                    "Yêu cầu lấy đầy đủ chứng từ: Hóa đơn đỏ, Bảng kê, Sổ khám/Đơn thuốc.",
                    "Gửi yêu cầu bồi thường qua App MyVBI hoặc đầu mối Nhân sự.",
                    "Nhận tiền bồi thường qua tài khoản ngân hàng trong 7-15 ngày làm việc."
                  ].map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0 mt-1">{idx + 1}</div>
                      <p className="text-gray-700">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Required Documents */}
            <div className="mt-20">
              <h3 className="text-2xl font-bold text-center mb-10 text-gray-900">Hồ sơ cần chuẩn bị</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 text-center">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">Hồ sơ chung</h4>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>Giấy yêu cầu bồi thường (mẫu VBI)</li>
                    <li>Bản sao CMND/CCCD</li>
                    <li>Giấy ra viện / Giấy chứng nhận phẫu thuật</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 text-center">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">Hồ sơ Y tế</h4>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>Sổ khám bệnh / Đơn thuốc (có dấu)</li>
                    <li>Kết quả xét nghiệm, chẩn đoán hình ảnh</li>
                    <li>Chỉ định điều trị của bác sĩ</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 text-center">
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-2">Hồ sơ Tài chính</h4>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>Hóa đơn tài chính hợp lệ (E-invoice)</li>
                    <li>Bảng kê chi tiết viện phí</li>
                    <li>Biên lai thanh toán</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Hỏi Đáp Thường Gặp</h2>
              <p className="text-gray-600">Giải đáp các thắc mắc về bảo hiểm và cách phối hợp cùng BHYT.</p>
            </div>

            <div className="space-y-4">
              {[
                { 
                  q: "Tôi có được dùng đồng thời BHYT và VBI Care không?", 
                  a: "Có. Bạn nên dùng BHYT trước để giảm chi phí ban đầu, sau đó gửi phần chi phí còn lại (phần đồng chi trả) cho VBI. Tổng số tiền chi trả không vượt quá chi phí thực tế." 
                },
                { 
                  q: "Vì sao tôi bị chi trả ít hơn hóa đơn đã nộp?", 
                  a: "Thường do: Vượt hạn mức quyền lợi gói đã tham gia, chi phí nằm ngoài phạm vi bảo hiểm, hoặc áp dụng đồng chi trả/khấu trừ theo điều khoản hợp đồng." 
                },
                { 
                  q: "Sau bao lâu thì tôi nhận được tiền bồi thường?", 
                  a: "Thông thường từ 7–15 ngày làm việc kể từ khi VBI nhận đủ hồ sơ hợp lệ." 
                },
                { 
                  q: "Tôi có thể theo dõi tình trạng hồ sơ ở đâu?", 
                  a: "Thông qua App MyVBI, hotline VBI, hoặc liên hệ trực tiếp đầu mối nhân sự phụ trách tại Canon." 
                },
                { 
                  q: "Danh sách bệnh viện bảo lãnh tra cứu ở đâu?", 
                  a: "Bạn có thể tra cứu danh sách cập nhật nhất tại website: https://myvbi.vn/tien-ich/benh-vien-bao-lanh-vien-phi" 
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                  <button className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-100 transition-colors">
                    <span className="font-bold text-gray-900">{item.q}</span>
                    <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
                  </button>
                  <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {item.a}
                  </div>
                </div>
              ))}
            </div>

            {/* BHYT vs VBI Example */}
            <div className="mt-16 p-8 bg-blue-600 rounded-[2rem] text-white shadow-xl shadow-blue-200">
              <h4 className="text-xl font-bold mb-6 flex items-center">
                <Info className="w-6 h-6 mr-2" />
                Ví dụ kết hợp BHYT & Bảo hiểm sức khỏe
              </h4>
              <div className="bg-white/10 p-6 rounded-2xl mb-6 backdrop-blur-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-blue-100">Tổng viện phí thực tế:</span>
                  <span className="text-lg font-bold">20.000.000 VNĐ</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-blue-100">BHYT đã chi trả:</span>
                  <span className="text-lg font-bold text-green-300">- 12.000.000 VNĐ</span>
                </div>
                <div className="flex justify-between items-center border-t border-white/20 pt-4 font-bold text-xl">
                  <span>Bạn còn phải trả:</span>
                  <span>8.000.000 VNĐ</span>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
                <p className="text-sm font-medium leading-relaxed">
                  VBI sẽ xem xét chi trả <strong>8.000.000 VNĐ</strong> còn lại này dựa trên hạn mức gói bạn tham gia. Đây là cách tối ưu nhất để tiết kiệm chi phí!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Hỗ Trợ Nhân Sự Canon</h2>
              <p className="text-gray-400">Liên hệ trực tiếp với đầu mối nhân sự để được hướng dẫn hồ sơ bồi thường.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Chị Phương", role: "Đầu mối Bảo hiểm", ext: "Ext: 1234" },
                { name: "Chị Diệp", role: "Phòng Nhân sự", ext: "Ext: 1235" },
                { name: "Chị Nhung", role: "Hỗ trợ bồi thường", ext: "Ext: 1236" }
              ].map((contact, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col items-center text-center hover:bg-white/10 transition-colors">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                    <Users className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-1">{contact.name}</h4>
                  <p className="text-blue-400 text-sm font-medium mb-4">{contact.role}</p>
                  <div className="flex items-center text-gray-400 space-x-2">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{contact.ext}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <Shield className="w-6 h-6 text-blue-600" />
              <span className="text-lg font-bold">Canon x VBI Care 2026-2027</span>
            </div>
            <div className="text-sm text-gray-500 mb-6 md:mb-0">
              Bảo hiểm sức khỏe Vietinbank (VBI) - Chi nhánh Hà Nội
            </div>
            <div className="flex space-x-6 text-sm font-bold text-blue-600">
              <a href="#" className="hover:underline">Điều khoản sử dụng</a>
              <a href="#" className="hover:underline">Bảo mật thông tin</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-50 text-center text-xs text-gray-400">
            © 2025 Infographic Hợp đồng Canon. Dữ liệu mang tính chất tham khảo, vui lòng đối chiếu quy tắc bảo hiểm chính thức.
          </div>
        </div>
      </footer>
      
      {/* Persistent CTA - Mobile */}
      <div className="md:hidden sticky bottom-0 z-50 p-4 bg-white border-t border-gray-100 flex space-x-2">
        <button onClick={() => scrollTo('claims')} className="flex-1 py-3 bg-gray-100 text-gray-900 font-bold rounded-xl text-sm">Hướng dẫn bồi thường</button>
        <button onClick={() => scrollTo('benefits')} className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm">Xem quyền lợi</button>
      </div>
    </div>
  );
};

export default App;
