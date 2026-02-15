'use client';

import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { JoinDesignerForm } from '@/components/professionals/JoinDesignerForm';
import { JoinProfessionalForm } from '@/components/professionals/JoinProfessionalForm';
import { Modal } from '@/components/ui/Modal';

const FAQ_ITEMS = [
  {
    q: 'מה זה Elephant Design?',
    a: 'פלטפורמה סגורה וייחודית למעצבי פנים בלבד, שמאפשרת לשתף המלצות וביקורות על בעלי מקצוע.',
  },
  {
    q: 'מי יכול להירשם?',
    a: 'רק מעצבי פנים מוסמכים. ההרשמה עוברת אישור אדמין.',
  },
  {
    q: 'האם אפשר לכתוב ביקורת אנונימית?',
    a: 'כן, ניתן לכתוב ביקורות אנונימיות. זהות הכותב/ת מוסתרת מכל המעצבים, אך גלויה לאדמין.',
  },
  {
    q: 'כיצד בעלי מקצוע נוספים למערכת?',
    a: 'מעצב/ת יכול/ה להוסיף בעל מקצוע חדש, או שבעל המקצוע עצמו יכול לשלוח בקשת הצטרפות. בכל מקרה, נדרש אישור אדמין.',
  },
];

export default function LandingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [designerModal, setDesignerModal] = useState(false);
  const [professionalModal, setProfessionalModal] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    if (session) router.push('/home');
  }, [session, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Elephant Design
          </h1>
          <p className="text-xl md:text-2xl font-light mb-4 text-primary-100">
            תכלס ממליצות
          </p>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-primary-100 leading-relaxed">
            הפלטפורמה הסגורה למעצבי פנים — המקום לשתף המלצות אמיתיות על בעלי מקצוע, לדרג, לסמן מועדפים ולמצוא את האנשים הנכונים לפרויקט הבא.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => signIn('google', { callbackUrl: '/home' })}
              className="bg-white text-primary-700 hover:bg-gray-100 text-lg px-8"
            >
              כניסה עם Google
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setDesignerModal(true)}
              className="border-white text-white hover:bg-white/10 text-lg px-8"
            >
              הרשמה כמעצב/ת
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            למה Elephant Design?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: 'קהילה סגורה ואמינה',
                desc: 'רק מעצבי פנים מאומתים — המלצות שאפשר לסמוך עליהן.',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ),
                title: 'דירוגים וביקורות',
                desc: 'דרגו בעלי מקצוע מ-1 עד 10 ושתפו את הניסיון שלכם.',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: 'רשימת מועדפים אישית',
                desc: 'שמרו בעלי מקצוע שאהבתם עם הערות פרטיות.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="text-center p-8 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors duration-200"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 text-primary-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            שאלות נפוצות
          </h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  className="w-full text-right p-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-gray-800">{item.q}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-gray-500 animate-fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA for professionals */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">בעל/ת מקצוע?</h2>
          <p className="text-gray-500 mb-8 text-lg">
            הצטרפו למאגר בעלי המקצוע שלנו ותופיעו בפני מאות מעצבי פנים.
          </p>
          <Button size="lg" onClick={() => setProfessionalModal(true)}>
            בקשת הצטרפות
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Elephant Design. כל הזכויות שמורות.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <Modal isOpen={designerModal} onClose={() => setDesignerModal(false)} title="הרשמה כמעצב/ת">
        <JoinDesignerForm onSuccess={() => setDesignerModal(false)} />
      </Modal>
      <Modal isOpen={professionalModal} onClose={() => setProfessionalModal(false)} title="בקשת הצטרפות כבעל/ת מקצוע">
        <JoinProfessionalForm onSuccess={() => setProfessionalModal(false)} />
      </Modal>
    </div>
  );
}
