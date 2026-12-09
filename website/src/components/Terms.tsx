interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-900">
              <strong>آخر تحديث:</strong> 8 ديسمبر 2024
            </p>
            <p className="text-sm text-purple-800 mt-2">
              مرحباً بك في تطبيق Siraj Pro لخدمات جليسات الأطفال. باستخدامك للتطبيق، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق Siraj Pro، سواء كزائر أو مستخدم مسجل، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا لم توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. وصف الخدمات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              Siraj Pro منصة تقنية تربط أولياء الأمور بجليسات أطفال مدربات ومعتمدات. نحن نقدم:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li><strong>جليسة بالساعة:</strong> رعاية الأطفال لساعات محددة حسب الحاجة</li>
              <li><strong>رعاية يومية:</strong> رعاية كاملة للأطفال طوال اليوم (8-10 ساعات)</li>
              <li><strong>رعاية ليلية:</strong> رعاية ليلية آمنة للأطفال أثناء نومهم</li>
              <li><strong>رعاية خاصة:</strong> رعاية متخصصة للأطفال من ذوي الاحتياجات الخاصة</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              <strong>ملاحظة مهمة:</strong> نحن منصة وسيطة ولسنا مقدم الخدمة المباشر. الخدمات تُقدم من جليسات مستقلات معتمدات لدينا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. متطلبات التسجيل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يجب أن تكون بعمر 18 عاماً أو أكثر</li>
                <li>تقديم معلومات دقيقة وكاملة وحديثة</li>
                <li>امتلاك عنوان بريد إلكتروني ورقم جوال صالحين</li>
                <li>الموافقة على سياسة الخصوصية وشروط الاستخدام</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية الحساب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                <li>أنت مسؤول عن جميع الأنشطة التي تحدث في حسابك</li>
                <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به</li>
                <li>لا يجوز نقل أو بيع حسابك لآخرين</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. الحجز والطلبات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. تقديم الطلب:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>اختر نوع الخدمة والتاريخ والوقت المناسبين</li>
                <li>قدم معلومات دقيقة عن عدد وأعمار الأطفال</li>
                <li>حدد عنواناً دقيقاً وتفاصيل الوصول</li>
                <li>اذكر أي احتياجات خاصة أو حساسية</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. الإلغاء والتعديل:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>يمكن إلغاء الحجز مجاناً قبل 12 ساعة على الأقل من الموعد</li>
                <li>الإلغاء المتأخر (أقل من 12 ساعة) قد يخضع لرسوم 30% من قيمة الحجز</li>
                <li>الإلغاء بعد وصول الجليسة يخضع لرسوم 100% من قيمة الحجز</li>
                <li>التعديل على الحجز متاح قبل 24 ساعة على الأقل</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>جميع الأسعار المعروضة <strong>شاملة ضريبة القيمة المضافة (15%)</strong></li>
                <li>الدفع حالياً <strong>نقداً فقط</strong> عند وصول الجليسة</li>
                <li>نحتفظ بالحق في تغيير الأسعار في أي وقت</li>
                <li>الأسعار قد تختلف بناءً على عدد الأطفال ونوع الخدمة</li>
                <li>قد تُطبق رسوم إضافية للخدمات الطارئة أو في أوقات الأعياد</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. المسؤولية والضمانات</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                <strong>أ. مسؤوليتنا:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>نضمن اختيار جليسات مؤهلات ومدربات ومعتمدات</li>
                <li>جميع الجليسات خاضعات لفحص جنائي وتدريب في الإسعافات الأولية</li>
                <li>نوفر خدمة عملاء لحل أي مشكلات على مدار الساعة</li>
                <li>مسؤوليتنا محدودة بقيمة الخدمة المطلوبة</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ب. مسؤولية ولي الأمر:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>توفير بيئة آمنة ومناسبة للجليسة والأطفال</li>
                <li>إخبار الجليسة بأي معلومات طبية مهمة عن الأطفال</li>
                <li>التواجد في وقت الوصول والمغادرة أو تفويض شخص بالغ</li>
                <li>توفير معلومات الاتصال في حالات الطوارئ</li>
              </ul>
              
              <p className="leading-relaxed mt-3">
                <strong>ج. إخلاء المسؤولية:</strong>
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>لا نتحمل مسؤولية الحوادث الناتجة عن سلوك الأطفال</li>
                <li>لا نضمن توفر الخدمة في جميع الأوقات والمواقع</li>
                <li>يجب الإبلاغ عن أي مشاكل خلال 24 ساعة من الخدمة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. الاستخدام المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              يحظر استخدام التطبيق لأي من الأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>أي نشاط غير قانوني أو احتيالي</li>
              <li>إرسال محتوى مسيء أو ضار للجليسات</li>
              <li>محاولة اختراق أو تعطيل التطبيق</li>
              <li>انتحال شخصية الآخرين</li>
              <li>جمع معلومات المستخدمين أو الجليسات الآخرين</li>
              <li>استخدام التطبيق لأغراض تجارية دون إذن</li>
            </ul>
            <p className="text-sm text-gray-600 leading-relaxed mt-2">
              نحتفظ بالحق في تعليق أو إنهاء حسابك فوراً في حالة انتهاك هذه الشروط.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات والعلامات التجارية والشعارات والتصاميم الموجودة في التطبيق هي ملكية حصرية لـ Siraj Pro أو مرخصة لنا. لا يجوز نسخها أو توزيعها أو استخدامها تجارياً دون إذن كتابي مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نلتزم بحماية بياناتك وبيانات أطفالك وفقاً لسياسة الخصوصية الخاصة بنا. باستخدامك للتطبيق، فإنك توافق على جمع واستخدام معلوماتك كما هو موضح في سياسة الخصوصية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">10. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار داخل التطبيق. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك على الشروط الجديدة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">11. إنهاء الخدمة</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="leading-relaxed">
                يمكنك إنهاء حسابك في أي وقت من خلال:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>الذهاب إلى الإعدادات {'>'} حذف الحساب</li>
                <li>التواصل مع خدمة العملاء</li>
              </ul>
              <p className="leading-relaxed mt-2">
                نحتفظ بالحق في تعليق أو إنهاء حسابك إذا:
              </p>
              <ul className="list-disc list-inside mr-4 space-y-1">
                <li>انتهكت هذه الشروط</li>
                <li>قدمت معلومات خاطئة أو مضللة</li>
                <li>أسأت استخدام التطبيق أو الخدمات</li>
                <li>تصرفت بشكل غير لائق مع الجليسات</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">12. القانون الحاكم وحل النزاعات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط وتفسر وفقاً لقوانين <strong>المملكة العربية السعودية</strong>. أي نزاع ينشأ عن استخدام التطبيق يُحل بالطرق الودية أولاً، وإذا تعذر ذلك، تُحال النزاعات إلى المحاكم المختصة في المملكة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">13. أحكام عامة</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
              <li>إذا تبين أن أي بند من هذه الشروط غير قابل للتنفيذ، تبقى البنود الأخرى سارية</li>
              <li>عدم ممارستنا لأي حق لا يعني التنازل عنه</li>
              <li>هذه الشروط تمثل الاتفاق الكامل بيننا وبينك</li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mt-6">
            <h3 className="text-gray-800 mb-3">📧 للاستفسارات والدعم</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <strong>خدمة العملاء:</strong>{' '}
                <a href="mailto:support@sirajpro.shop" className="text-amber-600 hover:text-amber-700 underline">
                  support@sirajpro.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الاستفسارات القانونية:</strong>{' '}
                <a href="mailto:legal@sirajpro.shop" className="text-amber-600 hover:text-amber-700 underline">
                  legal@sirajpro.shop
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الهاتف:</strong>{' '}
                <a href="tel:+966555123456" className="text-amber-600 hover:text-amber-700">
                  +966 555 123 456
                </a>
              </p>
              <p className="text-gray-700">
                <strong>الموقع الإلكتروني:</strong>{' '}
                <a href="https://sirajpro.shop" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                  https://sirajpro.shop
                </a>
              </p>
              <p className="text-gray-700 mt-3">
                <strong>شروط الاستخدام متاحة دائماً على:</strong>{' '}
                <a href="https://sirajpro.shop/terms" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-700 underline">
                  https://sirajpro.shop/terms
                </a>
              </p>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <p className="text-sm text-purple-900">
              شكراً لاستخدامك Siraj Pro 👶<br/>
              نسعى دائماً لتقديم أفضل رعاية لأطفالك
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}